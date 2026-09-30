import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail, renderFollowUpEmail } from "@/lib/email/resend";
import { formatCurrency } from "@/lib/utils";

/**
 * Automated Follow-up Processing Route (Cron / Webhook).
 * Triggered by Vercel Cron, Cloudflare Workers, or external scheduler.
 *
 * Scans for pending follow-ups that are due, checks if the quote is still open,
 * dispatches the follow-up email via Resend, logs the action, and schedules subsequent reminders.
 */
export async function GET(req: Request) {
  return handleProcessFollowUps(req);
}

export async function POST(req: Request) {
  return handleProcessFollowUps(req);
}

async function handleProcessFollowUps(req: Request) {
  const { searchParams } = new URL(req.url);
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  // Verify CRON_SECRET if configured in production
  if (cronSecret) {
    const token = authHeader?.replace("Bearer ", "") || searchParams.get("secret");
    if (token !== cronSecret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const admin = createAdminClient();
  const now = new Date().toISOString();

  // Find all pending follow-ups due up to current time
  const { data: dueFollowUps, error: queryErr } = await admin
    .from("follow_ups")
    .select(`
      id,
      quote_id,
      organization_id,
      follow_up_number,
      subject,
      body,
      quote:quotes(
        id,
        quote_number,
        status,
        total,
        currency,
        view_token,
        customer:customers(id, name, email, company),
        organization:organizations(id, name, email, currency)
      )
    `)
    .eq("status", "pending")
    .lte("scheduled_at", now)
    .limit(50);

  if (queryErr) {
    console.error("[Cron:FollowUps] Query error:", queryErr);
    return NextResponse.json({ error: queryErr.message }, { status: 500 });
  }

  if (!dueFollowUps || dueFollowUps.length === 0) {
    return NextResponse.json({
      success: true,
      message: "No follow-ups due for dispatch",
      processed: 0,
      timestamp: now,
    });
  }

  let sentCount = 0;
  let cancelledCount = 0;
  let failedCount = 0;

  for (const item of dueFollowUps) {
    const quote = item.quote as any;

    if (!quote) {
      // Quote no longer exists, cancel orphaned follow-up
      await admin.from("follow_ups").update({ status: "cancelled" }).eq("id", item.id);
      cancelledCount++;
      continue;
    }

    // If quote was already accepted or rejected, cancel follow-up
    if (quote.status === "accepted" || quote.status === "rejected") {
      await admin.from("follow_ups").update({ status: "cancelled" }).eq("id", item.id);
      cancelledCount++;
      continue;
    }

    const customerEmail = quote.customer?.email;
    if (!customerEmail) {
      await admin.from("follow_ups").update({ status: "cancelled" }).eq("id", item.id);
      cancelledCount++;
      continue;
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const viewUrl = `${appUrl}/q/${quote.view_token}`;
    const customerName = quote.customer?.name || "Valued Customer";
    const businessName = quote.organization?.name || "Our Business";
    const currency = quote.currency || quote.organization?.currency || "INR";
    const formattedTotal = formatCurrency(Number(quote.total), currency);

    const followUpBody =
      item.body ||
      `Hi ${customerName},\n\nWe wanted to follow up on quotation ${quote.quote_number}. Please let us know if you have any questions or if you'd like to adjust any details.\n\nBest regards,\n${businessName}`;

    const emailHtml = renderFollowUpEmail({
      customerName,
      businessName,
      quoteNumber: quote.quote_number,
      quoteTotal: formattedTotal,
      viewUrl,
      body: followUpBody,
      followUpNumber: item.follow_up_number || 1,
    });

    const emailSubject =
      item.subject ||
      `Following up on Quotation ${quote.quote_number} from ${businessName}`;

    let resendMessageId: string | undefined;

    if (process.env.RESEND_API_KEY) {
      try {
        const sendResult = await sendEmail({
          to: customerEmail,
          subject: emailSubject,
          html: emailHtml,
          replyTo: quote.organization?.email || undefined,
        });

        if (sendResult.success) {
          resendMessageId = sendResult.messageId;
        } else {
          console.warn("[Cron:FollowUps] Resend dispatch failed:", sendResult.error);
          failedCount++;
          await admin.from("follow_ups").update({ status: "failed" }).eq("id", item.id);
          continue;
        }
      } catch (sendErr) {
        console.error("[Cron:FollowUps] Send error:", sendErr);
        failedCount++;
        await admin.from("follow_ups").update({ status: "failed" }).eq("id", item.id);
        continue;
      }
    } else {
      console.log(`[Dev Mode] Simulated follow-up email #${item.follow_up_number} to:`, customerEmail);
    }

    // Mark current follow-up as sent
    await admin
      .from("follow_ups")
      .update({
        status: "sent",
        sent_at: new Date().toISOString(),
      })
      .eq("id", item.id);

    // Log email
    await admin.from("email_logs").insert({
      organization_id: item.organization_id,
      quote_id: quote.id,
      recipient_email: customerEmail,
      subject: emailSubject,
      status: "sent",
      resend_id: resendMessageId || null,
      sent_at: new Date().toISOString(),
    });

    sentCount++;

    // Schedule next follow-up if follow-up #1 was just sent
    if (item.follow_up_number === 1) {
      const nextDate = new Date();
      nextDate.setDate(nextDate.getDate() + 4); // 4 days later

      await admin.from("follow_ups").insert({
        organization_id: item.organization_id,
        quote_id: quote.id,
        follow_up_number: 2,
        status: "pending",
        scheduled_at: nextDate.toISOString(),
        subject: `Gentle Reminder: Quotation ${quote.quote_number}`,
        body: `Hi ${customerName},\n\nHope your week is going well. We wanted to gently check in regarding proposal ${quote.quote_number}. We are reserving availability for this project and would be delighted to work together.\n\nBest regards,\n${businessName}`,
      });
    }
  }

  return NextResponse.json({
    success: true,
    processed: dueFollowUps.length,
    sent: sentCount,
    cancelled: cancelledCount,
    failed: failedCount,
    timestamp: new Date().toISOString(),
  });
}

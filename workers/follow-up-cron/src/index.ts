/**
 * Cloudflare Worker: Automated Quote Follow-Up Cron
 * Runs on a scheduled hourly trigger to query due follow-ups from Supabase
 * and send personalized follow-up emails via Resend.
 */

export interface Env {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  RESEND_API_KEY: string;
  APP_URL?: string;
}

export type ScheduledEvent = {
  cron: string;
  scheduledTime: number;
};

export interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

interface FollowUpRecord {
  id: string;
  organization_id: string;
  quote_id: string;
  follow_up_number: number;
  subject: string;
  body: string;
  quotes: {
    id: string;
    quote_number: string;
    status: string;
    view_token: string;
    total: number;
    customers: {
      name: string;
      email: string;
    };
    organizations: {
      name: string;
      email: string;
      currency: string;
    };
  };
}

export default {
  // Cron handler invoked every hour by Cloudflare
  async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(processDueFollowUps(env));
  },

  // HTTP handler for manual testing or health check
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ status: "ok", timestamp: new Date().toISOString() }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url.pathname === "/run" && request.method === "POST") {
      const authHeader = request.headers.get("Authorization");
      if (authHeader !== `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`) {
        return new Response("Unauthorized", { status: 401 });
      }

      const count = await processDueFollowUps(env);
      return new Response(JSON.stringify({ success: true, processed: count }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response("QuoteFlow Follow-up Cron Worker Active", { status: 200 });
  },
};

async function processDueFollowUps(env: Env): Promise<number> {
  const now = new Date().toISOString();

  // 1. Fetch pending follow-ups that are due
  const queryUrl = `${env.SUPABASE_URL}/rest/v1/follow_ups?select=id,organization_id,quote_id,follow_up_number,subject,body,quotes(id,quote_number,status,view_token,total,customers(name,email),organizations(name,email,currency))&status=eq.pending&scheduled_at=lte.${now}&limit=50`;

  const fetchRes = await fetch(queryUrl, {
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": "application/json",
    },
  });

  if (!fetchRes.ok) {
    console.error("[Cron Worker] Failed to fetch follow-ups:", await fetchRes.text());
    return 0;
  }

  const followUps = (await fetchRes.json()) as FollowUpRecord[];
  if (!Array.isArray(followUps) || followUps.length === 0) {
    return 0;
  }

  let processedCount = 0;

  for (const item of followUps) {
    const quote = item.quotes;
    if (!quote || quote.status === "accepted" || quote.status === "rejected") {
      // If quote is already decided, cancel this follow-up
      await cancelFollowUp(env, item.id);
      continue;
    }

    const customerEmail = quote.customers?.email;
    if (!customerEmail) {
      console.warn(`[Cron Worker] Customer email missing for follow-up ${item.id}`);
      continue;
    }

    const appUrl = env.APP_URL || "https://quoteflow.app";
    const viewUrl = `${appUrl}/q/${quote.view_token}`;
    const businessName = quote.organizations?.name || "QuoteFlow";

    // 2. Build email HTML
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #faf9f5; padding: 40px 20px;">
        <div style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; padding: 36px; border: 1px solid #e6dfd8;">
          <p style="margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #8e8b82; font-weight: 600;">
            Follow-up #${item.follow_up_number}
          </p>
          <h2 style="margin: 0 0 20px; font-size: 20px; color: #141413;">
            Quotation ${quote.quote_number}
          </h2>
          <p style="font-size: 15px; color: #3d3d3a; line-height: 1.6; white-space: pre-wrap;">
${item.body}
          </p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${viewUrl}" style="background-color: #cc785c; color: #ffffff; padding: 12px 28px; text-decoration: none; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block;">
              View Quotation
            </a>
          </div>
          <hr style="border: none; border-top: 1px solid #f0ebe4; margin: 28px 0;" />
          <p style="font-size: 12px; color: #8e8b82; text-align: center; margin: 0;">
            Sent by ${businessName} via QuoteFlow
          </p>
        </div>
      </body>
      </html>
    `;

    // 3. Send email via Resend API
    let resendMessageId: string | undefined;
    if (env.RESEND_API_KEY) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "QuoteFlow <noreply@quoteflow.app>",
          to: customerEmail,
          subject: item.subject || `Following up on Quotation ${quote.quote_number}`,
          html: emailHtml,
          reply_to: quote.organizations?.email || undefined,
        }),
      });

      if (resendRes.ok) {
        const resendData = (await resendRes.json()) as { id: string };
        resendMessageId = resendData.id;
      }
    }

    // 4. Mark follow-up as sent
    await fetch(`${env.SUPABASE_URL}/rest/v1/follow_ups?id=eq.${item.id}`, {
      method: "PATCH",
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        status: "sent",
        sent_at: new Date().toISOString(),
      }),
    });

    // 5. Log in email_logs
    await fetch(`${env.SUPABASE_URL}/rest/v1/email_logs`, {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        organization_id: item.organization_id,
        quote_id: item.quote_id,
        follow_up_id: item.id,
        recipient_email: customerEmail,
        subject: item.subject,
        status: "sent",
        resend_id: resendMessageId || null,
      }),
    });

    processedCount++;
  }

  return processedCount;
}

async function cancelFollowUp(env: Env, followUpId: string): Promise<void> {
  await fetch(`${env.SUPABASE_URL}/rest/v1/follow_ups?id=eq.${followUpId}`, {
    method: "PATCH",
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status: "cancelled" }),
  });
}

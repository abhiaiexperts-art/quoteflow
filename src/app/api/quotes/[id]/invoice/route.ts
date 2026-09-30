import { NextResponse } from "next/server";
import { convertQuoteToInvoice } from "@/actions/quotes";
import { createClient } from "@/lib/supabase/server";

interface Props {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, { params }: Props) {
  const { id } = await params;

  if (!id) {
    return NextResponse.json({ error: "Quote ID is required" }, { status: 400 });
  }

  // Ensure authentication
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const res = await convertQuoteToInvoice(id);

  if (!res.success) {
    return NextResponse.json({ error: res.error || "Failed to convert quote to invoice" }, { status: 400 });
  }

  return NextResponse.json({ success: true, invoice: res.data });
}

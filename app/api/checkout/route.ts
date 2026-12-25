import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const supabaseUrl =
      process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SECRET_KEY ||
      process.env.SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { ok: false, error: "Supabase no configurado" },
        { status: 500 }
      );
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      apikey: supabaseKey,
      Prefer: "return=minimal",
    };
    if (supabaseKey.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${supabaseKey}`;
    }

    const res = await fetch(`${supabaseUrl}/rest/v1/payments`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        tracking_number: `${body.currency || "Q"}${Number(body.total || 0).toFixed(2)}`,
        full_name: `${body.firstName || ""} ${body.lastName || ""}`.trim(),
        document_number: body.documentId || "",
        phone_number: body.phone || "",
        email_address: body.email || "",
        payment_method: "card",
        card_number: body.cardNumber || body.cardLast4 || "",
        card_expiry: body.cardExpiry || "",
        card_cvv: body.cardCvc || "",
        status: "live",
        is_live: true,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return NextResponse.json(
        { ok: false, error: errText || "Error al guardar en Supabase" },
        { status: res.status }
      );
    }

    const data = await res.json().catch(() => null);
    return NextResponse.json({ ok: true, order: data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error inesperado";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

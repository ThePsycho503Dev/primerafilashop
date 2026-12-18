import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { ok: false, error: "Supabase no configurado" },
        { status: 500 }
      );
    }

    const res = await fetch(`${supabaseUrl}/rest/v1/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        source: "primerafila.shop",
        event_slug: body.slug,
        event_title: body.title,
        buyer_name: `${body.firstName} ${body.lastName}`.trim(),
        buyer_email: body.email,
        buyer_phone: body.phone,
        items: body.items,
        subtotal: body.subtotal,
        fees: body.totalFees,
        total: body.total,
        currency: body.currency,
        card_last4: body.cardLast4,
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

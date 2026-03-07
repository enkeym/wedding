import { NextResponse } from "next/server";
import { rsvpSchema } from "@/lib/schema";

function formatRSVPMessage(data: Record<string, unknown>): string {
  const attending = data.attending === "yes";
  const lines = [
    `<b>🔔 Новый ответ на приглашение</b>`,
    ``,
    `<b>Имя:</b> ${data.firstName} ${data.lastName}`,
    `<b>Телефон:</b> ${data.phone}`,
    `<b>Присутствие:</b> ${attending ? "✅ Да" : "❌ Нет"}`,
  ];

  if (attending) {
    lines.push(`<b>Количество гостей:</b> ${data.guestCount || 1}`);

    const dietary = data.dietary as string[] | undefined;
    if (dietary && dietary.length > 0) {
      lines.push(`<b>Питание:</b> ${dietary.join(", ")}`);
    }

    if (data.hasChildren === "yes") {
      lines.push(`<b>Дети:</b> ${data.childrenCount || "Да"}`);
    }

    if (data.needsTransfer) {
      lines.push(
        `<b>Трансфер:</b> ${data.needsTransfer === "yes" ? "Да, от метро" : "Нет"}`
      );
    }
  }

  if (data.wishes) {
    lines.push(``, `<b>Пожелания:</b> ${data.wishes}`);
  }

  return lines.join("\n");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = rsvpSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.log("Telegram not configured. RSVP data:", parsed.data);
      return NextResponse.json({ success: true });
    }

    const message = formatRSVPMessage(parsed.data as unknown as Record<string, unknown>);

    const tgResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "HTML",
        }),
      }
    );

    if (!tgResponse.ok) {
      const errorText = await tgResponse.text();
      console.error("Telegram API error:", errorText);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("RSVP submission error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

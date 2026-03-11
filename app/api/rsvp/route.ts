import { NextResponse } from "next/server";
import { rsvpSchema, type RSVPFormData } from "@/lib/schema";

const SEPARATOR = "━━━━━━━━━━━━━━━━━━━━";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatRSVPMessage(data: RSVPFormData): string {
  const attending = data.attending === "yes";
  const now = new Date().toLocaleString("ru-RU", {
    timeZone: "Europe/Moscow",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const lines: string[] = [];

  if (attending) {
    lines.push(`💌 <b>НОВЫЙ RSVP — ПРИДЁТ!</b>`);
    lines.push(SEPARATOR);
  } else {
    lines.push(`📩 <b>НОВЫЙ RSVP — НЕ ПРИДЁТ</b>`);
    lines.push(SEPARATOR);
  }

  lines.push(``);
  lines.push(`👤 <b>${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</b>`);
  lines.push(`📱 ${escapeHtml(data.phone)}`);
  lines.push(``);

  if (attending) {
    lines.push(`${SEPARATOR}`);
    lines.push(`📋 <b>Детали</b>`);
    lines.push(``);

    lines.push(`  👥 Гостей: <b>${data.guestCount ?? 1}</b>`);

    if (data.dietary && data.dietary.length > 0) {
      lines.push(`  🍽 Питание: ${data.dietary.map(escapeHtml).join(", ")}`);
    }

    if (data.hasChildren === "yes") {
      lines.push(`  👶 Дети: ${data.childrenCount ?? "Да"}`);
    } else if (data.hasChildren === "no") {
      lines.push(`  👶 Дети: Нет`);
    }

    if (data.needsTransfer === "yes") {
      lines.push(`  🚐 Трансфер: Да, от метро`);
    } else if (data.needsTransfer === "no") {
      lines.push(`  🚗 Трансфер: Нет, приедет сам(а)`);
    }
  }

  if (data.wishes) {
    lines.push(``);
    lines.push(`${SEPARATOR}`);
    lines.push(`💬 <b>Пожелания</b>`);
    lines.push(`<i>${escapeHtml(data.wishes)}</i>`);
  }

  lines.push(``);
  lines.push(`${SEPARATOR}`);
  lines.push(`🕐 ${now} (МСК)`);

  return lines.join("\n");
}

async function sendTelegramMessage(
  token: string,
  chatId: string,
  text: string
): Promise<{ ok: boolean; error?: string }> {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    return { ok: false, error: `Telegram ${res.status}: ${body}` };
  }

  return { ok: true };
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
      console.warn("[RSVP] Telegram not configured, skipping notification");
      console.log("[RSVP] Data:", JSON.stringify(parsed.data, null, 2));
      return NextResponse.json({ success: true });
    }

    const message = formatRSVPMessage(parsed.data);
    const result = await sendTelegramMessage(token, chatId, message);

    if (!result.ok) {
      console.error("[RSVP] Telegram send failed:", result.error);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[RSVP] Submission error:", error);
    return NextResponse.json(
      { error: "Не удалось отправить ответ. Попробуйте позже." },
      { status: 500 }
    );
  }
}

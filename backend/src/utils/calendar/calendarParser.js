import axios from "axios";
import { env } from "../env.js";
import { normalizeText } from "../helper.js";
import { getNow } from "../datetime.js";
import { isValidDate, clampInt, stripCommandNoise } from "./calendarUtils.js";

function applyDayPeriod(text, hour) {
<<<<<<< HEAD
  // "chiều/tối" + hour <= 11 => add 12. "sáng" keeps.
=======
>>>>>>> 6f7925b (hoan thien tinh nang)
  const hasAfternoon = /\b(chiều)\b/.test(text);
  const hasEvening = /\b(tối|đêm)\b/.test(text);
  const hasMorning = /\b(sáng)\b/.test(text);

<<<<<<< HEAD
  if ((hasAfternoon || hasEvening) && hour >= 1 && hour <= 11) return hour + 12;
  if (hasMorning) return hour; // no change
=======
  if ((hasAfternoon || hasEvening) && hour >= 1 && hour <= 11) {
    return hour + 12;
  }

  if (hasMorning) return hour;

>>>>>>> 6f7925b (hoan thien tinh nang)
  return hour;
}

export function detectCalendarAction(text) {
<<<<<<< HEAD
  // default: create
  // Note: avoid \b with Vietnamese diacritics (Unicode word boundary issues)
  if (
    /(?:^|\s)(danh sách|liệt kê|xem lịch|xem nhắc|nhắc gì|có nhắc)(?:\s|$)/.test(text) ||
=======
  if (
    /(?:^|\s)(danh sách|liệt kê|xem lịch|xem nhắc|nhắc gì|có nhắc)(?:\s|$)/.test(
      text,
    ) ||
>>>>>>> 6f7925b (hoan thien tinh nang)
    /(?:^|\s)(có gì|lịch gì|có lịch gì)(?:\s|$)/.test(text)
  ) {
    return "list";
  }
<<<<<<< HEAD
  if (/(?:^|\s)(hủy|huỷ|xóa|xoá|bỏ|cancel)(?:\s|$)/.test(text)) {
    return "delete";
  }
  if (/(?:^|\s)(đổi|dời|chuyển|sửa|lùi|dời lại|chuyển sang)(?:\s|$)/.test(text)) {
    return "update";
  }
=======

  if (/(?:^|\s)(hủy|huỷ|xóa|xoá|bỏ|cancel)(?:\s|$)/.test(text)) {
    return "delete";
  }

  if (
    /(?:^|\s)(đổi|dời|chuyển|sửa|lùi|dời lại|chuyển sang)(?:\s|$)/.test(text)
  ) {
    return "update";
  }

>>>>>>> 6f7925b (hoan thien tinh nang)
  return "create";
}

export function extractId(text) {
<<<<<<< HEAD
  // "id 12", "mã 12", "#12", "số 12"
  let m = text.match(/(?:^|\s)(?:id|mã|ma|số|so)\s*(\d{1,18})(?=\s|$)/);
  if (!m) m = text.match(/#\s*(\d{1,18})(?=\s|$)/);
  if (!m?.[1]) return null;
  const n = parseInt(m[1], 10);
=======
  let m = text.match(/(?:^|\s)(?:id|mã|ma|số|so)\s*(\d{1,18})(?=\s|$)/);

  if (!m) {
    m = text.match(/#\s*(\d{1,18})(?=\s|$)/);
  }

  if (!m?.[1]) return null;

  const n = parseInt(m[1], 10);

>>>>>>> 6f7925b (hoan thien tinh nang)
  return Number.isFinite(n) ? n : null;
}

export function parseTimeOfDay(text) {
<<<<<<< HEAD
  // Returns {hour, minute} or null
  // Support: "7h", "7 h 30", "7 giờ 30", "lúc 7", "7 rưỡi"
  let m =
    text.match(/\b(lúc\s*)?(\d{1,2})\s*(h|giờ)\s*(\d{1,2})?\b/) ||
=======
  // 23h46p
  // 23h46
  // 23:46
  // 23 giờ 46
  // lúc 23h
  // 7 rưỡi

  let m =
    text.match(/\b(lúc\s*)?(\d{1,2})\s*(h|giờ|:)\s*(\d{1,2})?\s*(p|phút)?\b/) ||
>>>>>>> 6f7925b (hoan thien tinh nang)
    text.match(/\b(lúc\s*)?(\d{1,2})\s*h\s*(\d{1,2})\b/);

  if (m) {
    const hour = clampInt(parseInt(m[2], 10), 0, 23);
<<<<<<< HEAD
    const minuteRaw = m[4] ? parseInt(m[4], 10) : 0;
    const minute = clampInt(minuteRaw, 0, 59);
    return { hour, minute };
  }

  m = text.match(/\b(lúc\s*)?(\d{1,2})\s*(rưỡi)\b/);
  if (m) {
    const hour = clampInt(parseInt(m[2], 10), 0, 23);
    return { hour, minute: 30 };
  }

  m = text.match(/\b(lúc\s*)?(\d{1,2})\b/);
  if (m && /\b(lúc|giờ|h)\b/.test(text)) {
    const hour = clampInt(parseInt(m[2], 10), 0, 23);
    return { hour, minute: 0 };
=======

    const minuteRaw = m[4] ? parseInt(m[4], 10) : 0;

    const minute = clampInt(minuteRaw, 0, 59);

    return {
      hour,
      minute,
    };
  }

  // 7 rưỡi
  m = text.match(/\b(lúc\s*)?(\d{1,2})\s*(rưỡi)\b/);

  if (m) {
    const hour = clampInt(parseInt(m[2], 10), 0, 23);

    return {
      hour,
      minute: 30,
    };
  }

  // lúc 7
  m = text.match(/\blúc\s*(\d{1,2})\b/);

  if (m) {
    const hour = clampInt(parseInt(m[1], 10), 0, 23);

    return {
      hour,
      minute: 0,
    };
>>>>>>> 6f7925b (hoan thien tinh nang)
  }

  return null;
}

export function parseExplicitDate(text, now) {
<<<<<<< HEAD
  // dd/mm(/yyyy) or dd-mm(-yyyy)
  let m = text.match(/\b(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\b/);
  if (m) {
    const day = clampInt(parseInt(m[1], 10), 1, 31);
    const month = clampInt(parseInt(m[2], 10), 1, 12);
    let year = m[3] ? parseInt(m[3], 10) : now.getFullYear();
    if (year < 100) year += 2000;
    return new Date(year, month - 1, day);
  }

  // "ngày 12 tháng 5 (năm 2026)"
  m = text.match(/\bngày\s+(\d{1,2})\s+tháng\s+(\d{1,2})(?:\s+năm\s+(\d{4}))?\b/);
  if (m) {
    const day = clampInt(parseInt(m[1], 10), 1, 31);
    const month = clampInt(parseInt(m[2], 10), 1, 12);
    const year = m[3] ? parseInt(m[3], 10) : now.getFullYear();
=======
  // dd/mm/yyyy
  // dd-mm-yyyy

  let m = text.match(/\b(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\b/);

  if (m) {
    const day = clampInt(parseInt(m[1], 10), 1, 31);

    const month = clampInt(parseInt(m[2], 10), 1, 12);

    let year = m[3] ? parseInt(m[3], 10) : now.getFullYear();

    if (year < 100) {
      year += 2000;
    }

    return new Date(year, month - 1, day);
  }

  // ngày 12 tháng 5 năm 2026

  m = text.match(
    /\bngày\s+(\d{1,2})\s+tháng\s+(\d{1,2})(?:\s+năm\s+(\d{4}))?\b/,
  );

  if (m) {
    const day = clampInt(parseInt(m[1], 10), 1, 31);

    const month = clampInt(parseInt(m[2], 10), 1, 12);

    const year = m[3] ? parseInt(m[3], 10) : now.getFullYear();

>>>>>>> 6f7925b (hoan thien tinh nang)
    return new Date(year, month - 1, day);
  }

  return null;
}

export function parseRelativeDate(text, now) {
<<<<<<< HEAD
  // Avoid \b for Vietnamese diacritics (Unicode word boundary issues)
  if (/(?:^|\s)(hôm nay)(?:\s|$)/.test(text)) {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }
  if (/(?:^|\s)(ngày mai)(?:\s|$)/.test(text)) {
    const d = new Date(now);
    d.setDate(d.getDate() + 1);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  if (/(?:^|\s)(mốt|ngày kia)(?:\s|$)/.test(text)) {
    const d = new Date(now);
    d.setDate(d.getDate() + 2);
=======
  if (/(?:^|\s)(hôm nay)(?:\s|$)/.test(text)) {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  if (/(?:^|\s)(ngày mai)(?:\s|$)/.test(text)) {
    const d = new Date(now);

    d.setDate(d.getDate() + 1);

    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  if (/(?:^|\s)(mốt|ngày kia)(?:\s|$)/.test(text)) {
    const d = new Date(now);

    d.setDate(d.getDate() + 2);

>>>>>>> 6f7925b (hoan thien tinh nang)
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  let m = text.match(/(?:^|\s)(\d+)\s+ngày\s+nữa(?:\s|$)/);
<<<<<<< HEAD
  if (m) {
    const days = clampInt(parseInt(m[1], 10), 0, 365);
    const d = new Date(now);
    d.setDate(d.getDate() + days);
=======

  if (m) {
    const days = clampInt(parseInt(m[1], 10), 0, 365);

    const d = new Date(now);

    d.setDate(d.getDate() + days);

>>>>>>> 6f7925b (hoan thien tinh nang)
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  return null;
}

export function buildReminderDateTime({ dateOnly, time, rawText }) {
<<<<<<< HEAD
  if (!dateOnly || !isValidDate(dateOnly)) return null;

  const h = applyDayPeriod(rawText, time?.hour ?? 9);
  const m = time?.minute ?? 0;
  const dt = new Date(dateOnly.getFullYear(), dateOnly.getMonth(), dateOnly.getDate(), h, m, 0, 0);
=======
  if (!dateOnly || !isValidDate(dateOnly)) {
    return null;
  }

  const hour = applyDayPeriod(rawText, time?.hour ?? 9);

  const minute = time?.minute ?? 0;

  const dt = new Date(
    dateOnly.getFullYear(),
    dateOnly.getMonth(),
    dateOnly.getDate(),
    hour,
    minute,
    0,
    0,
  );

>>>>>>> 6f7925b (hoan thien tinh nang)
  return isValidDate(dt) ? dt : null;
}

export function extractTitle(rawText) {
  let t = stripCommandNoise(rawText);

<<<<<<< HEAD
  // remove time phrases to keep title clean
  t = t
    .replace(/\b(hôm nay|ngày mai|ngày kia|mốt)\b/g, " ")
    .replace(/\b(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\b/g, " ")
    .replace(/\bngày\s+\d{1,2}\s+tháng\s+\d{1,2}(?:\s+năm\s+\d{4})?\b/g, " ")
    .replace(/\b(lúc\s*)?\d{1,2}\s*(h|giờ)\s*(\d{1,2})?\b/g, " ")
    .replace(/\b(lúc\s*)?\d{1,2}\s*h\s*(\d{1,2})\b/g, " ")
    .replace(/\b(lúc\s*)?\d{1,2}\s*rưỡi\b/g, " ")
    .replace(/\b(sáng|chiều|tối|đêm)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!t) return "Nhắc việc";
=======
  t = t
    .replace(/\b(hôm nay|ngày mai|ngày kia|mốt)\b/gi, " ")
    .replace(/\b(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\b/g, " ")
    .replace(/\bngày\s+\d{1,2}\s+tháng\s+\d{1,2}(?:\s+năm\s+\d{4})?\b/gi, " ")
    .replace(/\b(lúc\s*)?\d{1,2}\s*(h|giờ|:)\s*(\d{1,2})?\s*(p|phút)?\b/gi, " ")
    .replace(/\b(lúc\s*)?\d{1,2}\s*rưỡi\b/gi, " ")
    .replace(/\b(sáng|chiều|tối|đêm)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!t) {
    return "Nhắc việc";
  }

>>>>>>> 6f7925b (hoan thien tinh nang)
  return t;
}

export function tryExtractNewTitle(rawText) {
<<<<<<< HEAD
  // Only treat as "change title" when user explicitly mentions content/title,
  // or uses quotes after "thành". Avoid interpreting "sang ngày mai..." as title.
  let m = rawText.match(/\b(nội dung|tiêu đề)\s*(là|thành)?\s*(.+)\s*$/i);
  if (m?.[3]) {
    const candidate = (m[3] || "").trim();
    return candidate || null;
  }

  m = rawText.match(/\bthành\s+[[""](.+?)[[""]]\s*$/i);
  if (m?.[1]) {
    const candidate = (m[1] || "").trim();
=======
  let m = rawText.match(/\b(nội dung|tiêu đề)\s*(là|thành)?\s*(.+)\s*$/i);

  if (m?.[3]) {
    const candidate = (m[3] || "").trim();

    return candidate || null;
  }

  m = rawText.match(/\bthành\s+["“](.+?)["”]\s*$/i);

  if (m?.[1]) {
    const candidate = (m[1] || "").trim();

>>>>>>> 6f7925b (hoan thien tinh nang)
    return candidate || null;
  }

  return null;
}

export function pickCandidatesByTitle(reminders, rawText) {
  const t = extractTitle(rawText);
<<<<<<< HEAD
  const key = normalizeText(t);
  if (!key) return [];

  // simple contains-based matching
=======

  const key = normalizeText(t);

  if (!key) return [];

>>>>>>> 6f7925b (hoan thien tinh nang)
  return reminders.filter((r) => normalizeText(r.title).includes(key));
}

export async function extractWithLlm(rawText, now) {
  const systemPrompt = `
Bạn là bộ trích xuất dữ liệu lịch/nhắc việc.
Nhiệm vụ: từ câu tiếng Việt của người dùng, trích xuất thông tin nhắc việc và trả về JSON DUY NHẤT.

YÊU CẦU:
- Chỉ xuất JSON, không thêm chữ khác.
- JSON schema:
{
  "title": string,
  "datetime_iso": string | null
}
<<<<<<< HEAD
- "datetime_iso" phải là ISO-8601 (ví dụ "2026-05-09T14:30:00+07:00") theo múi giờ Asia/Ho_Chi_Minh.
=======
- "datetime_iso" phải là ISO-8601 theo múi giờ Asia/Ho_Chi_Minh.
>>>>>>> 6f7925b (hoan thien tinh nang)
- Nếu người dùng không nói rõ thời gian/ngày → để null.
`;

  const userPrompt = `
[NOW]
<<<<<<< HEAD
${now.toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" })}
=======
${now.toLocaleString("en-US", {
  timeZone: "Asia/Ho_Chi_Minh",
})}
>>>>>>> 6f7925b (hoan thien tinh nang)

[USER MESSAGE]
${rawText}
`;

  const response = await axios.post(
    env.LLM_URL,
    {
      model: env.LLM_MODEL,
      messages: [
<<<<<<< HEAD
        { role: "system", content: systemPrompt.trim() },
        { role: "user", content: userPrompt.trim() },
      ],
      temperature: 0.0,
      max_tokens: 220,
      stream: false,
    },
    { timeout: 30000 },
=======
        {
          role: "system",
          content: systemPrompt.trim(),
        },
        {
          role: "user",
          content: userPrompt.trim(),
        },
      ],
      temperature: 0,
      max_tokens: 220,
      stream: false,
    },
    {
      timeout: 30000,
    },
>>>>>>> 6f7925b (hoan thien tinh nang)
  );

  const output = response?.data?.choices?.[0]?.message?.content?.trim() || "";

  const jsonText = output
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    const parsed = JSON.parse(jsonText);
<<<<<<< HEAD
    const title = typeof parsed?.title === "string" ? parsed.title.trim() : "";
    const datetimeIso =
      typeof parsed?.datetime_iso === "string" ? parsed.datetimeIso.trim() : null;
=======

    const title = typeof parsed?.title === "string" ? parsed.title.trim() : "";

    // FIXED BUG HERE
    const datetimeIso =
      typeof parsed?.datetime_iso === "string"
        ? parsed.datetime_iso.trim()
        : null;
>>>>>>> 6f7925b (hoan thien tinh nang)

    return {
      title: title || extractTitle(rawText),
      datetimeIso: datetimeIso || null,
    };
<<<<<<< HEAD
  } catch {
=======
  } catch (err) {
    console.error("LLM parse error:", err);

>>>>>>> 6f7925b (hoan thien tinh nang)
    return null;
  }
}

export function tryRuleBased(rawText) {
<<<<<<< HEAD
  const text = normalizeText(rawText);
  const now = getNow();

  const dateOnly = parseExplicitDate(text, now) || parseRelativeDate(text, now);
  const time = parseTimeOfDay(text);
  const dt = dateOnly ? buildReminderDateTime({ dateOnly, time, rawText: text }) : null;

  const title = extractTitle(text);

  return { now, title, reminderTime: dt, hasAnySignal: Boolean(dateOnly || time) };
=======
  const normalized = normalizeText(rawText);

  const now = getNow();

  const dateOnly =
    parseExplicitDate(normalized, now) || parseRelativeDate(normalized, now);

  const time = parseTimeOfDay(normalized);

  const dt = dateOnly
    ? buildReminderDateTime({
        dateOnly,
        time,
        rawText: normalized,
      })
    : null;

  // giữ nguyên dấu tiếng Việt cho title
  const title = extractTitle(rawText);

  return {
    now,
    title,
    reminderTime: dt,
    hasAnySignal: Boolean(dateOnly || time),
  };
>>>>>>> 6f7925b (hoan thien tinh nang)
}

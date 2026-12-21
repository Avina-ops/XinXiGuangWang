import { demos, beijingDate } from "../demoOptions.js";
import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { homedir } from "node:os";

export async function inquiries(req, res, next) {
  if (req.url !== "/home/api/inquiries") return next();
  const end = status => res.writeHead(status, { "Cache-Control": "no-store" }).end();
  if (req.method !== "POST") return end(405);
  if (req.headers["sec-fetch-site"] === "cross-site") return end(403);
  if (req.headers["content-type"]?.split(";")[0] !== "application/json") return end(415);
  let data;
  try {
    let body = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 4096) return end(413);
    }
    data = JSON.parse(body);
  } catch { return end(400); }
  const { name, phone, topic, message } = data ?? {};
  if (![name, phone, topic, message].every(value => typeof value === "string") ||
    !name.trim() || name.length > 50 || !/^\+?\d{7,15}$/.test(phone) ||
    !["demo","consult","partner","career","geo"].includes(topic) || message.length > 600) return end(422);
  let booking;
  if (topic === "demo") {
    const { company = "", date, period, product } = data;
    if (typeof company !== "string" || company.length > 100 ||
      !demos.some(item => item.id === product) || !["上午", "下午"].includes(period) ||
      typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10) !== date ||
      date <= beijingDate()) return end(422);
    booking = { company, date, period, product };
  }
  const dir = process.env.NEW_SITE_INQUIRY_DIR || join(homedir(), ".xinxi-new-inquiries");
  try {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    await writeFile(join(dir, randomUUID() + ".json"),
      JSON.stringify({ name, phone, topic, message, booking, createdAt: new Date() }),
      { flag: "wx", mode: 0o600 });
    end(201);
  } catch { end(503); }
}

import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";

export async function appointments(req, res, next) {
  if (req.url !== "/api/appointments") return next ? next() : res.writeHead(404).end();
  const reply = (status, data = {}) => {
    res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify(data));
  };
  if (req.method !== "POST") return reply(405);
  if (req.headers["content-type"]?.split(";")[0] !== "application/json") return reply(415);
  if (req.headers["sec-fetch-site"] === "cross-site") return reply(403);
  let input;
  try {
    let body = "";
    req.setEncoding("utf8");
    for await (const part of req) {
      body += part;
      if (body.length > 4096) return reply(413);
    }
    input = JSON.parse(body);
  } catch { return reply(400); }
  const { name, phone, date, period } = input ?? {};
  const today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0,10);
  if (![name,phone,date,period].every(v => typeof v === "string") ||
      !name.trim() || name.length > 50 || !/^\+?[0-9]{7,15}$/.test(phone) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0,10) !== date || date <= today ||
      !["上午","下午"].includes(period)) return reply(422);
  const dir = process.env.APPOINTMENT_DIR || join(homedir(), ".xinxi-appointments");
  const id = randomUUID();
  try {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    await writeFile(join(dir, id + ".json"), JSON.stringify({
      id, name: name.trim(), phone, date, period, createdAt: new Date(), status: "pending"
    }), { flag: "wx", mode: 0o600 });
    reply(201, { id });
  } catch { reply(503); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  createServer((req,res) => appointments(req,res)).listen(Number(process.env.PORT || 8787), "127.0.0.1");

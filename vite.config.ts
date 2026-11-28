import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { Connect } from "vite";

const dataFile = path.resolve("data/inquiries.json");

type Row = {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  email: string;
  willing: string;
  status: string;
  answers: unknown;
};

function readAll(): Row[] {
  if (!fs.existsSync(dataFile)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(dataFile, "utf8")) as unknown;
    return Array.isArray(parsed) ? (parsed as Row[]) : [];
  } catch {
    return [];
  }
}

function writeAll(rows: Row[]) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  fs.writeFileSync(dataFile, JSON.stringify(rows, null, 2));
}

function authorized(req: IncomingMessage, hostKey: string) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const a = Buffer.from(token);
  const b = Buffer.from(hostKey);
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}

function send(res: ServerResponse, code: number, body: unknown) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function readBody(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buf.length;
    if (size > 300_000) throw new Error("too large");
    chunks.push(buf);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function suffix(req: IncomingMessage) {
  const raw = (req.url || "/").split("?")[0];
  return raw.replace(/^\/api\/inquiries/, "") || "/";
}

async function handler(req: IncomingMessage, res: ServerResponse, hostKey: string) {
  try {
    const method = req.method || "GET";
    const pathName = suffix(req);

    if (method === "POST" && (pathName === "/" || pathName === "")) {
      const parsed = JSON.parse(await readBody(req)) as Partial<Row>;
      if (!parsed || typeof parsed.id !== "string" || !parsed.answers) {
        send(res, 400, { error: "Incomplete inquiry." });
        return;
      }
      const now = new Date().toISOString();
      const all = readAll();
      const index = all.findIndex((row) => row.id === parsed.id);
      if (index >= 0) {
        const prev = all[index];
        all[index] = {
          ...prev,
          name: String(parsed.name || prev.name || ""),
          email: String(parsed.email || ""),
          willing: String(parsed.willing || ""),
          answers: parsed.answers,
          updatedAt: now,
        };
      } else {
        all.push({
          id: parsed.id,
          createdAt: parsed.createdAt || now,
          updatedAt: now,
          name: String(parsed.name || ""),
          email: String(parsed.email || ""),
          willing: String(parsed.willing || ""),
          status: "new",
          answers: parsed.answers,
        });
      }
      writeAll(all);
      send(res, 200, { ok: true, id: parsed.id });
      return;
    }

    if (!authorized(req, hostKey)) {
      send(res, 401, { error: "The ledger key was not recognized." });
      return;
    }

    if (method === "GET" && (pathName === "/" || pathName === "")) {
      send(res, 200, readAll().sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)));
      return;
    }

    const id = decodeURIComponent(pathName.replace(/^\//, ""));
    if (!id) {
      send(res, 404, { error: "Missing id." });
      return;
    }

    if (method === "PATCH") {
      const parsed = JSON.parse(await readBody(req)) as { status?: string };
      const allowed = ["new", "noted", "invited", "closed"];
      if (!parsed.status || !allowed.includes(parsed.status)) {
        send(res, 400, { error: "Unknown status." });
        return;
      }
      const all = readAll();
      const index = all.findIndex((row) => row.id === id);
      if (index < 0) {
        send(res, 404, { error: "Not found." });
        return;
      }
      all[index] = { ...all[index], status: parsed.status, updatedAt: new Date().toISOString() };
      writeAll(all);
      send(res, 200, { ok: true });
      return;
    }

    if (method === "DELETE") {
      writeAll(readAll().filter((row) => row.id !== id));
      send(res, 200, { ok: true });
      return;
    }

    send(res, 405, { error: "Method not allowed." });
  } catch {
    send(res, 400, { error: "The inquiry could not be stored." });
  }
}

function inquiryApi(hostKey: string): Plugin {
  const attach = (server: ViteDevServer | { middlewares: Connect.Server }) => {
    server.middlewares.use("/api/inquiries", (req, res, next) => {
      void handler(req, res, hostKey).catch(() => next());
    });
  };
  return {
    name: "inquiry-api",
    configureServer: attach,
    configurePreviewServer: attach,
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    base: "./",
    plugins: [react(), inquiryApi(env.HOST_KEY || "")],
    server: { port: 5173 },
  };
});

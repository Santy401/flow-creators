import fs from "fs";
import path from "path";
import type { XSession } from "./types";

const DATA_DIR = path.join(process.cwd(), ".data");
const TOKEN_FILE = path.join(DATA_DIR, "x-session.json");

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readSession(): XSession | null {
  try {
    ensureDir();
    if (!fs.existsSync(TOKEN_FILE)) return null;
    const raw = fs.readFileSync(TOKEN_FILE, "utf-8");
    return JSON.parse(raw) as XSession;
  } catch {
    return null;
  }
}

export function writeSession(session: XSession): void {
  ensureDir();
  fs.writeFileSync(TOKEN_FILE, JSON.stringify(session, null, 2));
}

export function clearSession(): void {
  try {
    if (fs.existsSync(TOKEN_FILE)) {
      fs.unlinkSync(TOKEN_FILE);
    }
  } catch {
    // ignore
  }
}

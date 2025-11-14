import { NextResponse } from "next/server";
import fs from "fs";
import jwt from "jsonwebtoken";

const DB = "/tmp/storybit-users.json";
const SECRET = "storybit-secret";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  const raw = fs.existsSync(DB) ? fs.readFileSync(DB, "utf8") : "[]";
  const users = JSON.parse(raw);

  const user = users.find((u: any) => u.email === email && u.password === password);

  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = jwt.sign({ email }, SECRET, { expiresIn: "7d" });

  return NextResponse.json({ token });
}

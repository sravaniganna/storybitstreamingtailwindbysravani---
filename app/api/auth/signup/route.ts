import { NextResponse } from "next/server";
import fs from "fs";

const DB = "/tmp/storybit-users.json";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const raw = fs.existsSync(DB) ? fs.readFileSync(DB, "utf8") : "[]";
  const users = JSON.parse(raw);

  if (users.find((u: any) => u.email === email)) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  users.push({ email, password });
  fs.writeFileSync(DB, JSON.stringify(users, null, 2));

  return NextResponse.json({ success: true });
}

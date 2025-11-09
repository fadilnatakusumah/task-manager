import { userUseCases } from "@/src/core/usecases/composition";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  console.log("🚀 ~ POST ~  password:", password)
  console.log("🚀 ~ POST ~ email:", email)

  try {
    const user = await userUseCases.create.execute(email, password);
    return NextResponse.json({ user, message: "User created successfully", ok: true });
  } catch (error) {
    return NextResponse.json({ error: "Email exists already" }, { status: 400 });
  }
}

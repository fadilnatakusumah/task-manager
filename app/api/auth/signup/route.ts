import { userUseCases } from "@/src/core/usecases/composition";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const newUser = await userUseCases.create.execute(email, password);

    // Important: Don't return the password hash in the response
    // @ts-ignore
    const { password: _, ...userWithoutPassword } = newUser;

    return NextResponse.json(userWithoutPassword, { status: 201 });
  } catch (error) {
    console.error("SIGNUP_ERROR", error);

    if (error instanceof Error && error.message === "Email already registered") {
      return NextResponse.json(
        { error: "User with this email already exists." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "An unexpected error occurred during signup." },
      { status: 500 }
    );
  }
}

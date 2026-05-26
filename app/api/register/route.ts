import { NextResponse } from "next/server";
import { createUser } from "@/lib/auth";

export async function POST(req: Request) {

    try {

        const body = await req.json();

        const user = await createUser(
            body.name,
            body.email,
            body.password
        );

        return NextResponse.json(user);

    } catch (error) {

        return NextResponse.json(
            { error: "Failed to create user" },
            { status: 500 }
        );

    }
}
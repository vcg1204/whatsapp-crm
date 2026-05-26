import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { createToken } from "@/lib/jwt";

export async function POST(req: Request) {

    try {

        const body = await req.json();

        const user = await prisma.user.findUnique({
            where: {
                email: body.email,
            },
        });

        if (!user) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        const validPassword =
            await bcrypt.compare(
                body.password,
                user.password
            );

        if (!validPassword) {
            return NextResponse.json(
                { error: "Invalid password" },
                { status: 401 }
            );
        }

        const token = createToken(user);

        const response = NextResponse.json({
            success: true,
            user,
        });

        response.cookies.set(
            "token",
            token,
            {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                path: "/",
            }
        );

        return response;

    } catch (error) {

        return NextResponse.json(
            { error: "Login failed" },
            { status: 500 }
        );

    }
}
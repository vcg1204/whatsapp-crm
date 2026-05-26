import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {

    try {

        const body = await req.json();

        const message =
            await prisma.conversation.create({
                data: {
                    leadId: body.leadId,
                    sender: "agent",
                    message: body.message,
                },
            });

        return NextResponse.json(
            message
        );

    } catch (error) {

        return NextResponse.json(
            { error: "Failed" },
            { status: 500 }
        );

    }
}
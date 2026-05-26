import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {

    try {

        const conversations =
            await prisma.conversation.findMany({
                include: {
                    lead: true,
                },
                orderBy: {
                    createdAt: "desc",
                },
            });

        return NextResponse.json(
            conversations
        );

    } catch (error) {

        return NextResponse.json(
            { error: "Failed" },
            { status: 500 }
        );

    }
}
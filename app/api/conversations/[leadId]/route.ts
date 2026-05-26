import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
    req: Request,
    {
        params,
    }: {
        params: {
            leadId: string;
        };
    }
) {

    try {

        const messages =
            await prisma.conversation.findMany({
                where: {
                    leadId: params.leadId,
                },
                orderBy: {
                    createdAt: "asc",
                },
            });

        return NextResponse.json(
            messages
        );

    } catch (error) {

        return NextResponse.json(
            { error: "Failed" },
            { status: 500 }
        );

    }
}


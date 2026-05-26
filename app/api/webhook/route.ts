import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {

    try {

        const body = await req.json();

        let lead = await prisma.lead.findUnique({
            where: {
                phone: body.phone,
            },
        });

        if (!lead) {

            lead = await prisma.lead.create({
                data: {
                    name: body.name || "WhatsApp Lead",
                    phone: body.phone,
                    status: "New",
                    stage: "New",
                    priority: "Warm",
                    source: "WhatsApp",
                    expectedValue: 50000,
                },
            });

        }

        await prisma.conversation.create({
            data: {
                leadId: lead.id,
                sender: "customer",
                message: body.message,
            },
        });

        return NextResponse.json({
            success: true,
        });

    } catch (error) {

        console.log(error);
        return NextResponse.json(
            { error: "Webhook failed" },
            { status: 500 }
        );

    }
}
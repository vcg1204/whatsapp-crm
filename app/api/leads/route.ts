import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const leads = await prisma.lead.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });

        return NextResponse.json(leads);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch leads" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const lead = await prisma.lead.create({
            data: {
                name: body.name,
                phone: body.phone,
                status: body.status,
                stage: body.stage,
                priority: body.priority,
                source: body.source,
                expectedValue: 50000,
            },
        });

        return NextResponse.json(lead);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to create lead" },
            { status: 500 }
        );
    }
}
export async function PATCH(req: Request) {
    try {
        const body = await req.json();

        const updatedLead = await prisma.lead.update({
            where: {
                id: body.id,
            },
            data: {
                stage: body.stage,
            },
        });

        return NextResponse.json(updatedLead);

    } catch (error) {

        return NextResponse.json(
            { error: "Failed to update lead" },
            { status: 500 }
        );

    }
}
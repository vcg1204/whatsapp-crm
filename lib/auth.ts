import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function createUser(
    name: string,
    email: string,
    password: string
) {

    const hashedPassword = await bcrypt.hash(
        password,
        10
    );

    return prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
        },
    });
}
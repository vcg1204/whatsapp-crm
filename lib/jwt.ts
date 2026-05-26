import jwt from "jsonwebtoken";

const JWT_SECRET =
    process.env.JWT_SECRET!;

export function createToken(user: any) {

    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role,
        },
        JWT_SECRET,
        {
            expiresIn: "7d",
        }
    );
}
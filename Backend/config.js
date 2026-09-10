import "dotenv/config";
export function required(name) {
    const value = process.env[name];
    if (!value) throw new Error(`Missing required configuration: ${name}`);
    return value;
}
export const jwtSecret = required("JWT_SECRET");
if (jwtSecret.length < 32) throw new Error("JWT_SECRET must contain at least 32 characters");

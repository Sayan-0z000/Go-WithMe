import arcjet, {tokenBucket} from "@arcjet/next";

export const aj = arcjet({
    key: process.env.ARCJET_KEY!,
    rules: [
        tokenBucket({
            mode: process.env.NODE_ENV === "development" ? "DRY_RUN" : "LIVE",
            characteristics: ["userId"],
            refillRate: 10,
            interval: 60,
            capacity: 100,
        }),
    ],
});
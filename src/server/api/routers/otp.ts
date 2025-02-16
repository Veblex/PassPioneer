import { z } from "zod";

import {
    createTRPCRouter,
    protectedProcedure,
} from "~/server/api/trpc";

import * as OTPAuth from "otpauth";

export const otpRouter = createTRPCRouter({
    getTotp: protectedProcedure
        .input(z.object({ algorithm: z.string(), digits: z.number(), period: z.number(), secret: z.string() }))
        .query(({ input }) => {
            const totp = new OTPAuth.TOTP({
                issuer: "PassPioneer",
                label: "Test",
                algorithm: "SHA1",
                digits: 6,
                period: 30,
                secret: input.secret
            });

            const token = totp.generate();
            const delta = totp.validate({ token, window: 1 });
            const seconds = totp.period - (Math.floor(Date.now() / 1000) % totp.period);
            const uri = totp.toString();
            
            return {token, delta, seconds, uri, parsedUri: JSON.stringify(OTPAuth.URI.parse(uri))};
        }),
});

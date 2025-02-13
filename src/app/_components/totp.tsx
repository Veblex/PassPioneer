'use client'

import { api } from "~/trpc/react"

export function Totp({ secret }: { secret: string }) {
    const PERIOD = 30;

    const totpObj = { algorithm: "SHA1", digits: 6, period: PERIOD, secret };
    const [totp] = api.otp.getTotp.useSuspenseQuery(totpObj);

    const utils = api.useUtils();
    const refreshTotp = async () => {
        await utils.otp.invalidate();
    }

    setTimeout(refreshTotp, totp.seconds * 1000)

    return (
        <div className="flex flex-col gap-4 items-center py-4">
            <div>
                <p className="text-muted-foreground">Code: <span className="text-foreground text-3xl font-semibold">{totp.token}</span></p>
                <p className="text-muted-foreground">Delta: <span className="text-foreground font-semibold">{totp.delta}</span></p>
                <p className="text-muted-foreground">Seconds: <span className="text-foreground font-semibold">{totp.seconds}</span></p>
                <p className="text-muted-foreground">Uri: <span className="text-foreground font-semibold">{totp.uri}</span></p>
                <p className="text-muted-foreground">ParsedUri: <span className="text-foreground font-semibold">{totp.parsedUri}</span></p>
                <p>unixEpoch: {Math.round(new Date().getTime() / 1000.0)}</p>
            </div>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    console.log(e);

                    refreshTotp();
                }}
                className="flex flex-col gap-2 mt-2"
            >
                <button
                    type="submit"
                    className="bg-secondary py-2 px-4 rounded-md"
                >
                    Refetch code
                </button>
            </form>
        </div>
    )
}
'use client'

import { api } from "~/trpc/react"

export function Totp({ algorithm, digits, period, secret }: { algorithm: string; digits: number; period: number; secret: string }) {
    const totpObj = { algorithm, digits, period, secret };
    const [totp] = api.otp.getTotp.useSuspenseQuery(totpObj);

    const utils = api.useUtils();
    const refreshTotp = async () => {
        await utils.otp.invalidate();
    }

    setTimeout(() => {
        void refreshTotp();
    }, totp.seconds * 1000);

    return (
        <div className="flex flex-col gap-4 max-w-[640px] overflow-auto">
            <div>
                <p className="text-muted-foreground">Code: <span className="text-foreground text-3xl font-semibold">{totp.token}</span></p>
                <p className="text-muted-foreground">Delta: <span className="text-foreground font-semibold">{totp.delta}</span></p>
                <p className="text-muted-foreground">Seconds: <span className="text-foreground font-semibold">{totp.seconds}</span></p>
                <p className="text-muted-foreground">Uri: <span className="text-foreground font-semibold">{totp.uri}</span></p>
                <p className="text-muted-foreground">ParsedUri: <span className="text-foreground font-semibold">{totp.parsedUri}</span></p>
                {/* <p>unixEpoch: {Math.round(new Date().getTime() / 1000.0)}</p> */}
            </div>
            <form className="flex flex-col gap-2 mt-2" onSubmit={async (e) => {
                e.preventDefault();
                await refreshTotp();
            }}>
                <button type="submit" className="mx-auto w-fit bg-secondary py-2 px-4 rounded-md">Refetch code</button>
            </form>
        </div>
    )
}
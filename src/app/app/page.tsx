import Link from "next/link";

import { Totp } from "~/app/_components/totp";
import { LatestPost } from "~/app/_components/post";
import { Gradient } from "~/app/_components/span";
import { auth } from "~/server/auth";
import { api, HydrateClient } from "~/trpc/server";
import { Reader } from "../_components/reader";


export default async function App() {
    // const hello = await api.post.hello({ text: "from tRPC" });
    // const session = await auth();

    const secret = "JBSWY3DPEHPK3PXP";

    // if (session?.user) {
    //     void api.post.getLatest.prefetch();
    //     void api.post.getAll.prefetch();
    //     void api.otp.getTotp.prefetch({ algorithm: "SHA1", digits: 6, period: 30, secret });
    // }

    return (
        <HydrateClient>
            <article className="flex flex-col items-center py-24 px-2 mx-auto container">
                <div className="flex flex-col gap-12">
                    {/* <div className="flex flex-col">
                        <p className="text-xl text-muted-foreground">
                            {hello ? hello.greeting : "Loading tRPC query..."}
                        </p>
                        <div className="flex flex-col items-start gap-4">
                            <p className="text-2xl text-foreground">
                                {session && <span>Logged in as <Gradient>{session.user?.name}</Gradient></span>}
                            </p>
                            <Link
                                href={session ? "/api/auth/signout" : "/api/auth/signin"}
                                className="rounded-xl bg-white/10 px-6 py-2 font-semibold no-underline transition hover:bg-white/20"
                            >
                                {session ? "Sign out" : "Sign in"}
                            </Link>
                        </div>
                    </div>
                    {session?.user && <LatestPost />} */}
                    <div className="flex flex-col gap-4 items-center py-4 max-w-96">
                        <Reader></Reader>
                    </div>

                    {/* <div className="flex flex-col gap-4 items-center py-4 max-w-96">
                        <Totp secret={secret} />
                    </div> */}
                </div>
            </article>
        </HydrateClient>
    );
}

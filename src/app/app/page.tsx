import { Totp } from "~/app/_components/totp";
import { LatestPost } from "~/app/_components/post";
import { Gradient } from "~/app/_components/span";
import { auth } from "~/server/auth";
import { api, HydrateClient } from "~/trpc/server";
import { Reader } from "~/app/_components/reader";


export default async function App() {
    const hello = await api.post.hello({ text: "from tRPC" });
    const session = await auth();

    const secret = "JBSWY3DPEHPK3PXP";

    if (session?.user) {
        void api.post.getLatest.prefetch();
        void api.post.getAll.prefetch();
        void api.otp.getTotp.prefetch({ algorithm: "SHA1", digits: 6, period: 30, secret });
    }

    return (
        <HydrateClient>
            <article className="flex justify-center pt-24 px-2 mx-auto container">
                <div className="flex flex-col gap-12">
                    <p className="text-2xl text-muted-foreground">
                        {hello ? hello.greeting : "Loading tRPC query..."}<br />
                        {session && <span className="text-3xl text-foreground">Logged in as <Gradient>{session.user?.name}</Gradient></span>}
                    </p>
                    <div className="flex gap-24 flex-wrap">
                        {session?.user && <LatestPost />}
                        <div className="flex flex-col gap-4 items-center">
                            <Reader />
                            {session?.user && <Totp algorithm={"SHA1"} digits={6} period={30} secret={secret} />}
                        </div>
                    </div>
                </div>
            </article>
        </HydrateClient>
    );
}

import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";
import Link from "next/link";

type Page = {
    href: string;
    title: string;
    children?: Page[];
};

const pages: Page[] = [
    {
        href: "/app",
        title: "App",
    },
    {
        href: "/help",
        title: "Help",
    },
];

export default function Header() {
    return (
        <header className="sticky top-0 border-b bg-background/60 py-1 backdrop-blur-sm">
            <div className="container mx-auto">
                <div className="flex justify-between gap-6 pr-3">
                    <Link
                        className="flex h-11 items-center gap-1.5 px-3 pl-4 text-xl transition-opacity hover:opacity-85"
                        href={"/"}
                    >
                        <Lock
                            className="size-5 text-primary"
                            strokeWidth={2.5}
                        />
                        <span className="">PassPioneer</span>
                    </Link>

                    <div className="flex items-center gap-2">
                        <div className="flex">
                            {pages.map((page, index) => (
                                <Link
                                    key={index}
                                    href={page.href}
                                    className="flex h-11 items-center gap-1.5 px-3 underline-offset-2 hover:underline"
                                >
                                    {page.title}
                                </Link>
                            ))}
                        </div>

                        <Button>Login</Button>
                    </div>
                </div>
            </div>
        </header>
    );
}

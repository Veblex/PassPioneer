import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { ArrowUpRight, GitFork, Lock, LucideIcon } from "lucide-react";

type Page = {
    href: string;
    title: string;
    icon?: LucideIcon;
    target?: "_blank" | "_self" | "_parent" | "_top" | "_unfencedTop";
    children?: Page[];
};

const pages: Page[] = [
    {
        href: "/features",
        title: "Features",
    },
    {
        href: "/pricing",
        title: "Pricing",
    },
    {
        href: "/open-source",
        title: "Open source",
    },
    {
        href: "https://github.com/Veblex/PassPioneer",
        title: "GitHub",
        target: "_blank",
        icon: GitFork,
    },
];

export default function Header() {
    return (
        <header className="sticky top-2">
            <div className="container mx-auto rounded-2xl border px-3 py-2">
                <div className="flex justify-between gap-6">
                    <Link
                        className="flex h-11 items-center gap-1.5 px-2 text-xl transition-opacity hover:opacity-85"
                        href={"/"}
                    >
                        <Lock
                            className="size-5 text-primary"
                            strokeWidth={2.5}
                        />
                        <span>PassPioneer</span>
                    </Link>

                    <div className="flex items-center gap-3">
                        <div className="flex">
                            {pages.map((page, index) => (
                                <Link
                                    key={index}
                                    href={page.href}
                                    referrerPolicy="same-origin"
                                    target={page.target}
                                    className="flex h-11 items-center gap-1.5 px-4 text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                                >
                                    {page.icon && (
                                        <page.icon className="size-4" />
                                    )}
                                    {page.title}
                                </Link>
                            ))}
                        </div>
                        <Link href={"/app"} className={cn(buttonVariants())}>
                            Open web app
                            <ArrowUpRight className="size-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}

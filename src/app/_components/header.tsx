import { auth } from "~/server/auth";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu"
import { Button } from "~/components/ui/button";
import Link from "next/link";

import {
    LifeBuoy,
    LogIn,
    LogOut,
    Menu,
    Settings,
    User,
} from "lucide-react"

import { ThemeDropdown } from "./theme_dropdown";

export async function Header() {
    const session = await auth();

    return (
        <header className="sticky top-0 bg-background/75 backdrop-blur-md border-b-[1px]">
            <div className="flex justify-between items-center p-2 mx-auto container">
                <div>
                    <p className="text-2xl">
                        <Link href="/">PassPioneer</Link>
                    </p>
                </div>
                <div className="flex gap-4 items-center">
                    <nav>
                        <ul className="flex gap-6 text-base">
                            <li>
                                <Link href="/app">App</Link>
                            </li>
                            <li>
                                <Link href="https://github.com/kimlukasmyrvold/PassPioneer" target="_blank">GitHub</Link>
                            </li>
                        </ul>
                    </nav>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant={null} size={'icon'} className="[&_svg]:size-auto hover:bg-transparent rounded-full">
                                <Menu size={30} />
                                <span className="sr-only">Open menu</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            {session && (
                                <>
                                    <DropdownMenuLabel>
                                        <p className="capitalize text-muted-foreground text-xs">Welcome, <br /><span className="font-semibold text-lg text-foreground">{session.user.name}</span></p>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                </>
                            )}

                            <DropdownMenuGroup>
                                {session && (
                                    <>
                                        <DropdownMenuItem>
                                            <User />
                                            <span>Profile</span>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <Settings />
                                            <span>Settings</span>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                    </>
                                )}
                                <DropdownMenuItem>
                                    <LifeBuoy />
                                    <span>Support</span>
                                </DropdownMenuItem>
                                <ThemeDropdown />
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem asChild>
                                <Link href={session ? "/api/auth/signout" : "/api/auth/signin"}>
                                    {session ? (
                                        <>
                                            <LogOut />
                                            <span>Sign out</span>
                                        </>
                                    ) : (
                                        <>
                                            <LogIn />
                                            <span>Sign in</span>
                                        </>
                                    )}
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
}
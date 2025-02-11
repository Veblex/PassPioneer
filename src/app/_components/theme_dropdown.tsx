'use client'

import {
    DropdownMenuItem,
    DropdownMenuPortal,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
} from "~/components/ui/dropdown-menu"

import { useTheme } from "next-themes";
import { cn } from "~/lib/utils";

import {
    Monitor,
    Moon,
    Palette,
    Sun,
} from "lucide-react"

export function ThemeDropdown() {
    const { theme, setTheme } = useTheme();

    return (
        <DropdownMenuSub>
            <DropdownMenuSubTrigger>
                <Palette />
                <span>Change theme</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
                <DropdownMenuSubContent>
                    <DropdownMenuItem className={cn(theme === 'light' && 'bg-accent text-accent-foreground')} onClick={() => setTheme("light")}>
                        <Sun />
                        Light
                    </DropdownMenuItem>
                    <DropdownMenuItem className={cn(theme === 'dark' && 'bg-accent text-accent-foreground')} onClick={() => setTheme("dark")}>
                        <Moon />
                        Dark
                    </DropdownMenuItem>
                    <DropdownMenuItem className={cn(theme === 'system' && 'bg-accent text-accent-foreground')} onClick={() => setTheme("system")}>
                        <Monitor />
                        System
                    </DropdownMenuItem>
                </DropdownMenuSubContent>
            </DropdownMenuPortal>
        </DropdownMenuSub>
    )
}
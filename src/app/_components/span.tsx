import { cn } from "~/lib/utils";

export function Gradient({ children, classname }: Readonly<{ children: React.ReactNode; classname?: string | undefined }>) {
    return <span className={cn("bg-clip-text text-transparent bg-gradient-to-br from-primary to-accent", classname)}>{children}</span>
}
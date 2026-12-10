import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-transparent bg-secondary text-sm font-medium whitespace-nowrap text-foreground outline outline-offset-2 outline-transparent transition-all hover:bg-secondary hover:text-muted-foreground focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default:
                    "bg-primary text-primary-foreground hover:bg-primary/85 hover:text-primary-foreground/85",
                secondary: "",
                outline: "border-border bg-input hover:bg-input/85",
                destructive:
                    "bg-destructive text-white hover:bg-destructive/85 hover:text-white/85",
                ghost: "bg-transparent",
                link: "bg-transparent underline underline-offset-2 hover:bg-transparent hover:decoration-muted-foreground",
            },
            size: {
                default: "h-9 min-w-9 px-4",
                sm: "h-6 min-w-6 gap-1.5 px-1.5",
                lg: "h-11 min-w-11 px-6",
                icon: "size-9",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

function Button({
    className,
    variant,
    size,
    ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
    return (
        <button
            className={cn(buttonVariants({ variant, size, className }))}
            type="button"
            {...props}
        />
    );
}

export { Button, buttonVariants };

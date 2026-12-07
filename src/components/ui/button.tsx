import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap rounded-md text-sm font-medium border border-transparent transition-all disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground",
                secondary: "bg-secondary",
                outline: "border-border",
                destructive: "bg-destructive",
                ghost: "",
                link: "",
            },
            size: {
                default: "h-9 min-w-9 px-4",
                sm: "h-6 min-w-6",
                lg: "h-11 min-w-11 px-6",
                icon: "size-9",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function Button({
    className,
    variant,
    size,
    asChild = false,
    ...props
}: React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean;
    }) {
    return (
        <button
            className={cn(buttonVariants({ variant, size, className }))}
            type="button"
            {...props}
        />
    );
}

export { Button, buttonVariants };

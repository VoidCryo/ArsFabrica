import * as AvatarPrimitive from "@radix-ui/react-avatar"
import * as React from "react"
import { Image } from "@unpic/react"

import { cn } from "@/lib/utils"

function Avatar({
    className,
    ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
    return (
        <AvatarPrimitive.Root
            data-slot="avatar"
            className={cn(
                "relative flex size-8 shrink-0 overflow-hidden rounded-full",
                className
            )}
            {...props}
        />
    )
}

function AvatarImage({
    className,
    src,
    alt,
    width = 32,
    height = 32,
    ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image> & {
    width?: number
    height?: number
}) {
    return (
        <AvatarPrimitive.Image asChild src={src} {...props}>
            <Image
                src={src as string}
                alt={alt ?? ""}
                width={width}
                height={height}
                background="auto"
                data-slot="avatar-image"
                className={cn("aspect-square size-full object-cover", className)}
            />
        </AvatarPrimitive.Image>
    )
}

function AvatarFallback({
    className,
    ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
    return (
        <AvatarPrimitive.Fallback
            data-slot="avatar-fallback"
            className={cn(
                "bg-muted flex size-full items-center justify-center rounded-full",
                className
            )}
            {...props}
        />
    )
}

export { Avatar, AvatarImage, AvatarFallback }

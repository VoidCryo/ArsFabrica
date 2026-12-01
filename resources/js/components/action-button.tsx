import { Check, Eye, Pencil, Trash2, X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

type ActionButtonProps = Omit<ComponentProps<typeof Button>, "size"> & {
    label: string;
    icon: ReactNode;
};

function ActionButton({
    label,
    icon,
    variant,
    className,
    ...props
}: ActionButtonProps) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    type="button"
                    variant={variant}
                    size="icon"
                    title={label}
                    aria-label={label}
                    className={className}
                    {...props}
                >
                    {icon}
                </Button>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
        </Tooltip>
    );
}

export function DetailAction<T>({
    item,
    onDetail,
}: {
    item: T;
    onDetail: (item: T) => void;
}) {
    return (
        <ActionButton
            label="Detail"
            variant="default"
            icon={<Eye />}
            onClick={() => onDetail(item)}
        />
    );
}

export function EditAction<T>({
    item,
    onEdit,
}: {
    item: T;
    onEdit: (item: T) => void;
}) {
    return (
        <ActionButton
            label="Edit"
            variant="warning"
            icon={<Pencil />}
            onClick={() => onEdit(item)}
        />
    );
}

// Dipakai sebagai trigger <ConfirmDeleteDialog />, jadi props dari
// DialogTrigger (onClick, ref, aria-*) harus diteruskan ke Button.
export function DeleteAction(
    props: Omit<ComponentProps<typeof Button>, "size" | "variant" | "children">,
) {
    return (
        <ActionButton
            label="Hapus"
            variant="destructive"
            icon={<Trash2 />}
            {...props}
        />
    );
}

export function AcceptAction<T>({
    item,
    onAccept,
}: {
    item: T;
    onAccept: (item: T) => void;
}) {
    return (
        <ActionButton
            label="Terima"
            icon={<Check />}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => onAccept(item)}
        />
    );
}

export function RejectAction<T>({
    item,
    onReject,
}: {
    item: T;
    onReject: (item: T) => void;
}) {
    return (
        <ActionButton
            label="Tolak"
            variant="destructive"
            icon={<X />}
            onClick={() => onReject(item)}
        />
    );
}

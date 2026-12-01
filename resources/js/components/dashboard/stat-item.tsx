import type { LucideIcon } from 'lucide-react';
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from '@/components/ui/item';

type Props = {
    icon: LucideIcon;
    title: string;
    description: string;
    value: number | string;
};

export function StatItem({ icon: Icon, title, description, value }: Props) {
    return (
        <Item variant="outline">
            <ItemMedia variant="icon">
                <Icon />
            </ItemMedia>
            <ItemContent>
                <ItemTitle>{title}</ItemTitle>
                <ItemDescription>{description}</ItemDescription>
            </ItemContent>
            <ItemActions>
                <span className="text-2xl font-bold tabular-nums">{value}</span>
            </ItemActions>
        </Item>
    );
}

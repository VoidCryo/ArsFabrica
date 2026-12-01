import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';

type Props = {
    badge?: string;
    title: string;
    description?: string;
    children?: ReactNode;
};

export function PageHero({ badge, title, description, children }: Props) {
    return (
        <section className="mx-4 mt-6 overflow-hidden rounded-2xl border bg-gradient-to-br from-secondary/70 via-secondary/30 to-background">
            <div className="px-6 py-12 sm:px-10 sm:py-16">
                <div className="max-w-2xl space-y-4">
                    {badge && <Badge variant="secondary">{badge}</Badge>}
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
                    {description && (
                        <p className="text-lg text-muted-foreground">{description}</p>
                    )}
                    {children}
                </div>
            </div>
        </section>
    );
}

export function InfoContainer({ children }: { children: ReactNode }) {
    return (
        <div className="w-full space-y-12 px-4 pt-4 pb-4">{children}</div>
    );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
            <div className="space-y-3 leading-relaxed text-muted-foreground">{children}</div>
        </section>
    );
}

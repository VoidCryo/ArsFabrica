import { Link, usePage } from '@inertiajs/react';
import { Home, Info, LayoutGrid, Menu, SportShoe } from 'lucide-react';
import AppLogo from '@/components/layout/app-logo';
import AppLogoIcon from '@/components/layout/app-logo-icon';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { UserMenuContent } from '@/components/layout/user-menu-content';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import { extracurricularsUrl } from '@/lib/extracurricular';
import { pageUrls } from '@/lib/site';
import { dashboard, login, register } from '@/routes';
import type { BreadcrumbItem, NavItem, Profile } from '@/types';
import storage from '@/routes/storage';

type Props = {
    breadcrumbs?: BreadcrumbItem[];
};

type HeaderNavItem = NavItem & { exact?: boolean; auth?: boolean };

const mainNavItems: HeaderNavItem[] = [
    { title: 'Beranda', href: '/', icon: Home, exact: true },
    { title: 'Ekstrakulikuler', href: extracurricularsUrl, icon: SportShoe },
    { title: 'Tentang', href: pageUrls.about, icon: Info },
    { title: 'Dashboard', href: dashboard(), icon: LayoutGrid, auth: true },
];

const activeItemStyles =
    'text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100';

export function AppHeader({ breadcrumbs = [] }: Props) {
    const page = usePage();
    const { auth } = page.props;
    const getInitials = useInitials();
    const { isCurrentUrl } = useCurrentUrl();
    const navItems = mainNavItems.filter((item) => !item.auth || auth.user);
    const isActive = (item: HeaderNavItem) => isCurrentUrl(item.href, undefined, !item.exact);

    return (
        <>
            <div className="sticky top-0 z-40 border-b border-sidebar-border/80 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
                <div className="mx-auto flex h-16 items-center px-4 md:max-w-7xl">
                    <div className="lg:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="mr-2 h-[34px] w-[34px]"
                                >
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent
                                side="left"
                                className="flex h-full w-64 flex-col items-stretch justify-between bg-sidebar"
                            >
                                <SheetTitle className="sr-only">
                                    Menu navigasi
                                </SheetTitle>
                                <SheetHeader className="flex justify-start text-left">
                                    <AppLogoIcon className="size-8" />
                                </SheetHeader>
                                <div className="flex h-full flex-1 flex-col justify-between space-y-4 p-4 text-sm">
                                    <div className="flex flex-col space-y-4">
                                        {navItems.map((item) => (
                                            <Link
                                                key={item.title}
                                                href={item.href}
                                                className={cn(
                                                    'flex items-center space-x-2 font-medium',
                                                    !isActive(item) && 'text-muted-foreground',
                                                )}
                                            >
                                                {item.icon && <item.icon className="h-5 w-5" />}
                                                <span>{item.title}</span>
                                            </Link>
                                        ))}
                                    </div>

                                    {!auth.user && (
                                        <div className="flex flex-col gap-2">
                                            <Button asChild variant="outline">
                                                <Link href={login()}>Masuk</Link>
                                            </Button>
                                            <Button asChild>
                                                <Link href={register()}>Daftar</Link>
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>

                    <Link
                        href="/"
                        prefetch
                        className="flex items-center space-x-2"
                    >
                        <AppLogo />
                    </Link>

                    <div className="ml-6 hidden h-full items-center space-x-6 lg:flex">
                        <NavigationMenu className="flex h-full items-stretch">
                            <NavigationMenuList className="flex h-full items-stretch space-x-2">
                                {navItems.map((item) => (
                                    <NavigationMenuItem
                                        key={item.title}
                                        className="relative flex h-full items-center"
                                    >
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                navigationMenuTriggerStyle(),
                                                isActive(item) && activeItemStyles,
                                                'h-9 cursor-pointer px-3',
                                            )}
                                        >
                                            {item.icon && (
                                                <item.icon className="mr-2 h-4 w-4" />
                                            )}
                                            {item.title}
                                        </Link>
                                        {isActive(item) && (
                                            <div className="absolute bottom-0 left-0 h-0.5 w-full translate-y-px bg-black dark:bg-white"></div>
                                        )}
                                    </NavigationMenuItem>
                                ))}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    <div className="ml-auto flex items-center space-x-2">
                        {auth.user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        className="size-10 rounded-full p-1"
                                    >
                                        <Avatar className="size-8 overflow-hidden rounded-full">
                                            <AvatarImage
                                                src={
                                                    auth.profile?.avatar
                                                        ? storage.file({ path: auth.profile.avatar }).url
                                                        : undefined
                                                }
                                                alt={auth.user.name}
                                            />
                                            <AvatarFallback className="rounded-lg bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                                                {getInitials(auth.user.name ?? '')}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="end">
                                    <UserMenuContent user={auth.user} profile={auth.profile as Profile} />
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <div className="hidden items-center gap-2 lg:flex">
                                <Button asChild variant="ghost" size="sm">
                                    <Link href={login()}>Masuk</Link>
                                </Button>
                                <Button asChild size="sm">
                                    <Link href={register()}>Daftar</Link>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {breadcrumbs.length > 1 && (
                <div className="flex w-full border-b border-sidebar-border/70">
                    <div className="mx-auto flex h-12 w-full items-center justify-start px-4 text-neutral-500 md:max-w-7xl">
                        <Breadcrumbs breadcrumbs={breadcrumbs} />
                    </div>
                </div>
            )}
        </>
    );
}

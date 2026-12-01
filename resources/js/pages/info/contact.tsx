import { Head } from '@inertiajs/react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { InfoContainer, PageHero } from '@/components/info/page-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { site } from '@/lib/site';

const items = [
    { icon: Mail, title: 'Email', value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: Phone, title: 'Telepon', value: site.contact.phone, href: `tel:${site.contact.phone.replace(/[^\d+]/g, '')}` },
    { icon: MapPin, title: 'Alamat', value: site.contact.address },
    { icon: Clock, title: 'Jam Layanan', value: site.contact.hours },
];

export default function Contact() {
    return (
        <>
            <Head title="Kontak" />

            <PageHero
                badge="Kontak"
                title="Hubungi kami"
                description="Ada pertanyaan seputar ekstrakulikuler atau kendala pada akunmu? Silakan hubungi kami lewat kanal berikut."
            />

            <InfoContainer>
                <div className="grid gap-4 sm:grid-cols-2">
                    {items.map(({ icon: Icon, title, value, href }) => (
                        <Card key={title}>
                            <CardHeader>
                                <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                                    <Icon className="size-5" />
                                </div>
                                <CardTitle>{title}</CardTitle>
                                <CardDescription>
                                    {href ? (
                                        <a href={href} className="text-foreground hover:underline">
                                            {value}
                                        </a>
                                    ) : (
                                        value
                                    )}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    ))}
                </div>

                <Card>
                    <CardContent className="text-sm leading-relaxed text-muted-foreground">
                        Untuk pertanyaan tentang kegiatan tertentu, kamu juga dapat menghubungi pembimbing
                        ekstrakulikuler yang bersangkutan. Nama pembimbing tercantum pada halaman detail
                        setiap ekstrakulikuler.
                    </CardContent>
                </Card>
            </InfoContainer>
        </>
    );
}

import { Form } from '@inertiajs/react';
import { useState } from 'react';
import RegistrationController from '@/actions/App/Http/Controllers/Student/RegistrationController';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';

type Props = {
    extracurricularId: number;
    extracurricularName: string;
    size?: 'default' | 'sm' | 'lg';
};

/** Tombol daftar dengan konfirmasi sebelum pendaftaran dikirim. */
export function RegisterExtracurricularButton({ extracurricularId, extracurricularName, size = 'sm' }: Props) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button type="button" size={size} onClick={() => setOpen(true)}>
                Daftar
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogTitle>Daftar ke {extracurricularName}?</DialogTitle>
                    <DialogDescription>
                        Pendaftaranmu akan dikirim ke pembimbing untuk ditinjau. Kamu akan mendapat notifikasi
                        ketika pendaftaranmu diterima atau ditolak.
                    </DialogDescription>

                    <Form
                        {...RegistrationController.store.form(extracurricularId)}
                        options={{ preserveScroll: true }}
                        onSuccess={() => setOpen(false)}
                    >
                        {({ processing }) => (
                            <DialogFooter className="gap-2">
                                <DialogClose asChild>
                                    <Button type="button" variant="secondary" disabled={processing}>
                                        Batal
                                    </Button>
                                </DialogClose>
                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    Ya, daftar
                                </Button>
                            </DialogFooter>
                        )}
                    </Form>
                </DialogContent>
            </Dialog>
        </>
    );
}

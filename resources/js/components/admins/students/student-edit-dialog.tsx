import { Form } from '@inertiajs/react';
import StudentController from '@/actions/App/Http/Controllers/Admins/StudentController';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import type { ProfileGrade, ProfileMajor, User } from '@/types';
import { StudentFormFields } from './student-form-fields';

type Props = {
    student: User | null;
    grades: ProfileGrade[];
    majors: ProfileMajor[];
    onClose: () => void;
};

export function StudentEditDialog({ student, grades, majors, onClose }: Props) {
    return (
        <Dialog open={student !== null} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Siswa</DialogTitle>
                    <DialogDescription>Perbarui data {student?.name}.</DialogDescription>
                </DialogHeader>

                {student && (
                    <Form
                        key={student.id}
                        {...StudentController.update.form(student.id)}
                        options={{ preserveScroll: true }}
                        encType="multipart/form-data"
                        onSuccess={onClose}
                        className="space-y-4"
                    >
                        {({ processing, errors }) => (
                            <>
                                <StudentFormFields mode="edit" student={student} grades={grades} majors={majors} errors={errors} />

                                <DialogFooter className="gap-2">
                                    <DialogClose asChild>
                                        <Button variant="secondary" type="button">
                                            Batal
                                        </Button>
                                    </DialogClose>
                                    <Button type="submit" disabled={processing}>
                                        Simpan Perubahan
                                    </Button>
                                </DialogFooter>
                            </>
                        )}
                    </Form>
                )}
            </DialogContent>
        </Dialog>
    );
}

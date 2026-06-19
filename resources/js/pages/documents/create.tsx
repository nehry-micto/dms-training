import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import documents from '@/routes/documents';

const Create = () => {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        file: null,
    } as {
        title: string;
        description: string;
        file: File | null;
    });

    const submit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        post(documents.store().url, {
            forceFormData: true,
        });
    };

    return (
        <div className="max-w-3xl space-y-6 p-8">
            <h1 className="text-2xl leading-0 font-semibold">
                Create Document
            </h1>
            <p className="text-muted-foreground">
                Fill in the details below to create a new document.
            </p>
            <form onSubmit={submit}>
                <FieldGroup>
                    <Field>
                        <FieldLabel htmlFor="fieldgroup-title">
                            Title
                        </FieldLabel>
                        <Input
                            id="fieldgroup-title"
                            name="title"
                            placeholder="Document Title"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            aria-invalid={errors.title ? 'true' : 'false'}
                        />
                        <p className="text-sm text-destructive">
                            {errors.title}
                        </p>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="fieldgroup-description">
                            Description
                        </FieldLabel>
                        <Textarea
                            id="fieldgroup-description"
                            name="description"
                            placeholder="Document description"
                            value={data.description}
                            onChange={(e) =>
                                setData('description', e.target.value)
                            }
                            aria-invalid={errors.description ? 'true' : 'false'}
                        />
                        <p className="text-sm text-destructive">
                            {errors.description}
                        </p>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="fieldgroup-file">File</FieldLabel>
                        <Input
                            id="fieldgroup-file"
                            name="file"
                            placeholder="Upload document"
                            type="file"
                            onChange={(e) =>
                                setData('file', e.target.files?.[0] || null)
                            }
                            aria-invalid={errors.file ? 'true' : 'false'}
                        />
                        <p className="text-sm text-destructive">
                            {errors.file}
                        </p>
                    </Field>
                    <Field orientation="horizontal">
                        <Button type="reset" variant="outline">
                            Cancel
                        </Button>
                        <Button disabled={processing} type="submit">
                            Submit
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    );
};

Create.layout = {
    breadcrumbs: [
        {
            title: 'Documents',
            href: documents.index(),
        },
        {
            title: 'Create',
        },
    ],
};

export default Create;

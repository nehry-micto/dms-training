import { Link, router } from '@inertiajs/react';
import { PlusCircle, Trash } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import documentRoute from '@/routes/documents';
import type { Document } from '@/types/models/document';

interface Filters {
    search?: string;
}

const Index = ({
    documents,
    filters,
}: {
    documents: Document[];
    filters: Filters;
}) => {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        handleFilterDebounce();
    };

    // debounce filter by 300ms
    const handleFilterDebounce = () => {
        setTimeout(() => {
            router.get(
                documentRoute.index(),
                {
                    search: search,
                },
                {
                    preserveState: true,
                    replace: true,
                },
            );
        }, 300);
    };

    return (
        <div className="p-8">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Documents</h1>
                <Button asChild>
                    <Link href={documentRoute.create()}>
                        <PlusCircle className="size-4" />
                        Create Document
                    </Link>
                </Button>
            </div>
            <div>
                <div>
                    <Input
                        placeholder="Search..."
                        className="mb-4 w-lg"
                        value={search}
                        onChange={handleSearchChange}
                    />
                </div>
                <Table>
                    <TableCaption>A list of your recent invoices.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-50">Title</TableHead>
                            <TableHead className="w-50">Description</TableHead>
                            <TableHead>File</TableHead>
                            <TableHead className="text-right">
                                Created At
                            </TableHead>
                            <TableHead>Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {documents.map((document: Document) => {
                            return (
                                <TableRow key={document.id}>
                                    <TableCell className="font-medium">
                                        {document.title}
                                    </TableCell>
                                    <TableCell>
                                        {document.description}
                                    </TableCell>
                                    <TableCell>{document.file_path}</TableCell>
                                    <TableCell className="text-right">
                                        {new Date(
                                            document.created_at,
                                        ).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell>
                                        <Button
                                            onClick={() => {
                                                if (
                                                    !confirm(
                                                        'Are you sure you want to delete this document?',
                                                    )
                                                ) {
                                                    return;
                                                }

                                                router.delete(
                                                    documentRoute.destroy(
                                                        document.uuid,
                                                    ),
                                                );
                                            }}
                                            variant="ghost"
                                            size="sm"
                                        >
                                            <Trash className="size-4 text-red-500" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

Index.layout = {
    breadcrumbs: [
        {
            title: 'Documents',
            href: documentRoute.index(),
        },
    ],
};

export default Index;

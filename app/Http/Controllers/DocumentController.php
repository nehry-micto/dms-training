<?php

namespace App\Http\Controllers;

use App\Models\Document;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DocumentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {

        $request->validate([
            'search' => 'nullable|string|max:255',
            'trashed' => 'nullable|boolean'
        ]);



        $documents = Document::when($request->trashed, function ($query) {
            $query->onlyTrashed();
        })
            ->when($request->search, function ($query, $search) {
                $query->where('title', 'ILIKE', "%{$search}%");
            })
            ->latest()->get();

        return Inertia::render('documents/index', [
            'documents' => $documents,
            'filters' => $request->only(['search', 'trashed'])
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('documents/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        $request->validate([
            'title' => 'required|string|max:255|min:3',
            'description' => 'nullable|string',
            'file' => 'required|file|max:10240|mimetypes:application/pdf', // max 10MB
        ]);

        $filePath = $request->file('file')->store('documents');

        Document::create([
            'title' => $request->title,
            'description' => $request->description,
            'file' => $filePath
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Document uploaded successfully!'
        ]);

        return redirect()->route('documents.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Document $document)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Document $document)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Document $document)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(String $id)
    {

        $document = Document::where('uuid', $id)->firstOrFail();
        $document->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Document deleted successfully!'
        ]);

        return redirect()->route('documents.index');
    }
}

<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HseGallery;
use Illuminate\Http\Request;

class HseController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'media_type' => 'required|string|max:255',
            'file' => 'required|file|mimes:jpeg,png,jpg,webp,mp4,mov,avi|max:20480',
            'description' => 'nullable|string',
        ]);

        $filePath = null;
        if ($request->hasFile('file')) {
            $file = $request->file('file');
            $filename = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            $file->move(public_path('uploads/hse'), $filename);
            $filePath = 'uploads/hse/' . $filename;
        }

        HseGallery::create([
            'media_type' => $request->media_type,
            'file_path' => $filePath,
            'description' => $request->description,
        ]);

        return redirect()->back()->with('success', 'Dokumentasi Galeri HSE berhasil ditambahkan!');
    }

    public function update(Request $request, $id)
    {
        $hse = HseGallery::findOrFail($id);

        $request->validate([
            'media_type' => 'required|string|max:255',
            'file' => 'nullable|file|mimes:jpeg,png,jpg,webp,mp4,mov,avi|max:20480',
            'description' => 'nullable|string',
        ]);

        $filePath = $hse->file_path;

        if ($request->hasFile('file')) {
            if ($filePath && file_exists(public_path($filePath))) {
                @unlink(public_path($filePath));
            }

            $file = $request->file('file');
            $filename = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            $file->move(public_path('uploads/hse'), $filename);
            $filePath = 'uploads/hse/' . $filename;
        }

        $hse->update([
            'media_type' => $request->media_type,
            'file_path' => $filePath,
            'description' => $request->description,
        ]);

        return redirect()->back()->with('success', 'Dokumentasi Galeri HSE berhasil diperbarui!');
    }

    public function destroy($id)
    {
        $hse = HseGallery::findOrFail($id);

        if ($hse->file_path && file_exists(public_path($hse->file_path))) {
            @unlink(public_path($hse->file_path));
        }

        $hse->delete();

        return redirect()->back()->with('success', 'Dokumentasi HSE berhasil dihapus!');
    }
}
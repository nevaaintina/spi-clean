<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CompanyHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class CompanyHistoryController extends Controller
{
    /**
     * Menyimpan data company history baru ke database.
     */
    public function store(Request $request)
    {
        $request->validate([
            'year'        => 'required|string|max:255',
            'title'       => 'required|string|max:255',
            'description' => 'nullable|string',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            $file->move(public_path('uploads/company_histories'), $filename);
            $imagePath = 'uploads/company_histories/' . $filename;
        }

        CompanyHistory::create([
            'year'        => $request->year,
            'title'       => $request->title,
            'description' => $request->description ?? $request->title,
            'image_path'  => $imagePath,
        ]);

        return redirect()->back()->with('success', 'Company history berhasil ditambahkan.');
    }

    /**
     * Memperbarui data company history di database.
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'year'        => 'required|string|max:255',
            'title'       => 'required|string|max:255',
            'description' => 'nullable|string',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096',
        ]);

        $companyHistory = CompanyHistory::findOrFail($id);
        $imagePath = $companyHistory->image_path;

        // Jika pengguna mencentang hapus foto saat ini
        if ($request->boolean('remove_image') && $imagePath) {
            if (File::exists(public_path($imagePath))) {
                File::delete(public_path($imagePath));
            }
            $imagePath = null;
        }

        // Jika pengguna mengunggah foto baru
        if ($request->hasFile('image')) {
            if ($imagePath && File::exists(public_path($imagePath))) {
                File::delete(public_path($imagePath));
            }
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            $file->move(public_path('uploads/company_histories'), $filename);
            $imagePath = 'uploads/company_histories/' . $filename;
        }

        $companyHistory->update([
            'year'        => $request->year,
            'title'       => $request->title,
            'description' => $request->description ?? $request->title,
            'image_path'  => $imagePath,
        ]);

        return redirect()->back()->with('success', 'Company history berhasil diperbarui.');
    }

    /**
     * Menghapus data company history dari database.
     */
    public function destroy(CompanyHistory $companyHistory)
    {
        if ($companyHistory->image_path && File::exists(public_path($companyHistory->image_path))) {
            File::delete(public_path($companyHistory->image_path));
        }

        $companyHistory->delete();

        return redirect()->back()->with('success', 'Company history berhasil dihapus.');
    }
}
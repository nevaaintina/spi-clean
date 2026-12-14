<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Project;
use Illuminate\Support\Facades\File;

class ProjectController extends Controller
{
    /**
     * Menyimpan data proyek baru beserta upload foto ke folder public/images/projects.
     */
    public function store(Request $request)
    {
        // 1. Validasi input dari form admin (title, location, year, description opsional; image wajib)
        $validated = $request->validate([
            'title'       => 'nullable|string|max:255',
            'location'    => 'nullable|string|max:255',
            'year'        => 'nullable|string|max:20',
            'image'       => 'required|image|mimes:jpeg,png,jpg,webp|max:10240',
            'description' => 'nullable|string',
        ]);

        // Ubah nilai null menjadi string kosong agar kompatibel dengan kolom database yang NOT NULL
        $validated['title']       = $validated['title'] ?? '';
        $validated['location']    = $validated['location'] ?? '';
        $validated['year']        = $validated['year'] ?? '';
        $validated['description'] = $validated['description'] ?? '';

        // 2. Proses upload file fisik ke folder public/images/projects
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            
            // Tentukan folder tujuan absolut di dalam folder public Laravel
            $destinationPath = public_path('images/projects');
            
            // Buat foldernya secara otomatis jika belum ada
            if (!File::exists($destinationPath)) {
                File::makeDirectory($destinationPath, 0755, true, true);
            }
            
            // Pindahkan file gambar ke direktori tujuan
            $file->move($destinationPath, $filename);
            
            // Simpan path relatif ke database
            $validated['image'] = 'images/projects/' . $filename;
        }

        // 3. Simpan data ke database
        Project::create($validated);

        // 4. Redirect kembali dengan pesan sukses agar Inertia me-reload props data proyek
        return redirect()->back()->with('success', 'Proyek baru berhasil ditambahkan!');
    }

    /**
     * Memperbarui data proyek beserta pengelolaan file gambar lamanya.
     */
    public function update(Request $request, $id)
    {
        // 1. Validasi input (semua opsional saat update)
        $validated = $request->validate([
            'title'       => 'nullable|string|max:255',
            'location'    => 'nullable|string|max:255',
            'year'        => 'nullable|string|max:20',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:10240',
            'description' => 'nullable|string',
        ]);

        // Ubah nilai null menjadi string kosong agar tidak ditolak database
        $validated['title']       = $validated['title'] ?? '';
        $validated['location']    = $validated['location'] ?? '';
        $validated['year']        = $validated['year'] ?? '';
        $validated['description'] = $validated['description'] ?? '';

        $project = Project::findOrFail($id);

        // 2. Opsi jika centang hapus foto dari frontend
        if ($request->boolean('remove_image')) {
            if ($project->image && File::exists(public_path($project->image))) {
                File::delete(public_path($project->image));
            }
            $validated['image'] = null;
        }

        // 3. Jika pengguna mengunggah gambar baru
        if ($request->hasFile('image')) {
            // Hapus gambar lama dari public_path jika ada
            if ($project->image && File::exists(public_path($project->image))) {
                File::delete(public_path($project->image));
            }

            // Simpan gambar baru ke folder public/images/projects
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            $destinationPath = public_path('images/projects');
            
            if (!File::exists($destinationPath)) {
                File::makeDirectory($destinationPath, 0755, true, true);
            }

            $file->move($destinationPath, $filename);
            $validated['image'] = 'images/projects/' . $filename;
        }

        // 4. Update data ke database
        $project->update($validated);

        return redirect()->back()->with('success', 'Proyek berhasil diperbarui!');
    }

    /**
     * Menghapus data proyek dan file gambarnya dari folder public.
     */
    public function destroy(Project $project)
    {
        // Hapus file fisik jika ada di dalam folder public
        if ($project->image) {
            $filePath = public_path($project->image);
            if (File::exists($filePath)) {
                File::delete($filePath);
            }
        }

        // Hapus data dari database
        $project->delete();

        return redirect()->back()->with('success', 'Proyek berhasil dihapus.');
    }
}
<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TrainingProgram;
use App\Models\TrainingGallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class TrainingCenterController extends Controller
{
    // ================== TRAINING PROGRAMS ==================
    public function storeProgram(Request $request)
    {
        $request->validate([
            'category'    => 'required|string|max:255',
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'image'       => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            $file->move(public_path('uploads/training_programs'), $filename);
            $imagePath = 'uploads/training_programs/' . $filename;
        }

        TrainingProgram::create([
            'category'    => $request->category,
            'title'       => $request->title,
            'description' => $request->description,
            'image'       => $imagePath,
        ]);

        return back()->with('success', 'Program Training berhasil ditambahkan.');
    }

    public function updateProgram(Request $request, $id)
    {
        $program = TrainingProgram::findOrFail($id);

        $request->validate([
            'category'    => 'required|string|max:255',
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $imagePath = $program->image;
        if ($request->hasFile('image')) {
            if ($imagePath && File::exists(public_path($imagePath))) {
                File::delete(public_path($imagePath));
            }
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            $file->move(public_path('uploads/training_programs'), $filename);
            $imagePath = 'uploads/training_programs/' . $filename;
        }

        $program->update([
            'category'    => $request->category,
            'title'       => $request->title,
            'description' => $request->description,
            'image'       => $imagePath,
        ]);

        return back()->with('success', 'Program Training berhasil diperbarui.');
    }

    public function destroyProgram($id)
    {
        $program = TrainingProgram::findOrFail($id);

        if ($program->image && File::exists(public_path($program->image))) {
            File::delete(public_path($program->image));
        }

        $program->delete();

        return back()->with('success', 'Program Training berhasil dihapus.');
    }

    // ================== TRAINING GALLERIES ==================
    public function storeGallery(Request $request)
    {
        $request->validate([
            'image'   => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
            'caption' => 'nullable|string|max:255',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . preg_replace('/\s+/', '_', $file->getClientOriginalName());
            $file->move(public_path('uploads/training_galleries'), $filename);
            $imagePath = 'uploads/training_galleries/' . $filename;
        }

        TrainingGallery::create([
            'image'   => $imagePath,
            'caption' => $request->caption,
        ]);

        return back()->with('success', 'Foto dokumentasi training berhasil diunggah.');
    }

    public function destroyGallery($id)
    {
        $gallery = TrainingGallery::findOrFail($id);

        if ($gallery->image && File::exists(public_path($gallery->image))) {
            File::delete(public_path($gallery->image));
        }

        $gallery->delete();

        return back()->with('success', 'Foto dokumentasi berhasil dihapus.');
    }
}
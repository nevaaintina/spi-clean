<?php

namespace App\Http\Controllers\Admin;
use Illuminate\Support\Facades\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\HomeSetting;
use App\Models\Project;
use App\Models\Branch;
use App\Models\Product;
use App\Models\Article;
use App\Models\MediaGallery;
use App\Models\Testimonial;
use App\Models\Poster;
use App\Models\Milestone;
use App\Models\TeamMember;
use App\Models\Customer;
use App\Models\JobVacancy;
use App\Models\Service;
use App\Models\Setting;
use App\Models\CompanyHistory;
use App\Models\HseGallery; 
use App\Models\TrainingProgram;
use App\Models\TrainingGallery;

class DashboardController extends Controller
{
    public function index()
    {
        // Mengambil path file PDF katalog produk secara permanen dari database
        $productCatalog = Setting::where('key', 'product_catalog_pdf')->first();
        // Mengambil path file PDF Company Profile secara permanen dari database
        $companyProfile = Setting::where('key', 'company_profile_catalog_pdf')->first();

        return Inertia::render('Admin/Dashboard', [
            'homeSetting'           => HomeSetting::first(),
            'projects'              => Project::latest()->get(),
            'branches'              => Branch::all(),
            'products'              => Product::all(),
            'articles'              => Article::latest()->get(), 
            'mediaGalleries'        => MediaGallery::all(),
            'testimonials'          => Testimonial::latest()->get(),
            'activePoster'          => Poster::where('is_active', true)->latest()->first(),
            'posters'               => Poster::latest()->get(),
            'milestones'            => Milestone::latest()->get(),
            'companyHistories'      => CompanyHistory::orderBy('year', 'asc')->get(),
            'teamMembers'           => TeamMember::all(),
            'customers'             => Customer::all(),
            'jobVacancies'          => JobVacancy::latest()->get(),
            'services'              => Service::latest()->get(),
            'hseGalleries'          => HseGallery::latest()->get(), 
            'trainingPrograms'      => TrainingProgram::latest()->get(),
            'trainingGalleries'     => TrainingGallery::latest()->get(),
            
            // Menyediakan data katalog PDF utama untuk Produk
            'productCatalogPdf'     => $productCatalog ? $productCatalog->value : null,
            // Menyediakan data PDF Company Profile untuk halaman About
            'companyProfileFile'    => $companyProfile ? $companyProfile->value : null,
        ]);
    }
}
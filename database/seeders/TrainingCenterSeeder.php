<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\TrainingProgram;
use App\Models\TrainingGallery;

class TrainingCenterSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Seed 7 Program Training (Customer & Operator + Employee Training)
        $programs = [
            [
                'category'    => 'Customer & Operator Training',
                'title'       => 'On-Site Operator Training',
                'description' => 'Pelatihan operator di lokasi tambang untuk memastikan pengoperasian unit XCMG secara aman dan optimal.',
                'image'       => 'images/program-on-site-operator.png',
            ],
            [
                'category'    => 'Customer & Operator Training',
                'title'       => 'Daily Maintenance Training',
                'description' => 'Pelatihan perawatan unit yang mencakup pemeriksaan harian dan prosedur pemeliharaan dasar alat berat.',
                'image'       => 'images/program-daily-maintenance.png',
            ],
            [
                'category'    => 'Customer & Operator Training',
                'title'       => 'Product Knowledge & Technology Introduction',
                'description' => 'Pengenalan teknologi unit terbaru, seperti XCMG XW160H Hybrid Dump Truck, serta fitur dan spesifikasi produk.',
                'image'       => 'images/program-product-knowledge.png',
            ],
            [
                'category'    => 'Employee Training & Development',
                'title'       => 'XCMG Principal Training',
                'description' => 'Pelatihan teknis dan pengembangan pengetahuan melalui program bersama prinsipal XCMG.',
                'image'       => 'images/program-xcmg-principal.png',
            ],
            [
                'category'    => 'Employee Training & Development',
                'title'       => 'Advanced Technical Training',
                'description' => 'Pelatihan teknis lanjutan seperti EV Technology, High Voltage Safety, Battery Management System, dan troubleshooting.',
                'image'       => 'images/program-advanced-technical.png',
            ],
            [
                'category'    => 'Employee Training & Development',
                'title'       => 'Internal Training',
                'description' => 'Pembekalan berkelanjutan untuk meningkatkan pengetahuan teknis, standar operasional, dan keselamatan kerja.',
                'image'       => 'images/program-internal-training.png',
            ],
            [
                'category'    => 'Employee Training & Development',
                'title'       => 'Simulator Training',
                'description' => 'Pelatihan menggunakan simulator unit XCMG untuk meningkatkan pemahaman mengenai pengoperasian alat berat.',
                'image'       => 'images/program-simulator-training.png',
            ],
        ];

        foreach ($programs as $program) {
            TrainingProgram::firstOrCreate(
                ['title' => $program['title']],
                $program
            );
        }

        // 2. Seed 5 Foto Dokumentasi Training Activities
        $galleries = [
            [
                'image'   => 'images/mining-operator.png',
                'caption' => 'Operator Training di Area Pertambangan',
            ],
            [
                'image'   => 'images/heavy-maintenance.png',
                'caption' => 'Heavy Equipment Maintenance Training',
            ],
            [
                'image'   => 'images/xcmg-specialist.png',
                'caption' => 'Technical Training Bersama Spesialis XCMG',
            ],
            [
                'image'   => 'images/employee-development.png',
                'caption' => 'Employee Development Activities',
            ],
            [
                'image'   => 'images/simulator-session.png',
                'caption' => 'Equipment Simulator Training',
            ],
        ];

        foreach ($galleries as $gallery) {
            TrainingGallery::firstOrCreate(
                ['caption' => $gallery['caption']],
                $gallery
            );
        }
    }
}
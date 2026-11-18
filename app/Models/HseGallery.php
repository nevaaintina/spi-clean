<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HseGallery extends Model
{
    use HasFactory;

    protected $table = 'hse_galleries';

    protected $fillable = [
        'category',
        'media_type',
        'file_path',
        'description',
    ];
}
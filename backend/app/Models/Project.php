<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'image',
        'category',
        'tags',
        'live_link',
        'github_link',
        'is_featured',
        'is_confidential',
        'order',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'is_confidential' => 'boolean',
    ];
}


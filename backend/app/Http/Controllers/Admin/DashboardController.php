<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use App\Models\Contact;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'total_skills' => Skill::count(),
            'active_skills' => Skill::where('is_active', true)->count(),
            'total_contacts' => Contact::count(),
            'unread_contacts' => Contact::where('is_read', false)->count(),
            'today_contacts' => Contact::whereDate('created_at', today())->count(),
        ];
        
        $recent_contacts = Contact::latest()->take(5)->get();
        
        return view('admin.dashboard', compact('stats', 'recent_contacts'));
    }
}
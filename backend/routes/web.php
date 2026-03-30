<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SkillController;
use App\Http\Controllers\Api\ContactController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/



// ========== BREEZE AUTHENTICATION ROUTES ==========
Route::get('/', function () {
    if (auth()->user()->is_admin) {
        return redirect()->route('admin.dashboard');
    }
    return view('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [App\Http\Controllers\ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [App\Http\Controllers\ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [App\Http\Controllers\ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Include Breeze auth routes (login, register, logout, etc.)
require __DIR__.'/auth.php';

// ========== ADMIN PANEL ROUTES ==========
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    // Dashboard
    // Dashboard
    Route::get('/dashboard', function () {
        // Get stats
        $stats = [
            'total_skills' => \DB::table('skills')->count(),
            'active_skills' => \DB::table('skills')->where('is_active', true)->count(),
            'total_contacts' => \DB::table('contacts')->count(),
            'unread_contacts' => \DB::table('contacts')->where('is_read', false)->count(),
        ];
        
        $recent_contacts = \DB::table('contacts')->latest()->limit(5)->get();
        
        return view('admin.dashboard', compact('stats', 'recent_contacts'));
    })->name('dashboard');
    
    // Skills Management
    Route::get('/skills', function () {
        $skills = \DB::table('skills')->orderBy('category')->orderBy('order')->get();
        return view('admin.skills.index', compact('skills'));
    })->name('skills.index');
    
    Route::get('/skills/create', function () {
        return view('admin.skills.create');
    })->name('skills.create');
    
    Route::post('/skills', function (\Illuminate\Http\Request $request) {
        $request->validate([
            'name' => 'required|string|max:255',
            'level' => 'required|integer|min:0|max:100',
            'category' => 'required|string|max:255',
        ]);
        
        \DB::table('skills')->insert([
            'name' => $request->name,
            'level' => $request->level,
            'category' => $request->category,
            'color' => $request->color ?? '#61DAFB',
            'icon' => $request->icon,
            'order' => $request->order ?? 0,
            'is_active' => $request->has('is_active') ? 1 : 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        
        return redirect()->route('admin.skills.index')->with('success', 'Skill created successfully!');
    })->name('skills.store');

    Route::get('/skills/{id}/edit', function ($id) {
        $skill = \DB::table('skills')->where('id', $id)->first();
        if (!$skill) abort(404);
        return view('admin.skills.edit', compact('skill'));
    })->name('skills.edit');

    Route::put('/skills/{id}', function (\Illuminate\Http\Request $request, $id) {
        $request->validate([
            'name' => 'required|string|max:255',
            'level' => 'required|integer|min:0|max:100',
            'category' => 'required|string|max:255',
        ]);
        
        \DB::table('skills')->where('id', $id)->update([
            'name' => $request->name,
            'level' => $request->level,
            'category' => $request->category,
            'color' => $request->color,
            'icon' => $request->icon,
            'order' => $request->order ?? 0,
            'is_active' => $request->has('is_active') ? 1 : 0,
            'updated_at' => now(),
        ]);
        
        return redirect()->route('admin.skills.index')->with('success', 'Skill updated successfully!');
    })->name('skills.update');

    Route::delete('/skills/{id}', function ($id) {
        \DB::table('skills')->where('id', $id)->delete();
        return redirect()->route('admin.skills.index')->with('success', 'Skill deleted successfully!');
    })->name('skills.destroy');
    
    // Contacts Management
    Route::get('/contacts', function () {
        $contacts = \DB::table('contacts')->latest()->paginate(20);
        return view('admin.contacts.index', compact('contacts'));
    })->name('contacts.index');
    
    Route::get('/contacts/{id}', function ($id) {
        $contact = \DB::table('contacts')->where('id', $id)->first();
        
        if (!$contact) {
            abort(404);
        }
        
        // Mark as read
        \DB::table('contacts')->where('id', $id)->update(['is_read' => true]);
        
        return view('admin.contacts.show', compact('contact'));
    })->name('contacts.show');
    
    Route::delete('/contacts/{id}', function ($id) {
        \DB::table('contacts')->where('id', $id)->delete();
        return redirect()->route('admin.contacts.index')->with('success', 'Message deleted successfully!');
    })->name('contacts.destroy');
    
    // Mark all as read
    Route::post('/contacts/mark-all-read', function () {
        \DB::table('contacts')->where('is_read', false)->update(['is_read' => true]);
        return back()->with('success', 'All messages marked as read!');
    })->name('contacts.mark-all-read');
    
    // Contact Settings
    Route::get('/contact-settings', [App\Http\Controllers\Admin\ContactSettingController::class, 'edit'])->name('contact-settings.edit');
    Route::post('/contact-settings', [App\Http\Controllers\Admin\ContactSettingController::class, 'update'])->name('contact-settings.update');

    // Projects Management
    Route::resource('projects', App\Http\Controllers\Admin\ProjectController::class);

    // Redirect /admin to /admin/dashboard
    Route::get('/', function () {
        return redirect()->route('admin.dashboard');
    });
});

// ========== API ROUTES ==========
// API routes are defined in routes/api.php
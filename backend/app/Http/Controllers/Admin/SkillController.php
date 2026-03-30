<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\Request;

class SkillController extends Controller
{
    public function index()
    {
        $skills = Skill::orderBy('category')->orderBy('order')->get();
        return view('admin.skills.index', compact('skills'));
    }
    
    public function create()
    {
        return view('admin.skills.create');
    }
    
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'level' => 'required|integer|min:0|max:100',
            'category' => 'required|string|max:255',
            'color' => 'nullable|string|max:7',
            'order' => 'nullable|integer',
        ]);
        
        Skill::create([
            'name' => $request->name,
            'level' => $request->level,
            'category' => $request->category,
            'color' => $request->color ?? '#007bff',
            'order' => $request->order ?? 0,
            'is_active' => $request->has('is_active'),
        ]);
        
        return redirect()->route('admin.skills.index')->with('success', 'Skill created successfully!');
    }
    
    public function edit(Skill $skill)
    {
        return view('admin.skills.edit', compact('skill'));
    }
    
    public function update(Request $request, Skill $skill)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'level' => 'required|integer|min:0|max:100',
            'category' => 'required|string|max:255',
            'color' => 'nullable|string|max:7',
            'order' => 'nullable|integer',
        ]);
        
        $skill->update([
            'name' => $request->name,
            'level' => $request->level,
            'category' => $request->category,
            'color' => $request->color,
            'order' => $request->order ?? 0,
            'is_active' => $request->has('is_active'),
        ]);
        
        return redirect()->route('admin.skills.index')->with('success', 'Skill updated successfully!');
    }
    
    public function destroy(Skill $skill)
    {
        $skill->delete();
        return redirect()->route('admin.skills.index')->with('success', 'Skill deleted successfully!');
    }
}
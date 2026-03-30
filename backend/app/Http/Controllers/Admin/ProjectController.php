<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::orderBy('order')->orderBy('created_at', 'desc')->get();
        return view('admin.projects.index', compact('projects'));
    }

    public function create()
    {
        return view('admin.projects.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:255',
            'image' => 'nullable|url',
            'tags' => 'nullable|string',
            'live_link' => 'nullable|url',
            'github_link' => 'nullable|url',
            'order' => 'integer',
        ]);

        Project::create([
            'title' => $request->title,
            'description' => $request->description,
            'category' => $request->category,
            'image' => $request->image,
            'tags' => $request->tags,
            'live_link' => $request->live_link,
            'github_link' => $request->github_link,
            'is_featured' => $request->has('is_featured'),
            'order' => $request->order ?? 0,
        ]);

        return redirect()->route('admin.projects.index')->with('success', 'Project created successfully!');
    }

    public function edit(Project $project)
    {
        return view('admin.projects.edit', compact('project'));
    }

    public function update(Request $request, Project $project)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:255',
            'image' => 'nullable|url',
            'tags' => 'nullable|string',
            'live_link' => 'nullable|url',
            'github_link' => 'nullable|url',
            'order' => 'integer',
        ]);

        $project->update([
            'title' => $request->title,
            'description' => $request->description,
            'category' => $request->category,
            'image' => $request->image,
            'tags' => $request->tags,
            'live_link' => $request->live_link,
            'github_link' => $request->github_link,
            'is_featured' => $request->has('is_featured'),
            'order' => $request->order ?? 0,
        ]);

        return redirect()->route('admin.projects.index')->with('success', 'Project updated successfully!');
    }

    public function destroy(Project $project)
    {
        $project->delete();
        return redirect()->route('admin.projects.index')->with('success', 'Project deleted successfully!');
    }
}

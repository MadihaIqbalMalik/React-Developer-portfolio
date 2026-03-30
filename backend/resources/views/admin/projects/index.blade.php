@extends('layouts.admin')

@section('title', 'Manage Projects')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h1>Manage Projects</h1>
    <a href="{{ route('admin.projects.create') }}" class="btn btn-primary">
        <i class="bi bi-plus-circle"></i> Add New Project
    </a>
</div>

@if(session('success'))
    <div class="alert alert-success">
        {{ session('success') }}
    </div>
@endif

<div class="card">
    <div class="card-body">
        @if($projects->count() > 0)
            <div class="table-responsive">
                <table class="table table-hover table-admin">
                    <thead>
                        <tr>
                            <th width="50">#</th>
                            <th width="80">Image</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Featured</th>
                            <th width="150">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($projects as $project)
                            <tr>
                                <td>{{ $loop->iteration }}</td>
                                <td>
                                    @if($project->image)
                                        <img src="{{ $project->image }}" alt="img" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
                                    @else
                                        <div style="width: 40px; height: 40px; background: #eee; border-radius: 4px;"></div>
                                    @endif
                                </td>
                                <td>
                                    <div class="fw-bold">{{ $project->title }}</div>
                                    <small class="text-muted text-truncate d-block" style="max-width: 200px;">{{ $project->description }}</small>
                                </td>
                                <td><span class="badge bg-secondary">{{ $project->category }}</span></td>
                                <td>
                                    @if($project->is_featured)
                                        <span class="badge bg-warning text-dark">Featured</span>
                                    @endif
                                </td>
                                <td>
                                    <div class="btn-group">
                                        <a href="{{ route('admin.projects.edit', $project->id) }}" class="btn btn-sm btn-outline-primary">
                                            <i class="bi bi-pencil"></i>
                                        </a>
                                        <form action="{{ route('admin.projects.destroy', $project->id) }}" method="POST" class="d-inline">
                                            @csrf
                                            @method('DELETE')
                                            <button type="submit" class="btn btn-sm btn-outline-danger btn-delete">
                                                <i class="bi bi-trash"></i>
                                            </button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @else
            <div class="text-center py-5">
                <i class="bi bi-folder text-muted" style="font-size: 3rem;"></i>
                <p class="mt-3 text-muted">No projects found. Create your first project!</p>
                <a href="{{ route('admin.projects.create') }}" class="btn btn-outline-primary mt-2">Create Project</a>
            </div>
        @endif
    </div>
</div>
@endsection

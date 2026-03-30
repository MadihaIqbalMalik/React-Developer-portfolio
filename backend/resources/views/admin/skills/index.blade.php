@extends('layouts.admin')

@section('title', 'Manage Skills')

@section('content')
<div class="admin-header">
    <div>
        <h1>Skills Management</h1>
        <p>Add, edit, or remove skills from your portfolio</p>
    </div>
    <a href="{{ route('admin.skills.create') }}" class="btn btn-admin btn-admin-primary">
        <i class="bi bi-plus-circle"></i> Add New Skill
    </a>
</div>

@if(session('success'))
    <div class="alert alert-success alert-dismissible fade show" role="alert">
        {{ session('success') }}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
@endif

<div class="card">
    <div class="card-body">
        <div class="table-responsive">
            <table class="table table-admin table-hover">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Level</th>
                        <th>Category</th>
                        <th>Color</th>
                        <th>Order</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($skills as $skill)
                        <tr>
                            <td>{{ $skill->id }}</td>
                            <td>
                                <div class="d-flex align-items-center gap-2">
                                    @if($skill->icon)
                                        <i class="{{ $skill->icon }}"></i>
                                    @endif
                                    <strong>{{ $skill->name }}</strong>
                                </div>
                            </td>
                            <td>
                                <div class="skill-bar">
                                    <div class="skill-level" style="width: {{ $skill->level }}%; background: {{ $skill->color }};"></div>
                                </div>
                                <small>{{ $skill->level }}%</small>
                            </td>
                            <td>{{ $skill->category }}</td>
                            <td>
                                <div class="d-flex align-items-center gap-2">
                                    <div style="width: 20px; height: 20px; background: {{ $skill->color }}; border-radius: 3px;"></div>
                                    {{ $skill->color }}
                                </div>
                            </td>
                            <td>{{ $skill->order }}</td>
                            <td>
                                @if($skill->is_active)
                                    <span class="badge-status badge-success">Active</span>
                                @else
                                    <span class="badge-status badge-warning">Inactive</span>
                                @endif
                            </td>
                            <td>
                                <div class="btn-group btn-group-sm">
                                    <a href="{{ route('admin.skills.edit', $skill->id) }}" class="btn btn-outline-primary">
                                        <i class="bi bi-pencil"></i>
                                    </a>
                                    <form method="POST" action="{{ route('admin.skills.destroy', $skill->id) }}" class="d-inline">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="btn btn-outline-danger btn-delete">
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
    </div>
</div>
@endsection
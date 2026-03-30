@extends('layouts.admin')

@section('title', 'Edit Skill')

@section('content')
<div class="admin-header">
    <div>
        <h1>Edit Skill</h1>
        <p>Update skill details</p>
    </div>
    <a href="{{ route('admin.skills.index') }}" class="btn btn-outline-secondary">
        <i class="bi bi-arrow-left"></i> Back to Skills
    </a>
</div>

<div class="card">
    <div class="card-body">
        <form action="{{ route('admin.skills.update', $skill->id) }}" method="POST">
            @csrf
            @method('PUT')
            
            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label">Skill Name *</label>
                    <input type="text" name="name" class="form-control" value="{{ $skill->name }}" required>
                </div>
                
                <div class="col-md-6">
                    <label class="form-label">Proficiency Level (0-100) *</label>
                    <input type="number" name="level" class="form-control" value="{{ $skill->level }}" min="0" max="100" required>
                </div>
                
                <div class="col-md-6">
                    <label class="form-label">Category *</label>
                    <select name="category" class="form-select" required>
                        <option value="">Select Category</option>
                        <option value="Frontend Development" {{ $skill->category == 'Frontend Development' ? 'selected' : '' }}>Frontend Development</option>
                        <option value="Backend Development" {{ $skill->category == 'Backend Development' ? 'selected' : '' }}>Backend Development</option>
                        <option value="Game Development" {{ $skill->category == 'Game Development' ? 'selected' : '' }}>Game Development</option>
                        <option value="DevOps & Tools" {{ $skill->category == 'DevOps & Tools' ? 'selected' : '' }}>DevOps & Tools</option>
                        <option value="Mobile Development" {{ $skill->category == 'Mobile Development' ? 'selected' : '' }}>Mobile Development</option>
                    </select>
                </div>
                
                <div class="col-md-6">
                    <label class="form-label">Color (Hex Code)</label>
                    <div class="input-group">
                        <input type="color" class="form-control form-control-color" id="colorPicker" value="{{ $skill->color ?? '#61DAFB' }}" title="Choose your color">
                        <input type="text" name="color" id="colorInput" class="form-control" value="{{ $skill->color ?? '#61DAFB' }}">
                    </div>
                </div>
                
                <div class="col-md-6">
                    <label class="form-label">Icon Class (React Icons / FontAwesome)</label>
                    <input type="text" name="icon" class="form-control" value="{{ $skill->icon }}" placeholder="e.g. FaReact">
                </div>
                
                <div class="col-md-6">
                    <label class="form-label">Display Order</label>
                    <input type="number" name="order" class="form-control" value="{{ $skill->order }}" min="0">
                </div>
                
                <div class="col-12">
                    <div class="form-check form-switch">
                        <input class="form-check-input" type="checkbox" name="is_active" id="isActive" {{ $skill->is_active ? 'checked' : '' }}>
                        <label class="form-check-label" for="isActive">Active (Display on Portfolio)</label>
                    </div>
                </div>
                
                <div class="col-12 mt-4">
                    <button type="submit" class="btn btn-primary">Update Skill</button>
                </div>
            </div>
        </form>
    </div>
</div>

<script>
    // Sync color picker with text input
    document.getElementById('colorPicker').addEventListener('input', function(e) {
        document.getElementById('colorInput').value = e.target.value;
    });
    
    document.getElementById('colorInput').addEventListener('input', function(e) {
        document.getElementById('colorPicker').value = e.target.value;
    });
</script>
@endsection

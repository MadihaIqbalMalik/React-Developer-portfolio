@extends('layouts.admin')

@section('title', 'Add New Skill')

@section('content')
<div class="admin-header">
    <div>
        <h1>Add New Skill</h1>
        <p>Fill the form below to add a new skill</p>
    </div>
    <a href="{{ route('admin.skills.index') }}" class="btn btn-outline-secondary">
        <i class="bi bi-arrow-left"></i> Back to Skills
    </a>
</div>

<div class="card">
    <div class="card-body">
        <form method="POST" action="{{ route('admin.skills.store') }}">
            @csrf
            
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label for="name" class="form-label">Skill Name *</label>
                    <input type="text" class="form-control" id="name" name="name" required>
                </div>
                
                <div class="col-md-6 mb-3">
                    <label for="level" class="form-label">Level ({{ old('level', 50) }}%)</label>
                    <input type="range" class="form-range" id="level" name="level" min="0" max="100" value="50" oninput="document.getElementById('levelValue').textContent = this.value + '%'">
                    <div class="text-muted" id="levelValue">50%</div>
                </div>
            </div>
            
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label for="category" class="form-label">Category *</label>
                    <select class="form-select" id="category" name="category" required>
                        <option value="">Select Category</option>
                        <option value="Frontend Development">Frontend Development</option>
                        <option value="Backend Development">Backend Development</option>
                        <option value="Game Development">Game Development</option>
                        <option value="DevOps & Tools">DevOps & Tools</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                
                <div class="col-md-6 mb-3">
                    <label for="color" class="form-label">Color</label>
                    <div class="input-group">
                        <input type="color" class="form-control form-control-color" id="color" name="color" value="#007bff">
                        <input type="text" class="form-control" value="#007bff" readonly>
                    </div>
                </div>
            </div>
            
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label for="icon" class="form-label">Icon (FontAwesome class)</label>
                    <input type="text" class="form-control" id="icon" name="icon" placeholder="bi bi-code-slash">
                </div>
                
                <div class="col-md-6 mb-3">
                    <label for="order" class="form-label">Order</label>
                    <input type="number" class="form-control" id="order" name="order" value="0">
                </div>
            </div>
            
            <div class="mb-3">
                <div class="form-check">
                    <input class="form-check-input" type="checkbox" id="is_active" name="is_active" checked>
                    <label class="form-check-label" for="is_active">
                        Active (Show on portfolio)
                    </label>
                </div>
            </div>
            
            <button type="submit" class="btn btn-admin btn-admin-primary">
                <i class="bi bi-save"></i> Save Skill
            </button>
        </form>
    </div>
</div>
@endsection
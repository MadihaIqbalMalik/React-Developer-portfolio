@extends('layouts.admin')

@section('title', 'Edit Project')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h1>Edit Project</h1>
    <a href="{{ route('admin.projects.index') }}" class="btn btn-secondary">
        <i class="bi bi-arrow-left"></i> Back to List
    </a>
</div>

<div class="card">
    <div class="card-body">
        <form action="{{ route('admin.projects.update', $project->id) }}" method="POST">
            @csrf
            @method('PUT')
            
            <div class="row">
                <div class="col-md-8">
                    <div class="mb-3">
                        <label for="title" class="form-label">Project Title *</label>
                        <input type="text" class="form-control @error('title') is-invalid @enderror" id="title" name="title" value="{{ old('title', $project->title) }}" required>
                        @error('title')
                            <div class="invalid-feedback">{{ $message }}</div>
                        @enderror
                    </div>

                    <div class="mb-3">
                        <label for="description" class="form-label">Description *</label>
                        <textarea class="form-control @error('description') is-invalid @enderror" id="description" name="description" rows="5" required>{{ old('description', $project->description) }}</textarea>
                        @error('description')
                            <div class="invalid-feedback">{{ $message }}</div>
                        @enderror
                    </div>

                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="category" class="form-label">Category *</label>
                            <input type="text" class="form-control @error('category') is-invalid @enderror" id="category" name="category" value="{{ old('category', $project->category) }}" placeholder="e.g. Web Development" required>
                            @error('category')
                                <div class="invalid-feedback">{{ $message }}</div>
                            @enderror
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="order" class="form-label">Display Order</label>
                            <input type="number" class="form-control @error('order') is-invalid @enderror" id="order" name="order" value="{{ old('order', $project->order) }}">
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="mb-3">
                        <label for="image" class="form-label">Image URL</label>
                        <input type="url" class="form-control @error('image') is-invalid @enderror" id="image" name="image" value="{{ old('image', $project->image) }}" placeholder="https://example.com/image.jpg">
                        <div class="form-text">Direct link to image (Unsplash, etc.)</div>
                        @error('image')
                            <div class="invalid-feedback">{{ $message }}</div>
                        @enderror
                    </div>

                    <div class="mb-3">
                        <label for="live_link" class="form-label">Live Demo Link</label>
                        <input type="url" class="form-control @error('live_link') is-invalid @enderror" id="live_link" name="live_link" value="{{ old('live_link', $project->live_link) }}">
                    </div>

                    <div class="mb-3">
                        <label for="github_link" class="form-label">GitHub Repository</label>
                        <input type="url" class="form-control @error('github_link') is-invalid @enderror" id="github_link" name="github_link" value="{{ old('github_link', $project->github_link) }}">
                    </div>
                    
                    <div class="mb-3">
                        <label for="tags" class="form-label">Tags</label>
                        <input type="text" class="form-control @error('tags') is-invalid @enderror" id="tags" name="tags" value="{{ old('tags', $project->tags) }}" placeholder="React, Node.js, MongoDB">
                        <div class="form-text">Comma separated values</div>
                    </div>

                    <div class="mb-3 form-check form-switch">
                        <input class="form-check-input" type="checkbox" id="is_featured" name="is_featured" value="1" {{ old('is_featured', $project->is_featured) ? 'checked' : '' }}>
                        <label class="form-check-label" for="is_featured">Featured Project</label>
                    </div>

                    <div class="mb-3 form-check form-switch">
                        <input class="form-check-input" type="checkbox" id="is_confidential" name="is_confidential" value="1" {{ old('is_confidential', $project->is_confidential) ? 'checked' : '' }}>
                        <label class="form-check-label" for="is_confidential">Confidential Project</label>
                        <div class="form-text small">If checked, links will be hidden.</div>
                    </div>

                    <button type="submit" class="btn btn-primary w-100">Update Project</button>
                </div>
            </div>
        </form>
    </div>
</div>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        const confidentialCheckbox = document.getElementById('is_confidential');
        const liveLinkInput = document.getElementById('live_link').closest('.mb-3');
        const githubLinkInput = document.getElementById('github_link').closest('.mb-3');

        function toggleLinks() {
            if (confidentialCheckbox.checked) {
                liveLinkInput.style.display = 'none';
                githubLinkInput.style.display = 'none';
            } else {
                liveLinkInput.style.display = 'block';
                githubLinkInput.style.display = 'block';
            }
        }

        // Initial check
        toggleLinks();

        // Listen for changes
        confidentialCheckbox.addEventListener('change', toggleLinks);
    });
</script>
@endsection

@extends('layouts.admin')

@section('title', 'View Message')

@section('content')
<div class="admin-header">
    <div>
        <h1>View Message</h1>
        <p>From: {{ $contact->name }}</p>
    </div>
    <div class="d-flex gap-2">
        <a href="{{ route('admin.contacts.index') }}" class="btn btn-outline-secondary">
            <i class="bi bi-arrow-left"></i> Back to Messages
        </a>
        <a href="mailto:{{ $contact->email }}" class="btn btn-primary">
            <i class="bi bi-reply"></i> Reply
        </a>
    </div>
</div>

<div class="row">
    <div class="col-md-8 mx-auto">
        <div class="card">
            <div class="card-header bg-light d-flex justify-content-between align-items-center">
                <h5 class="mb-0">Message Details</h5>
                <span class="text-muted">{{ \Carbon\Carbon::parse($contact->created_at)->format('M d, Y h:i A') }}</span>
            </div>
            <div class="card-body">
                <div class="mb-4">
                    <label class="text-muted small text-uppercase fw-bold">Sender</label>
                    <div class="fs-5">{{ $contact->name }}</div>
                    <div class="text-primary">{{ $contact->email }}</div>
                </div>
                
                <div class="mb-4">
                    <label class="text-muted small text-uppercase fw-bold">Subject</label>
                    <div class="fs-5">{{ $contact->subject ?: 'No Subject' }}</div>
                </div>
                
                <div class="mb-4">
                    <label class="text-muted small text-uppercase fw-bold">Message</label>
                    <div class="p-4 bg-light rounded mt-2" style="white-space: pre-wrap;">{{ $contact->message }}</div>
                </div>
                
                @if($contact->metadata)
                    <div class="mb-0">
                        <label class="text-muted small text-uppercase fw-bold">Metadata</label>
                        <pre class="bg-dark text-light p-3 rounded mt-2 mb-0" style="font-size: 0.8rem;"><code>{{ json_encode(json_decode($contact->metadata), JSON_PRETTY_PRINT) }}</code></pre>
                    </div>
                @endif
            </div>
            <div class="card-footer text-end">
                <form method="POST" action="{{ route('admin.contacts.destroy', $contact->id) }}" class="d-inline">
                    @csrf
                    @method('DELETE')
                    <button type="submit" class="btn btn-danger btn-delete">
                        <i class="bi bi-trash"></i> Delete Message
                    </button>
                </form>
            </div>
        </div>
    </div>
</div>
@endsection

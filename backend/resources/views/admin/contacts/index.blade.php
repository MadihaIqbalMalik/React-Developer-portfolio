@extends('layouts.admin')

@section('title', 'Messages')

@section('content')
<div class="admin-header">
    <div>
        <h1>Messages</h1>
        <p>View and manage messages from your portfolio</p>
    </div>
    
    @if($contacts->where('is_read', 0)->count() > 0)
        <form method="POST" action="{{ route('admin.contacts.mark-all-read') }}">
            @csrf
            <button type="submit" class="btn btn-outline-success">
                <i class="bi bi-check-all"></i> Mark All as Read
            </button>
        </form>
    @endif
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
                        <th>Status</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Subject</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    @forelse($contacts as $contact)
                        <tr class="{{ !$contact->is_read ? 'table-warning' : '' }}">
                            <td>{{ $contact->id }}</td>
                            <td>
                                @if($contact->is_read)
                                    <span class="badge-status badge-success">Read</span>
                                @else
                                    <span class="badge-status badge-warning">Unread</span>
                                @endif
                            </td>
                            <td>{{ $contact->name }}</td>
                            <td>{{ $contact->email }}</td>
                            <td>{{ $contact->subject ?: 'No Subject' }}</td>
                            <td>{{ \Carbon\Carbon::parse($contact->created_at)->format('M d, Y h:i A') }}</td>
                            <td>
                                <div class="btn-group btn-group-sm">
                                    <a href="{{ route('admin.contacts.show', $contact->id) }}" class="btn btn-outline-primary">
                                        <i class="bi bi-eye"></i>
                                    </a>
                                    <form method="POST" action="{{ route('admin.contacts.destroy', $contact->id) }}" class="d-inline">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="btn btn-outline-danger btn-delete">
                                            <i class="bi bi-trash"></i>
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="7" class="text-center py-4 text-muted">No messages found.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
        
        <div class="mt-4">
            {{ $contacts->links() }}
        </div>
    </div>
</div>
@endsection

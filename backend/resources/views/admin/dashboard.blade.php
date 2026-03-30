@extends('layouts.admin')

@section('title', 'Dashboard')

@section('content')
<div class="admin-header">
    <h1>Dashboard</h1>
    <div class="text-muted">Welcome back, {{ auth()->user()->name }}</div>
</div>

<!-- Stats Cards -->
<div class="row">
    <div class="col-md-3">
        <div class="stat-card">
            <div class="stat-icon" style="background: #0d6efd;">
                <i class="bi bi-tools"></i>
            </div>
            <div class="stat-number">{{ $stats['total_skills'] }}</div>
            <p>Total Skills</p>
        </div>
    </div>
    
    <div class="col-md-3">
        <div class="stat-card">
            <div class="stat-icon" style="background: #198754;">
                <i class="bi bi-check-circle"></i>
            </div>
            <div class="stat-number">{{ $stats['active_skills'] }}</div>
            <p>Active Skills</p>
        </div>
    </div>
    
    <div class="col-md-3">
        <div class="stat-card">
            <div class="stat-icon" style="background: #6c757d;">
                <i class="bi bi-envelope"></i>
            </div>
            <div class="stat-number">{{ $stats['total_contacts'] }}</div>
            <p>Total Messages</p>
        </div>
    </div>
    
    <div class="col-md-3">
        <div class="stat-card">
            <div class="stat-icon" style="background: #ffc107;">
                <i class="bi bi-envelope-exclamation"></i>
            </div>
            <div class="stat-number">{{ $stats['unread_contacts'] }}</div>
            <p>Unread Messages</p>
        </div>
    </div>
</div>

<!-- Recent Messages -->
<div class="row mt-4">
    <div class="col-md-8">
        <div class="card">
            <div class="card-header">
                <h5 class="mb-0">Recent Messages</h5>
            </div>
            <div class="card-body">
                @if($recent_contacts->count() > 0)
                    <div class="table-responsive">
                        <table class="table table-hover">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Subject</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach($recent_contacts as $contact)
                                    <tr class="{{ !$contact->is_read ? 'table-warning' : '' }}">
                                        <td>{{ $contact->name }}</td>
                                        <td>{{ $contact->email }}</td>
                                        <td>{{ $contact->subject ?: 'No Subject' }}</td>
                                        <td>{{ \Carbon\Carbon::parse($contact->created_at)->format('M d, Y') }}</td>
                                        <td>
                                            @if($contact->is_read)
                                                <span class="badge-status badge-success">Read</span>
                                            @else
                                                <span class="badge-status badge-warning">Unread</span>
                                            @endif
                                        </td>
                                        <td>
                                            <a href="{{ route('admin.contacts.show', $contact->id) }}" class="btn btn-sm btn-outline-primary">
                                                <i class="bi bi-eye"></i>
                                            </a>
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                @else
                    <p class="text-muted text-center">No messages yet.</p>
                @endif
            </div>
        </div>
    </div>
    
    <div class="col-md-4">
        <div class="card">
            <div class="card-header">
                <h5 class="mb-0">Quick Actions</h5>
            </div>
            <div class="card-body">
                <div class="d-grid gap-2">
                    <a href="{{ route('admin.skills.create') }}" class="btn btn-admin btn-admin-primary">
                        <i class="bi bi-plus-circle"></i> Add New Skill
                    </a>
                    
                    <a href="{{ route('admin.skills.index') }}" class="btn btn-outline-primary">
                        <i class="bi bi-tools"></i> Manage Skills
                    </a>
                    
                    <a href="{{ route('admin.projects.index') }}" class="btn btn-outline-primary">
                        <i class="bi bi-briefcase"></i> View All Projects
                    </a>
                    
                    <a href="{{ route('admin.contacts.index') }}" class="btn btn-outline-primary">
                        <i class="bi bi-envelope"></i> View All Messages
                    </a>
                    
                    @if($stats['unread_contacts'] > 0)
                        <form method="POST" action="{{ route('admin.contacts.mark-all-read') }}" class="d-grid">
                            @csrf
                            <button type="submit" class="btn btn-outline-success">
                                <i class="bi bi-check-all"></i> Mark All as Read
                            </button>
                        </form>
                    @endif
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
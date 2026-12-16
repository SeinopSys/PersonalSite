@extends('layouts.container')

@section('panel-body')
    @php $user = Auth::user(); @endphp

    <h2>{{ __('global.dashboard') }}</h2>

    @if(!$user->hasTwoFactorEnabled())
        <div class="alert alert-warning">
            <x-fa icon="exclamation-triangle" first></x-fa>
            Two-factor authentication is not enabled on your account.
            <a href="/account" class="alert-link">Enable it on the Account page</a> to improve your security.
        </div>
    @endif

    <h3>{{ __('dashboard.greeting', ['name' => $user->name]) }}</h3>
    <ul>
        <li><strong>{{ __('global.role') }}:</strong> {{ \App\Util\Permission::LocalizedRoleName($user->role) }}</li>
        <li><strong>UUID:</strong> {{ $user->id }}</li>
        <li><strong>Stored language:</strong> {{ strtoupper($user->lang) }}</li>
        <li><a href="/docs/api">API documentation</a> (<a href="/docs/api.json">JSON</a>)</li>
    </ul>
@endsection

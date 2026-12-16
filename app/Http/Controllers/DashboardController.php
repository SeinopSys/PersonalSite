<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class DashboardController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
    }

    public function index(Request $request)
    {
        return view('dashboard', ['title' => __('global.dashboard')]);
    }

    public function account(Request $request)
    {
        $user = Auth::user();
        return view('account', [
            'title'          => __('global.account'),
            'twoFactorSetup' => $user->hasTwoFactorEnabled()
                ? null
                : TwoFactorAuthController::pendingSetup($request, $user),
        ]);
    }

    public function saveProfile(Request $request)
    {
        $user = Auth::user();
        $validated = $request->validate([
            'name'  => 'required|string|max:255',
            'email' => ['required', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
        ]);

        $user->name  = $validated['name'];
        $user->email = strtolower($validated['email']);
        $user->save();

        return redirect('/account')->with('success', __('dashboard.profile-saved'));
    }
}

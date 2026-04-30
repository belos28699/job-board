<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\ApplicationController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CompanyController;
use App\Http\Controllers\Api\JobController;
use Illuminate\Support\Facades\Route;

// ==================== PUBLIC ====================
Route::get('/jobs',      [JobController::class, 'index']);
Route::get('/jobs/{job}',[JobController::class, 'show']);
Route::get('/companies',           [CompanyController::class, 'index']);
Route::get('/companies/{company}', [CompanyController::class, 'showPublic']);

// ==================== AUTH ====================
Route::prefix('auth')->group(function () {
    Route::post('/register',        [AuthController::class, 'register']);
    Route::post('/login',           [AuthController::class, 'login']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password',  [AuthController::class, 'resetPassword']);
    Route::post('/refresh',         [AuthController::class, 'refresh']);
});



// ==================== PROTECTED ====================
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me',      [AuthController::class, 'me']);


    Route::middleware('role:candidate')->group(function () {
        Route::post('/jobs/{job}/apply',              [ApplicationController::class, 'apply']);
        Route::get('/candidate/applications',         [ApplicationController::class, 'myApplications']);
        Route::delete('/applications/{application}',  [ApplicationController::class, 'cancel']);
    });
    // Employer
    Route::middleware('role:employer')->group(function () {
        Route::get('/company/profile',    [CompanyController::class, 'show']);
        Route::post('/company/profile',   [CompanyController::class, 'store']);
        Route::put('/company/profile',    [CompanyController::class, 'update']);
        Route::delete('/company/profile', [CompanyController::class, 'destroy']);

        Route::get('/employer/jobs',        [JobController::class, 'myJobs']);
        Route::post('/jobs',                [JobController::class, 'store']);
        Route::put('/jobs/{job}',           [JobController::class, 'update']);
        Route::delete('/jobs/{job}',        [JobController::class, 'destroy']);

        Route::get('/employer/jobs/{job}/applications',          [ApplicationController::class, 'jobApplications']);
        Route::patch('/applications/{application}/status',       [ApplicationController::class, 'updateStatus']);

    });

    // Admin
    Route::middleware('role:admin')->group(function () {
        Route::get('/admin/dashboard', [AdminController::class, 'dashboard']);

        // Users
        Route::get('/admin/users',                  [AdminController::class, 'indexUsers']);
        Route::get('/admin/users/{user}',           [AdminController::class, 'showUser']);
        Route::post('/admin/users',                 [AdminController::class, 'storeUser']);
        Route::put('/admin/users/{user}',           [AdminController::class, 'updateUser']);
        Route::delete('/admin/users/{user}',        [AdminController::class, 'destroyUser']);
        Route::patch('/admin/users/{user}/ban',     [AdminController::class, 'toggleBan']);

        Route::get('/admin/jobs',                        [JobController::class, 'adminIndex']);
        Route::patch('/admin/jobs/{job}/toggle-status',  [JobController::class, 'toggleStatus']);
        Route::delete('/admin/jobs/{job}',               [AdminController::class, 'destroyJob']);

        Route::get('/admin/applications',               [ApplicationController::class, 'adminIndex']);
    });
});

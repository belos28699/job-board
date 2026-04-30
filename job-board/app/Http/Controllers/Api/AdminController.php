<?php
namespace App\Http\Controllers\Api;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreUserRequest;
use App\Http\Requests\Admin\UpdateUserRequest;
use App\Http\Resources\ApplicationResource;
use App\Http\Resources\JobResource;
use App\Http\Resources\UserResource;
use App\Http\Responses\ApiResponse;
use App\Models\Application;
use App\Models\Company;
use App\Models\Job;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    // ==================== DASHBOARD ====================

    // GET /api/admin/dashboard
    public function dashboard(): JsonResponse
    {
        return ApiResponse::success([
            'total_users'        => User::count(),
            'total_employers'    => User::where('role', 'employer')->count(),
            'total_candidates'   => User::where('role', 'candidate')->count(),
            'total_jobs'         => Job::count(),
            'open_jobs'          => Job::where('status', 'open')->count(),
            'closed_jobs'        => Job::where('status', 'closed')->count(),
            'total_applications' => Application::count(),
            'total_companies'    => Company::count(),
            'pending_applications' => Application::where('status', 'pending')->count(),
            'recent_jobs'        => JobResource::collection(
                Job::with('company')->latest()->take(5)->get()
            ),
            'recent_applications' => ApplicationResource::collection(
                Application::with(['job', 'user'])->latest()->take(5)->get()
            ),
            'recent_users' => UserResource::collection(
                User::latest()->take(5)->get()
            ),
        ], 'Thống kê tổng quan');
    }

    // ==================== USER MANAGEMENT ====================

    // GET /api/admin/users
    public function indexUsers(Request $request): JsonResponse
    {
        $users = User::query()
            ->when($request->search, function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                    ->orWhere('email', 'like', "%{$request->search}%");
            })
            ->when($request->role, fn($q) => $q->where('role', UserRole::tryFrom($request->role)?->value))
            ->when($request->banned, fn($q) => $q->whereNotNull('banned_at'))
            ->latest()
            ->paginate($request->per_page ?? 15);

        return ApiResponse::paginated($users, 'Danh sách người dùng');
    }

    // GET /api/admin/users/{user}
    public function showUser(User $user): JsonResponse
    {
        $user->load('company');

        return ApiResponse::success(
            new UserResource($user),
            'Thông tin người dùng'
        );
    }

    // POST /api/admin/users — tạo user với role bất kỳ
    public function storeUser(StoreUserRequest $request): JsonResponse
    {
        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => $request->role,
        ]);

        return ApiResponse::created(
            new UserResource($user),
            'Tạo người dùng thành công'
        );
    }

    // PUT /api/admin/users/{user} — sửa user
    public function updateUser(UpdateUserRequest $request, User $user): JsonResponse
    {
        $data = $request->validated();

        if (isset($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        }

        $user->update($data);

        return ApiResponse::success(
            new UserResource($user->fresh()),
            'Cập nhật người dùng thành công'
        );
    }

    // DELETE /api/admin/users/{user} — xóa user
    public function destroyUser(User $user): JsonResponse
    {
        // Không cho xóa chính mình
        if ($user->id === auth()->id()) {
            return ApiResponse::error('Không thể xóa tài khoản của chính mình', 422);
        }

        $user->delete();

        return ApiResponse::success(null, 'Xóa người dùng thành công');
    }

    // PATCH /api/admin/users/{user}/ban — khóa/mở khóa user
    public function toggleBan(User $user): JsonResponse
    {
        // Không cho ban chính mình
        if ($user->id === auth()->id()) {
            return ApiResponse::error('Không thể khóa tài khoản của chính mình', 422);
        }

        // Không cho ban admin khác
        if ($user->isAdmin()) {
            return ApiResponse::error('Không thể khóa tài khoản admin', 422);
        }

        $user->update([
            'banned_at' => $user->isBanned() ? null : now(),
        ]);

        // Thu hồi toàn bộ token nếu bị ban
        if ($user->isBanned()) {
            $user->tokens()->delete();
        }

        return ApiResponse::success(
            new UserResource($user->fresh()),
            $user->isBanned() ? 'Đã khóa tài khoản' : 'Đã mở khóa tài khoản'
        );
    }

    // ==================== JOB MANAGEMENT ====================

    // GET /api/admin/jobs — đã có trong JobController
    // PATCH /api/admin/jobs/{job}/toggle-status — đã có trong JobController

    // DELETE /api/admin/jobs/{job} — admin xóa bất kỳ job
    public function destroyJob(Job $job): JsonResponse
    {
        $job->delete();

        return ApiResponse::success(null, 'Xóa tin tuyển dụng thành công');
    }
}

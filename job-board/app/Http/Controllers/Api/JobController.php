<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Job\StoreJobRequest;
use App\Http\Requests\Job\UpdateJobRequest;
use App\Http\Resources\JobResource;
use App\Http\Responses\ApiResponse;
use App\Models\Job;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class JobController extends Controller
{
    // ==================== PUBLIC ====================

    // GET /api/jobs — danh sách + filter + search
    public function index(Request $request): JsonResponse
    {
        $jobs = Job::query()
            ->with('company')
            ->withCount('applications')
            ->when($request->search, function ($q) use ($request) {
                $q->where(function ($q) use ($request) {
                    $q->where('title', 'like', "%{$request->search}%")
                        ->orWhere('description', 'like', "%{$request->search}%");
                });
            })
            ->when($request->type, fn($q) => $q->where('type', $request->type))
            ->when($request->category, fn($q) => $q->where('category', $request->category))
            ->when($request->location, fn($q) => $q->where('location', 'like', "%{$request->location}%"))
            ->when($request->salary_min, fn($q) => $q->where('salary_min', '>=', $request->salary_min))
            ->when($request->salary_max, fn($q) => $q->where('salary_max', '<=', $request->salary_max))
            ->where('status', 'open')
            ->latest()
            ->paginate($request->per_page ?? 10);

        return ApiResponse::paginated($jobs, 'Danh sách việc làm');
    }

    // GET /api/jobs/{job} — chi tiết job
    public function show(Job $job): JsonResponse
    {
        $job->load('company');

        return ApiResponse::success(
            new JobResource($job),
            'Chi tiết việc làm'
        );
    }

    // ==================== EMPLOYER ====================

    // GET /api/employer/jobs — danh sách job của employer
    public function myJobs(Request $request): JsonResponse
    {
        $user = auth()->user();

        if (!$user->company) {
            return ApiResponse::error('Bạn chưa tạo hồ sơ công ty', 422);
        }

        $jobs = Job::query()
            ->where('company_id', $user->company->id)
            ->withCount('applications')
            ->when($request->status, fn($q) => $q->where('status', $request->status))
            ->latest()
            ->paginate($request->per_page ?? 10);

        return ApiResponse::paginated($jobs, 'Danh sách việc làm của bạn');
    }

    // POST /api/jobs — đăng tin
    public function store(StoreJobRequest $request): JsonResponse
    {
        $user = auth()->user();

        if (!$user->company) {
            return ApiResponse::error('Bạn chưa tạo hồ sơ công ty, vui lòng tạo trước khi đăng tin', 422);
        }

        $job = Job::create([
            ...$request->validated(),
            'company_id' => $user->company->id,
        ]);

        return ApiResponse::created(
            new JobResource($job->load('company')),
            'Đăng tin tuyển dụng thành công'
        );
    }

    // PUT /api/jobs/{job} — sửa tin
    public function update(UpdateJobRequest $request, Job $job): JsonResponse
    {
        $this->authorize('update', $job);

        $job->update($request->validated());

        return ApiResponse::success(
            new JobResource($job->load('company')),
            'Cập nhật tin tuyển dụng thành công'
        );
    }

    // DELETE /api/jobs/{job} — xóa tin
    public function destroy(Job $job): JsonResponse
    {
        $this->authorize('delete', $job);

        $job->delete();

        return ApiResponse::success(null, 'Xóa tin tuyển dụng thành công');
    }

    // ==================== ADMIN ====================

    // GET /api/admin/jobs — tất cả job kể cả closed
    public function adminIndex(Request $request): JsonResponse
    {
        $jobs = Job::query()
            ->with('company')
            ->withCount('applications')
            ->when($request->status, fn($q) => $q->where('status', $request->status))
            ->when($request->search, fn($q) => $q->where('title', 'like', "%{$request->search}%"))
            ->latest()
            ->paginate($request->per_page ?? 15);

        return ApiResponse::paginated($jobs, 'Danh sách tất cả việc làm');
    }

    // PATCH /api/admin/jobs/{job}/toggle-status — admin bật/tắt job
    public function toggleStatus(Job $job): JsonResponse
    {
        $job->update([
            'status' => $job->status->value === 'open' ? 'closed' : 'open'
        ]);

        return ApiResponse::success(
            new JobResource($job->load('company')),
            'Cập nhật trạng thái thành công'
        );
    }
}

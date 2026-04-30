<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Application\ApplyJobRequest;
use App\Http\Requests\Application\UpdateApplicationStatusRequest;
use App\Http\Resources\ApplicationResource;
use App\Http\Responses\ApiResponse;
use App\Models\Application;
use App\Models\Job;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    // ==================== CANDIDATE ====================

    // POST /api/jobs/{job}/apply
    public function apply(ApplyJobRequest $request, Job $job): JsonResponse
    {
        $user = auth()->user();

        // Kiểm tra job còn mở không
        if ($job->status->value !== 'open') {
            return ApiResponse::error('Tin tuyển dụng này đã đóng', 422);
        }

        // Kiểm tra deadline
        if ($job->deadline && $job->deadline->isPast()) {
            return ApiResponse::error('Tin tuyển dụng này đã hết hạn nộp hồ sơ', 422);
        }

        // Kiểm tra đã apply chưa
        $existed = Application::where('job_id', $job->id)
            ->where('user_id', $user->id)
            ->exists();

        if ($existed) {
            return ApiResponse::error('Bạn đã nộp hồ sơ cho vị trí này rồi', 422);
        }

        $data = ['cover_letter' => $request->cover_letter];

        // Upload CV nếu có
        if ($request->hasFile('cv')) {
            $data['cv_path'] = $request->file('cv')->store('cvs', 'public');
        }

        $application = Application::create([
            ...$data,
            'job_id'  => $job->id,
            'user_id' => $user->id,
        ]);

        return ApiResponse::created(
            new ApplicationResource($application->load('job')),
            'Nộp hồ sơ thành công'
        );
    }

    // GET /api/candidate/applications — lịch sử apply
    public function myApplications(Request $request): JsonResponse
    {
        $applications = Application::query()
            ->where('user_id', auth()->id())
            ->with('job.company')
            ->when($request->status, fn($q) => $q->where('status', $request->status))
            ->latest()
            ->paginate($request->per_page ?? 10);

        return ApiResponse::paginated($applications, 'Lịch sử ứng tuyển');
    }

    // DELETE /api/applications/{application} — candidate hủy application
    public function cancel(Application $application): JsonResponse
    {
        $this->authorize('delete', $application);

        // Xóa CV nếu có
        if ($application->cv_path) {
            \Storage::disk('public')->delete($application->cv_path);
        }

        $application->delete();

        return ApiResponse::success(null, 'Hủy ứng tuyển thành công');
    }

    // ==================== EMPLOYER ====================

    // GET /api/employer/jobs/{job}/applications — xem ai apply job của mình
    public function jobApplications(Request $request, Job $job): JsonResponse
    {
        $user = auth()->user();

        // Kiểm tra job có thuộc công ty mình không
        if ($user->company?->id !== $job->company_id) {
            return ApiResponse::forbidden('Bạn không có quyền xem danh sách này');
        }

        $applications = Application::query()
            ->where('job_id', $job->id)
            ->with('user')
            ->when($request->status, fn($q) => $q->where('status', $request->status))
            ->latest()
            ->paginate($request->per_page ?? 10);

        return ApiResponse::paginated($applications, 'Danh sách ứng viên');
    }

    // PATCH /api/applications/{application}/status — employer cập nhật trạng thái
    public function updateStatus(
        UpdateApplicationStatusRequest $request,
        Application $application
    ): JsonResponse {
        $this->authorize('updateStatus', $application);

        $application->update(['status' => $request->status]);

        return ApiResponse::success(
            new ApplicationResource($application->load('user', 'job')),
            'Cập nhật trạng thái thành công'
        );
    }

    // ==================== ADMIN ====================

    // GET /api/admin/applications — tất cả applications
    public function adminIndex(Request $request): JsonResponse
    {
        $applications = Application::query()
            ->with(['job.company', 'user'])
            ->when($request->status, fn($q) => $q->where('status', $request->status))
            ->latest()
            ->paginate($request->per_page ?? 15);

        return ApiResponse::paginated($applications, 'Tất cả đơn ứng tuyển');
    }
}

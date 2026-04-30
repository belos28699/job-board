<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Company\StoreCompanyRequest;
use App\Http\Requests\Company\UpdateCompanyRequest;
use App\Http\Resources\CompanyResource;
use App\Http\Responses\ApiResponse;
use App\Models\Company;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CompanyController extends Controller
{
    // GET /api/company/profile — xem profile công ty của mình
    public function show(): JsonResponse
    {
        $company = auth()->user()->company;

        if (!$company) {
            return ApiResponse::notFound('Bạn chưa tạo hồ sơ công ty');
        }

        return ApiResponse::success(
            new CompanyResource($company),
            'Thông tin công ty'
        );
    }

    // POST /api/company/profile — tạo profile
    public function store(StoreCompanyRequest $request): JsonResponse
    {
        $user = auth()->user();

        if ($user->company) {
            return ApiResponse::error('Bạn đã có hồ sơ công ty, vui lòng dùng PUT để cập nhật', 422);
        }

        $data = $request->validated();

        // Xử lý upload logo
        if ($request->hasFile('logo')) {
            $data['logo'] = $request->file('logo')->store('logos', 'public');
        }

        $company = Company::create([
            ...$data,
            'user_id' => $user->id,
        ]);

        return ApiResponse::created(
            new CompanyResource($company),
            'Tạo hồ sơ công ty thành công'
        );
    }

    // PUT /api/company/profile — cập nhật profile
    public function update(UpdateCompanyRequest $request): JsonResponse
    {
        $user    = auth()->user();
        $company = $user->company;

        if (!$company) {
            return ApiResponse::notFound('Bạn chưa tạo hồ sơ công ty');
        }

        $this->authorize('update', $company);

        $data = $request->validated();

        // Xử lý upload logo mới
        if ($request->hasFile('logo')) {
            // Xóa logo cũ nếu có
            if ($company->logo) {
                Storage::disk('public')->delete($company->logo);
            }
            $data['logo'] = $request->file('logo')->store('logos', 'public');
        }

        $company->update($data);

        return ApiResponse::success(
            new CompanyResource($company->fresh()),
            'Cập nhật hồ sơ công ty thành công'
        );
    }

    // DELETE /api/company/profile — xóa profile
    public function destroy(): JsonResponse
    {
        $user    = auth()->user();
        $company = $user->company;

        if (!$company) {
            return ApiResponse::notFound('Bạn chưa tạo hồ sơ công ty');
        }

        $this->authorize('delete', $company);

        // Xóa logo nếu có
        if ($company->logo) {
            Storage::disk('public')->delete($company->logo);
        }

        // Xóa company — jobs sẽ tự xóa theo (cascadeOnDelete)
        $company->delete();

        return ApiResponse::success(null, 'Xóa hồ sơ công ty thành công');
    }

    // GET /api/companies — danh sách công ty (public)
    public function index(Request $request): JsonResponse
    {
        $companies = Company::query()
            ->withCount('jobs')
            ->latest()
            ->paginate($request->per_page ?? 10);

        return ApiResponse::paginated($companies, 'Danh sách công ty');
    }

    // GET /api/companies/{company} — chi tiết công ty (public)
    public function showPublic(Company $company): JsonResponse
    {
        $company->load(['jobs' => function ($q) {
            $q->where('status', 'open')->latest()->take(5);
        }]);

        return ApiResponse::success(
            new CompanyResource($company),
            'Thông tin công ty'
        );
    }
}

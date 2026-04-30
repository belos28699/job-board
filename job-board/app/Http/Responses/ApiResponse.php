<?php
namespace App\Http\Responses;

use Illuminate\Http\JsonResponse;

class ApiResponse
{
    // ==================== SUCCESS ====================
    public static function success(
        mixed  $data    = null,
        string $message = 'Thành công',
        int    $status  = 200
    ): JsonResponse {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data'    => $data,
        ], $status);
    }

    // ==================== CREATED ====================
    public static function created(
        mixed  $data    = null,
        string $message = 'Tạo thành công'
    ): JsonResponse {
        return self::success($data, $message, 201);
    }

    // ==================== ERROR ====================
    public static function error(
        string $message = 'Có lỗi xảy ra',
        int    $status  = 400,
        mixed  $errors  = null
    ): JsonResponse {
        return response()->json([
            'success' => false,
            'message' => $message,
            'errors'  => $errors,
        ], $status);
    }

    // ==================== UNAUTHORIZED ====================
    public static function unauthorized(
        string $message = 'Không có quyền truy cập'
    ): JsonResponse {
        return self::error($message, 401);
    }

    // ==================== FORBIDDEN ====================
    public static function forbidden(
        string $message = 'Bị từ chối truy cập'
    ): JsonResponse {
        return self::error($message, 403);
    }

    // ==================== NOT FOUND ====================
    public static function notFound(
        string $message = 'Không tìm thấy'
    ): JsonResponse {
        return self::error($message, 404);
    }

    // ==================== VALIDATION ====================
    public static function validationError(
        mixed  $errors  = null,
        string $message = 'Dữ liệu không hợp lệ'
    ): JsonResponse {
        return self::error($message, 422, $errors);
    }

    // ==================== PAGINATED ====================
    public static function paginated(
        mixed  $data,
        string $message = 'Thành công'
    ): JsonResponse {
        return response()->json([
            'success'  => true,
            'message'  => $message,
            'data'     => $data->items(),
            'meta'     => [
                'current_page' => $data->currentPage(),
                'per_page'     => $data->perPage(),
                'total'        => $data->total(),
                'last_page'    => $data->lastPage(),
            ],
        ]);
    }
}

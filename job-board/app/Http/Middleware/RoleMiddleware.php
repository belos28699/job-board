<?php
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (!$user || !in_array($user->role->value, $roles)) {
            return response()->json([
                'success' => false,
                'message' => 'Bạn không có quyền thực hiện hành động này',
            ], 403);
        }

        if ($user->isBanned()) {
            return response()->json([
                'success' => false,
                'message' => 'Tài khoản của bạn đã bị khóa, vui lòng liên hệ admin',
            ], 403);
        }

        return $next($request);
    }
}

<?php
namespace App\Http\Controllers\Api;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\ForgotPasswordRequest;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Requests\Auth\ResetPasswordRequest;
use App\Http\Responses\ApiResponse;
use App\Models\RefreshToken;
use App\Models\User;
use App\Notifications\Auth\ResetPasswordNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function register(RegisterRequest $request): JsonResponse
    {
        $role = UserRole::tryFrom($request->input('role', UserRole::Candidate->value)) ?? UserRole::Candidate;

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => $role,
        ]);

        [$accessToken, $refreshToken] = $this->generateTokens($user);

        return ApiResponse::created([
            'user'          => $user,
            'access_token'  => $accessToken,
            'refresh_token' => $refreshToken,
            'token_type'    => 'Bearer',
            'expires_in'    => config('sanctum.expiration') . ' phút',
        ], 'Đăng ký thành công');
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return ApiResponse::unauthorized('Email hoặc mật khẩu không đúng');
        }

        $oldTokenCount = $user->tokens()->count();
        $user->tokens()->delete();
        RefreshToken::where('user_id', $user->id)->delete();
        Cache::forget("user_{$user->id}_token");

        [$accessToken, $refreshToken] = $this->generateTokens($user);

        return ApiResponse::success([
            'user'          => $user,
            'access_token'  => $accessToken,
            'refresh_token' => $refreshToken,
            'token_type'    => 'Bearer',
            'expires_in'    => config('sanctum.expiration') . ' phút',
        ], $oldTokenCount > 0 ? 'Đăng nhập thành công (phiên cũ đã bị thu hồi)' : 'Đăng nhập thành công');
    }

    public function logout(): JsonResponse
    {
        $user = auth()->user();
        $user->currentAccessToken()->delete();
        RefreshToken::where('user_id', $user->id)->delete();
        Cache::forget("user_{$user->id}_token");

        return ApiResponse::success(null, 'Đăng xuất thành công');
    }

    public function me(): JsonResponse
    {
        return ApiResponse::success(auth()->user());
    }

    public function refresh(): JsonResponse
    {
        $refreshTokenStr = request('refresh_token');


        $refreshToken = RefreshToken::where('token', hash('sha256', $refreshTokenStr))
            ->where('expires_at', '>', now())
            ->first();

        if (!$refreshToken) {
            return ApiResponse::unauthorized('Refresh token không hợp lệ hoặc đã hết hạn');
        }

        $user        = $refreshToken->user;
        $expiration  = (int) config('sanctum.expiration');

        $user->tokens()->delete();

        $accessToken = $user->createToken(
            'access_token',
            ['*'],
            now()->addMinutes($expiration)
        )->plainTextToken;

        Cache::put("user_{$user->id}_token", $accessToken, now()->addMinutes($expiration));

        return ApiResponse::success([
            'access_token' => $accessToken,
            'token_type'   => 'Bearer',
            'expires_in'   => $expiration . ' phút',
        ], 'Token đã được làm mới');
    }

    public function forgotPassword(ForgotPasswordRequest $request): JsonResponse
    {
        $user  = User::where('email', $request->email)->first();
        $token = Str::random(64);

        Cache::put(
            "password_reset_{$request->email}",
            hash('sha256', $token),
            now()->addMinutes(15)
        );

        $user->notify(new ResetPasswordNotification($token));

        return ApiResponse::success(null, 'Link đặt lại mật khẩu đã được gửi vào email');
    }

    public function resetPassword(ResetPasswordRequest $request): JsonResponse
    {
        $cacheKey    = "password_reset_{$request->email}";
        $cachedToken = Cache::get($cacheKey);

        if (!$cachedToken || $cachedToken !== hash('sha256', $request->token)) {
            return ApiResponse::error('Token không hợp lệ hoặc đã hết hạn', 422);
        }

        $user = User::where('email', $request->email)->first();
        $user->update(['password' => Hash::make($request->password)]);

        Cache::forget($cacheKey);
        $user->tokens()->delete();

        return ApiResponse::success(null, 'Đặt lại mật khẩu thành công, vui lòng đăng nhập lại');
    }

    // ==================== HELPER ====================
    private function generateTokens(User $user): array
    {
        $accessExpiration  = (int) config('sanctum.expiration');
        $refreshExpiration = (int) env('SANCTUM_REFRESH_EXPIRATION', 10080);

        $accessToken = $user->createToken(
            'access_token',
            ['*'],
            now()->addMinutes($accessExpiration)
        )->plainTextToken;

        Cache::put(
            "user_{$user->id}_token",
            $accessToken,
            now()->addMinutes($accessExpiration)
        );

        $refreshTokenStr = Str::random(64);
        RefreshToken::create([
            'user_id'    => $user->id,
            'token'      => hash('sha256', $refreshTokenStr),
            'expires_at' => now()->addMinutes($refreshExpiration),
        ]);

        return [$accessToken, $refreshTokenStr];
    }
}

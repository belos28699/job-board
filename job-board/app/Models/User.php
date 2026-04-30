<?php
namespace App\Models;

use App\Enums\UserRole;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens,Notifiable, HasFactory;

    protected $guarded = ['id'];

    protected $hidden = ['password', 'remember_token'];

    protected $casts = [
        'role' => UserRole::class, // tự cast string -> Enum khi lấy ra
    ];

    public function isBanned(): bool
    {
        return !is_null($this->banned_at);
    }
    // Relations
    public function company()
    {
        return $this->hasOne(Company::class);
    }

    public function applications()
    {
        return $this->hasMany(Application::class);
    }

    // Helper

    public function isAdmin(): bool
    {
        return $this->role === UserRole::Admin;
    }
    public function isEmployer(): bool
    {
        return $this->role === UserRole::Employer;
    }

    public function isCandidate(): bool
    {
        return $this->role === UserRole::Candidate;
    }
}

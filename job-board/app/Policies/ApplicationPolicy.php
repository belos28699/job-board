<?php
namespace App\Policies;

use App\Models\Application;
use App\Models\User;

class ApplicationPolicy
{
    // Candidate chỉ xem application của mình
    public function view(User $user, Application $application): bool
    {
        return $user->id === $application->user_id
            || $user->isAdmin();
    }

    // Candidate hủy application của mình (khi còn pending)
    public function delete(User $user, Application $application): bool
    {
        return $user->id === $application->user_id
            && $application->status->value === 'pending';
    }

    // Employer cập nhật status — chỉ job của công ty mình
    public function updateStatus(User $user, Application $application): bool
    {
        return $user->isEmployer()
            && $user->company?->id === $application->job->company_id
            || $user->isAdmin();
    }
}

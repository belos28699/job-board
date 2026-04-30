<?php
namespace App\Policies;

use App\Models\Job;
use App\Models\User;

class JobPolicy
{
    // Employer chỉ sửa/xóa job của công ty mình
    public function update(User $user, Job $job): bool
    {
        return $user->isEmployer() && $user->company?->id === $job->company_id;
    }

    public function delete(User $user, Job $job): bool
    {
        return $user->isEmployer() && $user->company?->id === $job->company_id
            || $user->isAdmin(); // Admin có thể xóa bất kỳ job nào
    }

    public function viewApplications(User $user, Job $job): bool
    {
        return $user->isEmployer() && $user->company?->id === $job->company_id
            || $user->isAdmin();
    }
}

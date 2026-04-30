<?php
namespace App\Policies;

use App\Models\Company;
use App\Models\User;

class CompanyPolicy
{
    // Chỉ employer sở hữu mới được sửa
    public function update(User $user, Company $company): bool
    {
        return $user->id === $company->user_id;
    }

    public function delete(User $user, Company $company): bool
    {
        return $user->id === $company->user_id || $user->isAdmin();
    }
}

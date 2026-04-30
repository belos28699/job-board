<?php
     namespace Database\Seeders;
     use App\Enums\UserRole;
     use App\Models\Company;
     use App\Models\User;
     use Illuminate\Database\Seeder;
     use Illuminate\Support\Facades\Hash;

     class UserSeeder extends Seeder{
         // database/seeders/UserSeeder.php
         public function run(): void
         {
             User::firstOrCreate(
                 ['email' => 'admin@jobboard.com'],
                 [
                     'name'     => 'Admin',
                     'password' => Hash::make('admin123456'),
                     'role'     => UserRole::Admin,
                 ]
             );

             User::firstOrCreate(
                 ['email' => 'employer@test.com'],
                 [
                     'name'     => 'Công ty ABC',
                     'password' => Hash::make('password123'),
                     'role'     => UserRole::Employer,
                 ]
             );

             User::firstOrCreate(
                 ['email' => 'candidate@test.com'],
                 [
                     'name'     => 'Nguyễn Văn A',
                     'password' => Hash::make('password123'),
                     'role'     => UserRole::Candidate,
                 ]
             );

             // Sau khi tạo employer
             $employer = User::firstOrCreate(
                 ['email' => 'employer@test.com'],
                 [
                     'name'     => 'Công ty ABC',
                     'password' => Hash::make('password123'),
                     'role'     => UserRole::Employer,
                 ]
             );

             Company::firstOrCreate(
                 ['user_id' => $employer->id],
                 [
                     'name'        => 'Công ty ABC',
                     'description' => 'Công ty công nghệ hàng đầu Việt Nam',
                     'website'     => 'https://abc.com.vn',
                     'location'    => 'Hà Nội',
                 ]
             );
         }
     }

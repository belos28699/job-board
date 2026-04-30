<?php

namespace App\Providers;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        try {
            DB::connection()->getPdo();
        } catch (\Exception $e) {
            $dbName = config('database.connections.mysql.database');
            $host   = config('database.connections.mysql.host');
            $port   = config('database.connections.mysql.port');
            $user   = config('database.connections.mysql.username');
            $pass   = config('database.connections.mysql.password');

            $pdo = new \PDO(
                "mysql:host={$host};port={$port}",
                $user,
                $pass
            );

            $pdo->exec(
                "CREATE DATABASE IF NOT EXISTS `{$dbName}`
                 CHARACTER SET utf8mb4
                 COLLATE utf8mb4_unicode_ci"
            );
        }
    }
}

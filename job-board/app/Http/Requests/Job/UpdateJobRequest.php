<?php
namespace App\Http\Requests\Job;

use App\Enums\JobType;
use App\Enums\JobStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class UpdateJobRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'title'        => ['sometimes', 'string', 'max:255'],
            'description'  => ['sometimes', 'string'],
            'requirements' => ['sometimes', 'nullable', 'string'],
            'type'         => ['sometimes', new Enum(JobType::class)],
            'category'     => ['sometimes', 'nullable', 'string', 'max:100'],
            'location'     => ['sometimes', 'string', 'max:255'],
            'salary_min'   => ['sometimes', 'nullable', 'integer', 'min:0'],
            'salary_max'   => ['sometimes', 'nullable', 'integer', 'min:0', 'gte:salary_min'],
            'status'       => ['sometimes', new Enum(JobStatus::class)],
            'deadline'     => ['sometimes', 'nullable', 'date', 'after:today'],
        ];
    }
}

<?php
namespace App\Http\Requests\Job;

use App\Enums\JobType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class StoreJobRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'title'        => ['required', 'string', 'max:255'],
            'description'  => ['required', 'string'],
            'requirements' => ['nullable', 'string'],
            'type'         => ['required', new Enum(JobType::class)],
            'category'     => ['nullable', 'string', 'max:100'],
            'location'     => ['required', 'string', 'max:255'],
            'salary_min'   => ['nullable', 'integer', 'min:0'],
            'salary_max'   => ['nullable', 'integer', 'min:0', 'gte:salary_min'],
            'deadline'     => ['nullable', 'date', 'after:today'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required'       => 'Tiêu đề không được để trống',
            'description.required' => 'Mô tả không được để trống',
            'type.required'        => 'Loại công việc không được để trống',
            'location.required'    => 'Địa điểm không được để trống',
            'salary_max.gte'       => 'Lương tối đa phải lớn hơn lương tối thiểu',
            'deadline.after'       => 'Deadline phải sau ngày hôm nay',
        ];
    }
}

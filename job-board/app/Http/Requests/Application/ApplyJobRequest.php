<?php
namespace App\Http\Requests\Application;

use Illuminate\Foundation\Http\FormRequest;

class ApplyJobRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'cover_letter' => ['nullable', 'string', 'max:2000'],
            'cv'           => ['nullable', 'file', 'mimes:pdf,doc,docx', 'max:5120'],
        ];
    }

    public function messages(): array
    {
        return [
            'cv.mimes' => 'CV phải là file PDF hoặc Word',
            'cv.max'   => 'CV không được vượt quá 5MB',
        ];
    }
}

<?php
namespace App\Http\Requests\Company;

use Illuminate\Foundation\Http\FormRequest;

class StoreCompanyRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'name'        => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'website'     => ['nullable', 'url', 'max:255'],
            'location'    => ['nullable', 'string', 'max:255'],
            'logo'        => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Tên công ty không được để trống',
            'website.url'   => 'Website không đúng định dạng',
            'logo.image'    => 'Logo phải là file ảnh',
            'logo.max'      => 'Logo không được vượt quá 2MB',
        ];
    }
}

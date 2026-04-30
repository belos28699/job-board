<?php
namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class JobResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'title'       => $this->title,
            'description' => $this->description,
            'requirements'=> $this->requirements,
            'type'        => $this->type?->value,
            'category'    => $this->category,
            'location'    => $this->location,
            'salary'      => [
                'min' => $this->salary_min,
                'max' => $this->salary_max,
            ],
            'status'      => $this->status?->value,
            'deadline'    => $this->deadline?->format('Y-m-d'),
            'company'     => new CompanyResource($this->whenLoaded('company')),
            'created_at'  => $this->created_at->diffForHumans(),

            // Chỉ hiện với employer/admin
            'applications_count' => $this->when(
                $request->user()?->isEmployer() || $request->user()?->isAdmin(),
                $this->applications_count ?? 0
            ),
        ];
    }
}

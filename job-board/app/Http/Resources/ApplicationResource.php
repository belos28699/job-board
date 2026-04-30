<?php
namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ApplicationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'           => $this->id,
            'status'       => $this->status?->value,
            'cover_letter' => $this->cover_letter,
            'cv_url'       => $this->cv_path
                ? asset('storage/' . $this->cv_path)
                : null,
            'created_at'   => $this->created_at->diffForHumans(),

            // Candidate xem — hiện thông tin job
            'job'          => new JobResource($this->whenLoaded('job')),

            // Employer xem — hiện thông tin candidate
            'candidate'    => new UserResource($this->whenLoaded('user')),
        ];
    }
}

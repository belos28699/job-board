<?php
namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CompanyResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'name'        => $this->name,
            'description' => $this->description,
            'website'     => $this->website,
            'location'    => $this->location,
            'logo'        => $this->logo
                ? asset('storage/' . $this->logo)
                : null,
            'jobs_count'  => $this->whenCounted('jobs'),
            'jobs'        => JobResource::collection(
                $this->whenLoaded('jobs')
            ),
        ];
    }
}

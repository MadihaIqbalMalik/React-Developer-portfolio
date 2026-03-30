<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SkillController extends Controller
{
    /**
     * Get all active skills for portfolio
     */
    public function index()
    {
        try {
            $skills = DB::table('skills')
                ->where('is_active', true)
                ->orderBy('category')
                ->orderBy('order')
                ->get();

            return response()->json([
                'success' => true,
                'message' => 'Skills retrieved successfully',
                'data' => $this->formatSkills($skills)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch skills',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all skills for admin panel
     */
    public function adminIndex()
    {
        try {
            $skills = DB::table('skills')
                ->orderBy('category')
                ->orderBy('order')
                ->get();

            return response()->json([
                'success' => true,
                'message' => 'Skills retrieved successfully',
                'data' => $skills
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch skills',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Add new skill (admin only)
     */
    public function store(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'level' => 'required|integer|min:0|max:100',
                'category' => 'required|string|max:255',
                'color' => 'nullable|string|max:7',
                'icon' => 'nullable|string|max:255',
                'order' => 'nullable|integer'
            ]);

            $id = DB::table('skills')->insertGetId([
                'name' => $request->name,
                'level' => $request->level,
                'category' => $request->category,
                'color' => $request->color ?? '#61DAFB',
                'icon' => $request->icon,
                'order' => $request->order ?? 0,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now()
            ]);

            $skill = DB::table('skills')->where('id', $id)->first();

            return response()->json([
                'success' => true,
                'message' => 'Skill added successfully',
                'data' => $skill
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to add skill',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update skill (admin only)
     */
    public function update(Request $request, $id)
    {
        try {
            $request->validate([
                'name' => 'sometimes|string|max:255',
                'level' => 'sometimes|integer|min:0|max:100',
                'category' => 'sometimes|string|max:255',
                'color' => 'nullable|string|max:7',
                'icon' => 'nullable|string|max:255',
                'order' => 'nullable|integer',
                'is_active' => 'sometimes|boolean'
            ]);

            $skill = DB::table('skills')->where('id', $id)->first();

            if (!$skill) {
                return response()->json([
                    'success' => false,
                    'message' => 'Skill not found'
                ], 404);
            }

            DB::table('skills')
                ->where('id', $id)
                ->update([
                    'name' => $request->name ?? $skill->name,
                    'level' => $request->level ?? $skill->level,
                    'category' => $request->category ?? $skill->category,
                    'color' => $request->color ?? $skill->color,
                    'icon' => $request->icon ?? $skill->icon,
                    'order' => $request->order ?? $skill->order,
                    'is_active' => $request->has('is_active') ? $request->is_active : $skill->is_active,
                    'updated_at' => now()
                ]);

            $updatedSkill = DB::table('skills')->where('id', $id)->first();

            return response()->json([
                'success' => true,
                'message' => 'Skill updated successfully',
                'data' => $updatedSkill
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update skill',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete skill (admin only)
     */
    public function destroy($id)
    {
        try {
            $skill = DB::table('skills')->where('id', $id)->first();

            if (!$skill) {
                return response()->json([
                    'success' => false,
                    'message' => 'Skill not found'
                ], 404);
            }

            DB::table('skills')->where('id', $id)->delete();

            return response()->json([
                'success' => true,
                'message' => 'Skill deleted successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete skill',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Format skills by category for frontend
     */
    private function formatSkills($skills)
    {
        $grouped = [];
        
        foreach ($skills as $skill) {
            if (!isset($grouped[$skill->category])) {
                $grouped[$skill->category] = [];
            }
            
            $grouped[$skill->category][] = [
                'id' => $skill->id,
                'name' => $skill->name,
                'level' => $skill->level,
                'icon' => $skill->icon,
                'color' => $skill->color,
                'order' => $skill->order
            ];
        }
        
        // Convert to array format
        $result = [];
        foreach ($grouped as $category => $skills) {
            $result[] = [
                'title' => $category,
                'skills' => $skills
            ];
        }
        
        return $result;
    }
}
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SkillSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $skills = [
            // Frontend Development
            [
                'name' => 'React',
                'level' => 95,
                'category' => 'Frontend Development',
                'color' => '#61DAFB',
                'icon' => 'FaReact',
                'order' => 1,
            ],
            [
                'name' => 'TypeScript',
                'level' => 90,
                'category' => 'Frontend Development',
                'color' => '#3178C6',
                'icon' => 'SiTypescript',
                'order' => 2,
            ],
            [
                'name' => 'JavaScript',
                'level' => 95,
                'category' => 'Frontend Development',
                'color' => '#F7DF1E',
                'icon' => 'FaJs',
                'order' => 3,
            ],
            [
                'name' => 'HTML5',
                'level' => 98,
                'category' => 'Frontend Development',
                'color' => '#E34F26',
                'icon' => 'FaHtml5',
                'order' => 4,
            ],
            [
                'name' => 'CSS3',
                'level' => 96,
                'category' => 'Frontend Development',
                'color' => '#1572B6',
                'icon' => 'FaCss3Alt',
                'order' => 5,
            ],

            // Backend Development
            [
                'name' => 'Node.js',
                'level' => 92,
                'category' => 'Backend Development',
                'color' => '#339933',
                'icon' => 'FaNodeJs',
                'order' => 1,
            ],
            [
                'name' => 'Express',
                'level' => 93,
                'category' => 'Backend Development',
                'color' => '#000000',
                'icon' => 'SiExpress',
                'order' => 2,
            ],
            [
                'name' => 'MongoDB',
                'level' => 88,
                'category' => 'Backend Development',
                'color' => '#47A248',
                'icon' => 'SiMongodb',
                'order' => 3,
            ],
            [
                'name' => 'Python',
                'level' => 87,
                'category' => 'Backend Development',
                'color' => '#3776AB',
                'icon' => 'FaPython',
                'order' => 4,
            ],
            [
                'name' => 'PostgreSQL',
                'level' => 85,
                'category' => 'Backend Development',
                'color' => '#336791',
                'icon' => 'FaDatabase',
                'order' => 5,
            ],

            // Game Development
            [
                'name' => 'Unity',
                'level' => 90,
                'category' => 'Game Development',
                'color' => '#FFFFFF',
                'icon' => 'FaUnity',
                'order' => 1,
            ],
            [
                'name' => 'C#',
                'level' => 88,
                'category' => 'Game Development',
                'color' => '#239120',
                'icon' => 'FaGamepad',
                'order' => 2,
            ],
            [
                'name' => 'Game Design',
                'level' => 92,
                'category' => 'Game Development',
                'color' => '#FF6B6B',
                'icon' => 'FaGamepad',
                'order' => 3,
            ],

            // DevOps & Tools
            [
                'name' => 'Git',
                'level' => 92,
                'category' => 'DevOps & Tools',
                'color' => '#F05032',
                'icon' => 'FaGitAlt',
                'order' => 1,
            ],
            [
                'name' => 'Docker',
                'level' => 84,
                'category' => 'DevOps & Tools',
                'color' => '#2496ED',
                'icon' => 'FaDocker',
                'order' => 2,
            ],
            [
                'name' => 'AWS',
                'level' => 80,
                'category' => 'DevOps & Tools',
                'color' => '#FF9900',
                'icon' => 'FaAws',
                'order' => 3,
            ],
        ];

        foreach ($skills as $skill) {
            DB::table('skills')->insert(array_merge($skill, [
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }
    }
}

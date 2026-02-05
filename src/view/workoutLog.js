const workoutLog = [
    // PUSH DAY
    {
        date: '2026-02-01',
        splitDay: 'Push',
        exercises: [
            // Chest
            {
                name: 'Barbell Bench Press',
                muscleGroup: 'Chest',
                sets: 4,
                reps: 8,
                weight: 185
            },
            {
                name: 'Incline Dumbbell Press',
                muscleGroup: 'Chest',
                sets: 3,
                reps: 10,
                weight: 70
            },
            {
                name: 'Cable Flyes',
                muscleGroup: 'Chest',
                sets: 3,
                reps: 12,
                weight: 30
            },
            // Shoulders
            {
                name: 'Overhead Press',
                muscleGroup: 'Shoulders',
                sets: 4,
                reps: 8,
                weight: 115
            },
            {
                name: 'Lateral Raises',
                muscleGroup: 'Shoulders',
                sets: 3,
                reps: 12,
                weight: 20
            },
            // Triceps
            {
                name: 'Tricep Dips',
                muscleGroup: 'Triceps',
                sets: 3,
                reps: 10,
                weight: 0
            },
            {
                name: 'Overhead Tricep Extension',
                muscleGroup: 'Triceps',
                sets: 3,
                reps: 12,
                weight: 50
            }
        ]
    },
    
    // PULL DAY
    {
        date: '2026-02-03',
        splitDay: 'Pull',
        exercises: [
            // Back
            {
                name: 'Deadlift',
                muscleGroup: 'Back',
                sets: 4,
                reps: 6,
                weight: 275
            },
            {
                name: 'Pull Ups',
                muscleGroup: 'Back',
                sets: 4,
                reps: 8,
                weight: 0
            },
            {
                name: 'Barbell Rows',
                muscleGroup: 'Back',
                sets: 4,
                reps: 8,
                weight: 155
            },
            {
                name: 'Lat Pulldown',
                muscleGroup: 'Back',
                sets: 3,
                reps: 10,
                weight: 140
            },
            {
                name: 'Face Pulls',
                muscleGroup: 'Back',
                sets: 3,
                reps: 15,
                weight: 40
            },
            // Biceps
            {
                name: 'Barbell Curl',
                muscleGroup: 'Biceps',
                sets: 3,
                reps: 10,
                weight: 70
            },
            {
                name: 'Hammer Curls',
                muscleGroup: 'Biceps',
                sets: 3,
                reps: 12,
                weight: 35
            }
        ]
    },
    
    // LEGS DAY
    {
        date: '2026-02-05',
        splitDay: 'Legs',
        exercises: [
            // Quads
            {
                name: 'Barbell Squat',
                muscleGroup: 'Quads',
                sets: 4,
                reps: 8,
                weight: 225
            },
            {
                name: 'Leg Press',
                muscleGroup: 'Quads',
                sets: 3,
                reps: 10,
                weight: 360
            },
            {
                name: 'Leg Extension',
                muscleGroup: 'Quads',
                sets: 3,
                reps: 12,
                weight: 120
            },
            // Hamstrings
            {
                name: 'Romanian Deadlift',
                muscleGroup: 'Hamstrings',
                sets: 4,
                reps: 8,
                weight: 185
            },
            {
                name: 'Leg Curl',
                muscleGroup: 'Hamstrings',
                sets: 3,
                reps: 12,
                weight: 90
            },
            // Glutes
            {
                name: 'Hip Thrust',
                muscleGroup: 'Glutes',
                sets: 3,
                reps: 10,
                weight: 205
            },
            // Calves
            {
                name: 'Calf Raises',
                muscleGroup: 'Calves',
                sets: 4,
                reps: 15,
                weight: 180
            }
        ]
    }
];

export default workoutLog;
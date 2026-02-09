import { useState, useEffect, useRef } from 'react';
import workoutPlanDefault from './workoutPlan';

// TODO :: cant have duplicate days with indexOf finding
// TODO :: creation of WorkoutLog is dependent on completing exercises right now. 

// Helper functions -----------------------------------------------------------
const getWorkoutCycle = () => {
    const storedWorkoutPlan = localStorage.getItem('workoutPlan');
    const data = storedWorkoutPlan ? JSON.parse(storedWorkoutPlan) : workoutPlanDefault;
    console.log(data.map(w => w.splitDay));
    return data.map(w => w.splitDay);
};

const loadWorkoutPlan = () => {
    const storedWorkoutPlan = localStorage.getItem('workoutPlan');
    const data = storedWorkoutPlan ? JSON.parse(storedWorkoutPlan) : workoutPlanDefault;
    return data;
};

const getNextWorkout = (currentWorkout) => {
    const cycle = getWorkoutCycle();
    const currentIndex = cycle.indexOf(currentWorkout);
    const nextIndex = (currentIndex + 1) % cycle.length;
    return cycle[nextIndex];
};

const saveWorkoutToStorage = (workout, date) => {
    localStorage.setItem('lastWorkout', workout);
    localStorage.setItem('lastWorkoutDate', date);
};

const loadWorkoutFromStorage = () => {
    return {
        workout: localStorage.getItem('lastWorkout'),
        date: localStorage.getItem('lastWorkoutDate')
    };
};

const saveCompletedExercises = (exercises, workout, date) => {
    const data = {
        exercises: exercises,
        splitDay: workout,
        date: date
    };
    console.log(data);
    localStorage.setItem('completedExercises', JSON.stringify(data));
};

const loadCompletedExercises = (currentWorkout, todayString) => {
    const stored = localStorage.getItem('completedExercises');
    if (!stored) return [];
    
    const data = JSON.parse(stored);
    
    if (data.splitDay === currentWorkout && data.date === todayString) {
        return data.exercises;
    }
    
    return [];
};

const logPreviousWorkout = () => {
    try {
        console.log('Called logWorkout');
        const prevExercise = localStorage.getItem('completedExercises');
        const parsedExercises = JSON.parse(prevExercise);
        const existingLog = localStorage.getItem('workoutLog');
        const workoutLog = existingLog ? JSON.parse(existingLog) : [];
        console.log('workoutLog before:', workoutLog);
        const index = workoutLog.findIndex((obj) => obj.date === parsedExercises.date);
        if (index != -1){
            workoutLog[index] = parsedExercises;
        } else {
            workoutLog.push(parsedExercises);
        }
        localStorage.setItem('workoutLog', JSON.stringify(workoutLog));
        console.log("Item should hae been set");
    } catch (error) {
        console.error('Error in logPreviousWorkout:', error);
        return;
    }
}

// Today Board Component -----------------------------------------------------
function TodayBoard() {
    const [currentWorkout, setCurrentWorkout] = useState('Push');
    const [completedExercises, setCompletedExercises] = useState([]);

    const today = new Date();
    const todayString = today.toISOString().split('T')[0]; // "2026-02-08"
    const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
    
    const todayWorkoutData = loadWorkoutPlan().find(w => w.splitDay === currentWorkout);

    // Initialize workout on mount
    useEffect(() => {
        const { workout: savedWorkout, date: savedDate } = loadWorkoutFromStorage();
        
        // Same day - use saved workout
        if (savedDate === todayString && savedWorkout) {
            setCurrentWorkout(savedWorkout);
            setCompletedExercises(loadCompletedExercises(savedWorkout, todayString));
            return;
        }
        
        // New day or first time
        const nextWorkout = savedWorkout ? getNextWorkout(savedWorkout) : 'Push';
        setCurrentWorkout(nextWorkout);
        saveWorkoutToStorage(nextWorkout, todayString);
        localStorage.removeItem('completedExercises');
    }, [todayString]);

    //UpdateCompleteExercises
    useEffect(() => {
        if (completedExercises.length > 0) {
        saveCompletedExercises(completedExercises, currentWorkout, todayString);
        logPreviousWorkout();
        }
    }, [completedExercises, currentWorkout, todayString]);
    
    // Skip to next workout
    const handleSkip = () => {
        const nextWorkout = getNextWorkout(currentWorkout);
        setCurrentWorkout(nextWorkout);
        saveWorkoutToStorage(nextWorkout, todayString);
        localStorage.removeItem('completedExercises');
    };

    // Mark exercise as finished
    const handleFinished = (groupIndex, exerciseIndex, setsReps) => {
        const exercise = todayWorkoutData.groups[groupIndex].exercises[exerciseIndex];
        const [sets, reps] = setsReps.split('x').map(Number);
        const completedExercise = {
            name: exercise,
            sets: sets,
            reps: reps,
        }
        setCompletedExercises(prev => [...prev, completedExercise]);
    };

    // Check if exercise is hidden
    const isExerciseHidden = (groupIndex, exerciseIndex) => {
        const exerciseName = todayWorkoutData.groups[groupIndex].exercises[exerciseIndex];
        return completedExercises.some(ex => ex.name === exerciseName);
    };

    return (
        <div>
            <p>{dayName}</p>
            <h1>{currentWorkout}</h1>
            <button 
                onClick={handleSkip}
                disabled={completedExercises.length > 0}

                >Skip to Next Workout</button>
            
            {todayWorkoutData?.groups.map((group, groupIndex) => (
                <MuscleGroup
                    key={groupIndex}
                    group={group}
                    groupIndex={groupIndex}
                    isExerciseHidden={isExerciseHidden}
                    onFinished={handleFinished}
                />
            ))}
        </div>
    );
}

// SubComponent -------------------------------------------------------------
function MuscleGroup({ group, groupIndex, isExerciseHidden, onFinished }) {
    return (
        <div>
            <h2>{group.group}</h2>
            <ul>
                {group.exercises.map((exercise, exerciseIndex) => (
                    <ExerciseItem
                        key={exerciseIndex}
                        exercise={exercise}
                        groupIndex={groupIndex}
                        exerciseIndex={exerciseIndex}
                        isHidden={isExerciseHidden(groupIndex, exerciseIndex)}
                        onFinished={onFinished}
                    />
                ))}
            </ul>
        </div>
    );
}

function ExerciseItem({ exercise, groupIndex, exerciseIndex, isHidden, onFinished }) {
    const inputRef = useRef(null);
    return (
        <div 
            style={{ display: "flex" }} 
            className={isHidden ? 'exercise-item hidden' : 'exercise-item'}
        >
            <span>{exercise}</span>
            <input 
                ref = {inputRef}
                type="text"
                defaultValue="6x12"
                size="10" />
            <button onClick={() => onFinished(groupIndex, exerciseIndex, inputRef.current.value)}>
                Done
            </button>
        </div>
    );
}

export default TodayBoard;
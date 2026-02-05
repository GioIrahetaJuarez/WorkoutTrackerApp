import { useState } from 'react';
import wp from './workoutPlan';

const loadFromLocalStorage = () => {
    const data = localStorage.getItem('workoutPlan');
    return data ? JSON.parse(data) : wp;
};

function SplitSetter() {
  const [workoutPlan, setWorkoutPlan] = useState(loadFromLocalStorage);

  // Add a new day
  const addDay = () => {
    setWorkoutPlan([
      ...workoutPlan,
      {
        splitDay: 'New Day',
        groups: [{ group: 'Muscle Group', exercises: ['Exercise'] }]
      }
    ]);
  };

  // Remove a day
  const removeDay = (dayIndex) => {
    setWorkoutPlan(workoutPlan.filter((_, i) => i !== dayIndex));
  };

  // Update day name
  const updateDayName = (dayIndex, newName) => {
    const updated = [...workoutPlan];
    updated[dayIndex].splitDay = newName;
    setWorkoutPlan(updated);
  };

  // Add group to a day
  const addGroup = (dayIndex) => {
    const updated = [...workoutPlan];
    updated[dayIndex].groups.push({
      group: 'Muscle Group',
      exercises: ['Exercise']
    });
    setWorkoutPlan(updated);
  };

  // Remove group from a day
  const removeGroup = (dayIndex, groupIndex) => {
    const updated = [...workoutPlan];
    updated[dayIndex].groups = updated[dayIndex].groups.filter((_, i) => i !== groupIndex);
    setWorkoutPlan(updated);
  };

  // Update group name
  const updateGroupName = (dayIndex, groupIndex, newName) => {
    const updated = [...workoutPlan];
    updated[dayIndex].groups[groupIndex].group = newName;
    setWorkoutPlan(updated);
  };

  // Add exercise to a group
  const addExercise = (dayIndex, groupIndex) => {
    const updated = [...workoutPlan];
    updated[dayIndex].groups[groupIndex].exercises.push('New Exercise');
    setWorkoutPlan(updated);
  };

  // Remove exercise from a group
  const removeExercise = (dayIndex, groupIndex, exerciseIndex) => {
    const updated = [...workoutPlan];
    updated[dayIndex].groups[groupIndex].exercises = 
      updated[dayIndex].groups[groupIndex].exercises.filter((_, i) => i !== exerciseIndex);
    setWorkoutPlan(updated);
  };

  // Update exercise name
  const updateExercise = (dayIndex, groupIndex, exerciseIndex, newName) => {
    const updated = [...workoutPlan];
    updated[dayIndex].groups[groupIndex].exercises[exerciseIndex] = newName;
    setWorkoutPlan(updated);
  };

  // Save to file
  const saveToStorage = () => {
    localStorage.setItem('workoutPlan',JSON.stringify(workoutPlan));
  }

  return (
    <div>
      <h1>Split Setter</h1>
      <p>Build your workout routine</p>

      <div>
        {workoutPlan.map((day, dayIndex) => (
          <div key={dayIndex}>
            <div>
              <span>Day {dayIndex + 1}</span>
              <input
                type="text"
                value={day.splitDay}
                onChange={(e) => updateDayName(dayIndex, e.target.value)}
              />
              <button
                onClick={() => removeDay(dayIndex)}
                disabled={workoutPlan.length === 1}
              >
                Remove Day
              </button>
            </div>

            <div>
              {day.groups.map((group, groupIndex) => (
                <div key={groupIndex}>
                  <div>
                    <input
                      type="text"
                      value={group.group}
                      onChange={(e) => updateGroupName(dayIndex, groupIndex, e.target.value)}
                    />
                    <button
                      onClick={() => removeGroup(dayIndex, groupIndex)}
                      disabled={day.groups.length === 1}
                    >
                      ✕
                    </button>
                  </div>

                  <div>
                    {group.exercises.map((exercise, exerciseIndex) => (
                      <div key={exerciseIndex}>
                        <input
                          type="text"
                          value={exercise}
                          onChange={(e) => updateExercise(dayIndex, groupIndex, exerciseIndex, e.target.value)}
                        />
                        <button
                          onClick={() => removeExercise(dayIndex, groupIndex, exerciseIndex)}
                          disabled={group.exercises.length === 1}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>

                  <button onClick={() => addExercise(dayIndex, groupIndex)}>
                    Add Exercise
                  </button>
                </div>
              ))}
            </div>

            <button onClick={() => addGroup(dayIndex)}>
              Add Muscle Group
            </button>
          </div>
        ))}
      </div>

      <div>
        <button onClick={addDay}>
          Add New Day
        </button>
        <button onClick={saveToStorage}>
          Save
        </button>
      </div>
    </div>
  );
}

export default SplitSetter;
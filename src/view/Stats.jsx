import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Calendar from "react-calendar";

function Stats(){
    const [date, setDate] = useState(new Date());
    let workoutLog = localStorage.getItem('workoutLog');
    workoutLog = JSON.parse(workoutLog);

    useEffect(() => {
        workoutLog = localStorage.getItem('workoutLog');
        workoutLog = JSON.parse(workoutLog);

    }, []);

    return(
    <div>
        <header>
            <Link to='/'>Home</Link>
            <Link to='/DataVis'> Data Vis </Link>
        </header>
        <main>
            Stats:
            When did you hit broh.
            <Calendar 
            onChange={setDate} 
            value={date}
            tileContent={({ date }) => {
                const dateString = date.toISOString().split('T')[0];
                const workout = workoutLog.find(w => w.date === dateString);
                return workout ? <p>{workout.splitDay}</p> : null;
            }}
            />
        </main>
    </div>
    );
}

export default Stats;
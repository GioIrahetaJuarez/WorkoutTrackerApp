import { Link } from "react-router-dom";
import { useState } from "react";
import Calendar from "react-calendar";
import wL from "./workoutLog";

function Stats(){
    const [date, setDate] = useState(new Date());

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
                const workout = wL.find(w => w.date === dateString);
                return workout ? <p>{workout.splitDay}</p> : null;
            }}
            />
        </main>
    </div>
    );
}

export default Stats;
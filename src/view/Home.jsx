import { Link } from "react-router-dom";
import TodayBoard from './TodayBoard.jsx';

function Home(){
    return(
    <div>
        <header>
            <Link to='/Stats'>Stats</Link>
            <Link to='/settings'>Settings</Link>
        </header>
        <main>
            <TodayBoard/>
        </main>
    </div>
    );
}

export default Home;
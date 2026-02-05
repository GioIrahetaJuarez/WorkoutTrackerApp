import { Link } from "react-router-dom";
import SplitSetter from "./SplitSetter";

function SettingsPage(){
    return(
    <div>
        <header>
            <Link to='/'>Home</Link>
        </header>
        <main>
            Settings Page
            <SplitSetter/>
        </main>
    </div>
    );
}

export default SettingsPage;
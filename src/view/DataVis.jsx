import { Link } from "react-router-dom";
function DataVis() {
    return(
        <div> 
            <Link to='/Stats'>Stats</Link>
            <Link to='/'>Home</Link>
            This is the Data Vis page 
        </div>
    );
}

export default DataVis;
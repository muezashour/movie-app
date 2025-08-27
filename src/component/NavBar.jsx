
import { Link } from "react-router-dom";
import "../css/navbar.css";


function NavBar() {

    return <nav className="navbar">

        <div className="navBar-brand">
            <Link to="/">Movie App</Link>

        </div>
        <div className="navBar-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/Favorite" className="nav-link">Favorite</Link>

        </div>
        </nav>



}
export default NavBar;

import { Link } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
    return (
        <nav className="navbar">

            <Link to="/" className="navbar-brand">KingTrain</Link>

            <div className="navbar-links">
                <Link to="/" className="nav-link">首页</Link>
                <Link to="/Articles" className="nav-link">文章</Link>
                <Link to="/AboutUs" className="nav-link">关于我们</Link>
            </div>

            <button className="navbar-hamburger">☰</button>
        </nav>

    )
}

export default NavBar;
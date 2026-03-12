import "./PageHeader.css";
import { Link } from "react-router-dom";

function PageHeader({ title }) {
  return (
    <div className="page-header">

      {/* Navbar */}
      <div className="navbar">
        <div className="nav-left">
          <img src="./../public/images/ssn-logo.svg" alt="logo" />
          <span className="domain">quantum.iitm.ac.in</span>
        </div>

        <ul className="nav-center">
          <li><Link to="/">Home</Link></li>
          <li className="active"><Link to="/people">People</Link></li>
          <li className="active"><Link to="/qinfo">Quantum Info</Link></li>
          <li>Communication</li>
          <li>Computing</li>
          <li>Projects</li>
          <li>Education</li>
          <li>More</li>
        </ul>

        <div className="nav-right">
          <span className="search">⌕</span>
        </div>
      </div>

      {/* Hero */}
      <div className="hero">
        <h1>{title}</h1>
      </div>

    </div>
  );
}

export default PageHeader;
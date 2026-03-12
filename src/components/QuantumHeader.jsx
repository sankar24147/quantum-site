import "./QuantumHeader.css"
import { Link } from "react-router-dom";

function QuantumHeader() {
  return (
    <div className="header-wrapper">
      
      {/* Top Section */}
      <div className="top-section">
        <div className="logo">
          <img src="./../public/images/ssn-logo.svg" alt="CQuICC Logo" />
        </div>

        <div className="title-section">
          <h1>
            CENTER FOR QUANTUM INFORMATION,
            <br />
            COMMUNICATION AND COMPUTING
          </h1>
          <p>A center of excellence under SSN Chennai</p>
        </div>
      </div>

      <hr />

      {/* Navigation */}
      <div className="nav-section">
        <ul className="nav-links">
          <li><Link to="/people">People</Link></li>
          <li><Link to="/qinfo">QInfo</Link></li>
          <li>QCommunication</li>
          <li>QComputing</li>
          <li>Education</li>
          <li>Projects</li>
          <li>Facilities</li>
          <li>Support</li>
        </ul>

        <div className="upcoming">
          Upcoming Event <span>▼</span>
        </div>
      </div>

    </div>
  )
}

export default QuantumHeader
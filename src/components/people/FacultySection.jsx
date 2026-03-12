import "./FacultySection.css";

function FacultySection({ facultyData }) {
  return (
    <div className="faculty-section">
      <h2 className="faculty-title">Faculty at CQuICC</h2>

      <div className="faculty-grid">
        {facultyData.map((person, index) => (
          <div className="faculty-card" key={index}>
            <img src={person.image} alt={person.name} />
            <a href={person.link || "#"} className="faculty-name">
              {person.name}
            </a>
            <p className="faculty-dept">{person.department}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FacultySection;
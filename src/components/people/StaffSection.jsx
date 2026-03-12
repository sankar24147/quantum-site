import "./StaffSection.css";

function StaffSection({ staffData }) {
  return (
    <div className="staff-section">
      <div className="staff-grid">
        {staffData.map((person, index) => (
          <div className="staff-card" key={index}>
            <img src={person.image} alt={person.name} />
            <h3 className="staff-name">{person.name}</h3>
            <p className="staff-role">{person.role}</p>
            <p className="staff-email">{person.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StaffSection;
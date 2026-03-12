import "./StudentsSection.css";

function StudentsSection({ studentsData }) {
  return (
    <div className="students-section">
      <div className="students-grid">
        {studentsData.map((student, index) => (
          <div className="student-card" key={index}>
            <img src={student.image} alt={student.name} />

            {student.link ? (
              <a href={student.link} className="student-name">
                {student.name}
              </a>
            ) : (
              <h3 className="student-name-text">{student.name}</h3>
            )}

            <p className="student-role">{student.role}</p>
            <p className="student-email">{student.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentsSection;
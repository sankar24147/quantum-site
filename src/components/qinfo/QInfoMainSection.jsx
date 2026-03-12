import "./QInfoMainSection.css";
import diagram from "../../assets/explanation-img.jpg"

function QInfoMainSection() {
  return (
    <div className="qinfo-wrapper">

      {/* LEFT SIDEBAR */}
      <aside className="qinfo-sidebar">
        <div className="sidebar-group">
          <h3>Resources</h3>
          <ul>
            <li>Online Courses</li>
            <li><a href="#">Publications</a></li>
          </ul>
        </div>

        <div className="sidebar-group">
          <h3>Stakeholders</h3>
          <ul>
            <li>Arul Lakshminarayan</li>
            <li>Prabha Mandayam</li>
            <li>Nicolas Gheeraert</li>
            <li>Pradeep Sarvepalli</li>
            <li>S Lakshmi Bala</li>
            <li>Sunethra Ramanan</li>
          </ul>
        </div>
      </aside>

      {/* RIGHT CONTENT */}
      <main className="qinfo-content">
        <h1>Quantum Information: Theory and Applications</h1>

        <div className="qinfo-diagram">
          <img src={ diagram } alt="Quantum diagram" />
          <p>Topological error correction codes</p>
        </div>
      </main>

    </div>
  );
}

export default QInfoMainSection;
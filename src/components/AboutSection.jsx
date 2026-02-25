import "./AboutSection.css"
import diagram from "../assets/explanation-img.jpg"

function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-content">

        <div className="about-left">
          <h1>About CQuICC</h1>

          <p>
            Indian Institute of Technology Madras is one of the leading globally
            significant institutes of higher technical education, fundamental and
            applied science and research. The field of “Quantum Technology” is one
            of the cutting-edge research areas that IITM seeks to explore and this
            has led to the birth of our new Center for Quantum Information,
            Communication and Computing.
          </p>

          <p>
            The Center is set up with an objective of developing various facets
            of various applications of quantum technologies in the area of secure
            quantum communications, including quantum key delivery, quantum random
            number generation, quantum sensing and metrology, as well as quantum
            computing-related innovations.
          </p>
        </div>

        <div className="about-right">
          <img src={diagram} alt="Quantum Diagram" />
        </div>

      </div>

      <div className="angled-bottom"></div>
    </section>
  )
}

export default AboutSection
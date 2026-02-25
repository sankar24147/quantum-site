import "./PartnersSection.css"

// Import logos
import logo1 from "../assets/partners/logo1.jpg"
import logo2 from "../assets/partners/logo2.jpg"
import logo3 from "../assets/partners/logo3.jpg"
import logo4 from "../assets/partners/logo4.jpg"
import logo5 from "../assets/partners/logo5.jpg"

function PartnersSection() {

  const partners = [
    logo1, logo2, logo3, logo4, logo5
  ]

  return (
    <section className="partners-section">

      <h2>Our Partners</h2>

      <div className="partners-container">
        {partners.map((logo, index) => (
          <div className="partner-card" key={index}>
            <img src={logo} alt={`Partner ${index + 1}`} />
          </div>
        ))}
      </div>

    </section>
  )
}

export default PartnersSection
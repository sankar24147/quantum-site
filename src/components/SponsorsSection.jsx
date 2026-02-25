import "./SponsorsSection.css"
import mphasisLogo from "../assets/sponsor.png"   // your logo image

function SponsorsSection() {
  return (
    <section className="sponsors-section">
      
      <h2>Sponsored By</h2>

      <div className="sponsor-logo">
        <img src={mphasisLogo} alt="Mphasis Logo" />
      </div>

    </section>
  )
}

export default SponsorsSection
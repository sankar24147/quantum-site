import "./FooterSection.css"

function FooterSection() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  return (
    <footer className="footer-section">

      <div className="footer-content">
        <p>
          Copyrights ©{" "}
          <a href="#">
            Center for Quantum Information, Communication and Computing
          </a>{" "}
          SSN
        </p>
      </div>

      <button className="scroll-top-btn" onClick={scrollToTop}>
        ↑
      </button>

    </footer>
  )
}

export default FooterSection
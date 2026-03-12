import "./ImpactSection.css";

function ImpactSection() {
  return (
    <div className="impact-section">
      <div className="impact-container">

        {/* LEFT IMAGE */}
        <div className="impact-image">
          <img src="/images/impact-image.jpg" alt="Impact" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="impact-content">
          <h2>Impact</h2>

          <p>
            Quantum algorithms and applications form the bedrock of
            progress in the Noisy Intermediate Scale Quantum (NISQ)
            computing era, with applications ranging from simulations of
            problems in natural sciences, to uses of quantum machine
            learning and quantum annealing to solve NP-hard problems.
          </p>

          <p>
            Quantum information theory provides us with the security
            proofs for quantum cryptography, making our communication
            systems more secure.
          </p>
        </div>

      </div>
    </div>
  );
}

export default ImpactSection;
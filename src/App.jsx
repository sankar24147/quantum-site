import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import People from "./pages/People";
import QInfo from "./pages/QInfo";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/people" element={<People />} />
        <Route path="/qinfo" element={<QInfo />} />
      </Routes>
    </Router>
  );
}

export default App;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
import Navbar from "./components/navbar";
// import Home from "./pages/Home";
import Home from "./pages/home";
// import Product from "./pages/Product";
import Product from "./pages/product";
// import Service from "./pages/Service";
import Service from "./pages/service";
// import About from "./pages/About";
import About from "./pages/about";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/service" element={<Service />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;

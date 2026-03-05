import ReactDOM from "react-dom/client";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import App from "./App";
import About from "./About";
import Contact from "./Contact";

const root = ReactDOM.createRoot(document.getElementById("root")); 

root.render(
  <Router>
    <Routes>
      <Route path="/" element={<App />} />      
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />
    </Routes>
  </Router>
);

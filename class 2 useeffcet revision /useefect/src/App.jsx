import { Routes, Route } from "react-router-dom";
import Navbar from "./class 3/Navbar";
import Home from "./class 3/Home";
import About from "./class 3/About";
import Contact from "./class 3/Contact";
import Students from "./class 3/Students";
import StudentDetail from "./class 3/StudentDetail";
import NotFound from "./class 3/NotFound";

const App = () => {
  return (
    <div>
      {/* the links live in Navbar, and it stays visible on every page */}
      <Navbar />

      <hr />

      {/* only ONE of these routes renders, the one matching the URL */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/students" element={<Students />} />
        {/* ":id" is a URL parameter, read inside StudentDetail with useParams() */}
        <Route path="/students/:id" element={<StudentDetail />} />
        {/* "*" matches anything else -> 404 page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;

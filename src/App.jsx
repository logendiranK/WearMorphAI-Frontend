import { Routes, Route, useLocation } from "react-router-dom";

/* Components */
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import Home from "./Components/Pages/Home/Home";
import Login from "./Components/Pages/Login/Login";
import Register from "./Components/Pages/Register/Register";
import Profile from "./Components/Profile/Profile";

/* CSS */
import "./index.css";
import "./App.css";

function App() {
  const location = useLocation();
  const isFullWidth =
    location.pathname === "/" || location.pathname === "/profile";

  return (
    <div className="app-container">
      <Navbar />
      <main className={`main-content${isFullWidth ? " main-content--home" : ""}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
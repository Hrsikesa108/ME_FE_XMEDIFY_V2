import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home/Home";
import Search from "./Search/Search";
import MyBookings from "./MyBookings/MyBookings";
import NavBar from "./components/NavBar/NavBar";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="top-strip">
        <div className="container top-strip__inner">
          <span>
            The health and well-being of our patients and their health care
            team will always be our priority, so we follow the best practices
            for cleanliness.
          </span>
        </div>
      </div>

      <NavBar />

      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

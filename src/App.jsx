import "./css/App.css";
import Favorite from "./pages/Favorite";
import Home from "./pages/Home";
import NavBar from "./component/NavBar";
import { MovieProvider } from "./contexts/MovieContext";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Favorite" element={<Favorite />} />
        </Routes>
      </main>
    </MovieProvider>

  );
}

export default App;

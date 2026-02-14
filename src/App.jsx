import "./App.css";
import Favorites from "./favorites/Favorites";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import "./css/App.css"


function App() {
  return (
    <>

    <div>
      <NavBar />
    </div>
        <main className="main-content">

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorite" element={<Favorites />} />
        </Routes>
        </main>
    
   
    </>
  );
}

export default App;

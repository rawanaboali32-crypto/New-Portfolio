import { useState } from "react";
import "./App.css";
import LoadingScreen from "./components/LoadingScreen";
import "./index.css";
import MyNavbar from "./components/MyNavbar";
import MobileMenu from "./components/MobileMenu";
import Home from "./components/sections/Home";
import About from "./components/sections/About";
import Projects from "./components/Projects";
import Contact from "./components/sections/Contact";

function App() {
  const [IsLoading, setIsLoading] = useState("");
   const [menuOpen, setMenuOpen] = useState("");
  return (
    <div>
      {!IsLoading && <LoadingScreen onComplete={() => setIsLoading(true)} />}{" "}
      {""}
      <div
        className={`min-h-screen transition-opacity duration-700 ${
          IsLoading ? "opacity-100" : "opacity-0"
        } bg-black text-gray-200 `}
      >
       <MyNavbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
       <MobileMenu  menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
       <Home/>
       <About/>
       <Projects/>
       <Contact/>
      </div>
    </div>
  );
}

export default App;

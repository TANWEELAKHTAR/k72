import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Agency from "./Pages/Agency";
import Project from "./Pages/Project";

export default function App() {
  return (
    <div className="w-full h-full relative">
      <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/project" element={<Project/>}/>
      <Route path="/agency" element={<Agency/>}/>
    </Routes>
    </div>
  )
}
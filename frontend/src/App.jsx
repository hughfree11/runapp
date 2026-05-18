import { BrowserRouter, Routes, Route } from "react-router-dom";
import Record from "./pages/Record.jsx";
import Profile from "./pages/Profile.jsx";
import Login from "./pages/Login.jsx";
import Feed from "./pages/Feed.jsx";
import Navbar from "./components/Navbar.jsx"


export default function App() {
  return (
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path = "/record" element = {<Record/>} />
          <Route path = "/profile" element = {<Profile/>} />
          <Route path = "/login" element = {<Login/>} />
          <Route path = "/" element = {<Feed/>} />
        </Routes>
      
      
      </BrowserRouter>
  )
}
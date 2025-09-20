import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login"
import RegisterEmp from "./pages/RegisterEmp";
import RegisterUser from "./pages/RegisterUser";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} /> 
        <Route path="/login" element={<Login />} />  
        <Route path="/RegisterEmp" element={<RegisterEmp />} /> 
        <Route path="/RegisterUser" element={<RegisterUser />} /> 
      </Routes>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Loginpage";
import Home from "./pages/Homepage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
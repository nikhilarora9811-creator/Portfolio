import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CVPage from "./pages/CVPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CVPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
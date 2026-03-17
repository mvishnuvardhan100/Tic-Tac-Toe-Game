import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { Play } from "./pages/Play"

function App() {
  return (
    <BrowserRouter>
     <Routes>
      <Route path="/play" element={<Play />} /> 
      <Route path="/" element={<Home />} /> 
     </Routes>
    </BrowserRouter>
  )
}

export default App

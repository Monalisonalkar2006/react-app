import "./App.css";
import About from './components/About';
import Navbar from "./components/Navbar";
import TextFrom from "./components/TextFrom";
import Alert from "./components/Alert";
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>   {/* ✅ wrap the entire app */}
      <Navbar title="Herry" about="About Us" />
      <Alert alert="Alert showing " />

      <Routes>
        <Route path="/" element={<TextFrom title="Enter the Text to analyze below " />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

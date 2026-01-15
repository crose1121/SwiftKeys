import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Landing from "../../components/Landing";
import Docs from "./pages/Docs";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> <Link to="/docs">Docs</Link>
      </nav>
      <Routes>
        <Route path="/docs" element={<Docs />} />
        <Route path="/" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}

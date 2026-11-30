import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "./views/client-public/Home";
import { Detail } from "./views/client-public/Detail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="*" element={<p className="p-6">Page not found.</p>} />
      </Routes>
    </BrowserRouter>
  );
}

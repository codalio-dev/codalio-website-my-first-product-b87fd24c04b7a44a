import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import InXSOverview from "./pages/InXSOverview";
import DragamonOverview from "./pages/DragamonOverview";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
      <Route path="/in-x-s" element={<InXSOverview />} />
      <Route path="/dragamon" element={<DragamonOverview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

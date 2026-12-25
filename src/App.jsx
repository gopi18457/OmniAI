import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import TextAI from "./pages/TextAI";
import ImageAI from "./pages/ImageAI";
import History from "./pages/History";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

import AppLayout from "./components/layout/AppLayout";




function App() {
  return (
    <BrowserRouter>
    
      
      <Routes >
         <Route path="/" element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/text-ai" element={<TextAI />} />
        <Route path="/image-ai" element={<ImageAI />} />
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      

    </BrowserRouter>
  );
}

export default App;
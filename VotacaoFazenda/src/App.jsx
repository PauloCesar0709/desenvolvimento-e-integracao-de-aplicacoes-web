import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Resultado from "./pages/Resultado";
import Votacao from "./pages/Votacao";
import './App.css';

export default function App(){
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/votacao" element={<Votacao />} />
                <Route path="/resultado" element={<Resultado />} />
            </Routes>
        </BrowserRouter>
    );
}
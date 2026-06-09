import { Routes, Route } from "react-router-dom";
import Synopsis from "./Synopsis";

export default function NavRoutes() {
    return <Routes>
        <Route path="/" element={<Synopsis/>}/>
    </Routes>
}
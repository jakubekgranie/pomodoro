import { Routes, Route } from "react-router-dom";
import Synopsis from "./Synopsis";
import GetStarted from "./GetStarted";

export default function NavRoutes() {
    return <Routes>
        <Route path="/" element={<Synopsis/>}/>
        <Route path="/get-started" element={<GetStarted/>}/>
    </Routes>
}
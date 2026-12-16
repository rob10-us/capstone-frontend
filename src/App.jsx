import { Route, Routes } from "react-router";
import Layout from "./layout/Layout";
import Login from "./auth/Login";
import Register from "./auth/Register";
import CaravanSetup from "./caravans/CaravanSetup.jsx";
import TitleScreen from "./start/TitleScreen.jsx";
import Journey from "./journey/Journey.jsx";
import LoadCaravans from "./caravans/LoadCaravans.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<TitleScreen />} />
        <Route path="/setup" element={<CaravanSetup />} />
        <Route path="/journey/:id" element={<Journey />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/load" element={<LoadCaravans />} />
      </Route>
    </Routes>
  );
}

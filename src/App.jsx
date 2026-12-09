import { Route, Routes } from "react-router";
import Layout from "./layout/Layout";
import Login from "./auth/Login";
import Register from "./auth/Register";
import CaravanSetup from "./caravans/CaravanSetup.jsx";
import TitleScreen from "./start/TitleScreen.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<TitleScreen />} />
        <Route path="/setup" element={<CaravanSetup />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Route>
    </Routes>
  );
}

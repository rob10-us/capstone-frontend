import { useState } from "react";
import { Outlet } from "react-router";
import Navbar from "./Navbar";

export default function Layout() {
  const [navbarProgressScene, setNavbarProgressScene] = useState(null);

  return (
    <>
      <Navbar navbarProgressScene={navbarProgressScene} />

      <main>
        <Outlet context={{ setNavbarProgressScene }} />
      </main>
    </>
  );
}

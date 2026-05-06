// ========== React & Router ==========
import React from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";

// ========== Components ==========
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

// ========== Data ==========
import data from "../../data/posts.json";

/**
 * Layout Component - wraps all pages with Navbar, Footer, and ScrollRestoration
 * @returns {JSX.Element}
 */
export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="pt-20 -z-10">
        {/* Outlet renders the matched child route */}
        <Outlet context={data} />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}
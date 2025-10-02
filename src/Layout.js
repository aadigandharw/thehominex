// Layout.jsx
import React from "react";
import Header from "./Component/Header/Header";

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      {/* main wrapper me padding-top = header height */}
      <main style={{ paddingTop: "70px" }}>
        {children}
      </main>
    </>
  );
};

export default Layout;

import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
// import ScrollToTop from "../../helpers/ScrollToTop";
// import MainLoader from "../main-loader";

const Layout = () => {
  return (
    // <Suspense fallback={<MainLoader />}>
    <Suspense>
      {/* <ScrollToTop /> */}
      <Outlet />
    </Suspense>
  );
};

export default Layout;

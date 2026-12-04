import React from "react";
import PathConstants from "./pathConstants";

const HomePage = React.lazy(() => import("../pages/home"));
const Register = React.lazy(() => import("../pages/register"));
const routes = [
  { path: PathConstants.HOME, element: <HomePage /> },
  {
    path: PathConstants.REGISTER,
    element: <Register />,
  },
];
export default routes;

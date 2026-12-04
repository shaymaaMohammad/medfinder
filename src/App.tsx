import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import routes from "./routes";
import Layout from "./components/layout";

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <h2>not page</h2>,
    children: routes,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

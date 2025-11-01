import { createBrowserRouter } from "react-router";
import Home from "../pages/Root/Home";
import Root from "../layouts/Root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
]);

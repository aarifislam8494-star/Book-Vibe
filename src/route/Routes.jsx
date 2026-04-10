import { createBrowserRouter } from "react-router";
import Homepage from "../pages/homepage/Homepage";
import Books from "../pages/Books/Books";
import MainLayout from "../layout/mainlayout";
import ErrorPage from "../pages/ErrorPage/Errorpage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        element: <Homepage />
      },
      {
        path: "/Books",
        element: <Books />,
      }
    ],
    errorElement: <ErrorPage />
    
  },
]);
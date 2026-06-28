import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

const App = lazy(() => import("./App.jsx"));
const GuestDashboard = lazy(
  () => import("./GuestDashboard/GuestDashboard.jsx"),
);
const UserDashboard = lazy(() => import("./HomePage/UserDashboard.jsx"));
const ContactPage = lazy(() => import("./ContactPage/ContactPage.jsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/home" replace />,
  },
  {
    path: "/home",
    element: <App />,
  },
  {
    path: "/guestdashboard",
    element: <GuestDashboard />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "/user-dashboard",
    element: <UserDashboard />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Suspense fallback={<div className="p-4 text-center">Loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  </StrictMode>,
);

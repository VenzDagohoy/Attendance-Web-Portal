import { createBrowserRouter, Navigate } from "react-router";
import { Auth } from "./pages/Auth";
import { StudentPortal } from "./pages/StudentPortal";
import { ProfessorLayout } from "./layouts/ProfessorLayout";
import { ProfessorDashboard } from "./pages/ProfessorDashboard";
import { ClassList } from "./pages/ClassList";
import { Reports } from "./pages/Reports";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Auth,
  },
  {
    path: "/student",
    Component: StudentPortal,
  },
  {
    path: "/professor",
    element: <Navigate to="/dashboard" replace />
  },
  {
    Component: ProfessorLayout,
    children: [
      {
        path: "dashboard",
        Component: ProfessorDashboard
      },
      {
        path: "classes",
        Component: ClassList
      },
      {
        path: "reports",
        Component: Reports
      }
    ]
  }
]);

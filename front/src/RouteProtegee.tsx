import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { jeton } from "./auth";

export default function RouteProtegee({ children }: { children: ReactNode }) {
  if (!jeton()) return <Navigate to="/connexion" replace />;
  return children;
}

import { createBrowserRouter } from "react-router";
import { LandingPage } from "./components/landing-page";
import { MainApp } from "./components/main-app";
import { TransactionView } from "./components/transaction-view";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/app",
    Component: MainApp,
  },
  {
    path: "/transaction/:hash",
    Component: TransactionView,
  },
]);

import React from "react";
import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Devices } from "./pages/Devices";
import { Lighting } from "./pages/Lighting";
import { Security } from "./pages/Security";
import { Settings } from "./pages/Settings";
import { HomeProvider } from "./context/HomeContext";

const Root = () => (
  <HomeProvider>
    <Layout />
  </HomeProvider>
);

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "devices", Component: Devices },
      { path: "lighting", Component: Lighting },
      { path: "security", Component: Security },
      { path: "settings", Component: Settings },
    ],
  },
]);

import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { ConfigProvider } from "@/features/configurator/ConfigContext";
import { ConfiguratorProvider } from "@/features/configurator/ConfiguratorContext";

/**
 * App composition root: global state providers wrap the router so every route
 * reads from the same configuration store.
 *
 * `ConfigProvider` holds the active design preferences. `ConfiguratorProvider`
 * keeps project metadata and explicit saved snapshots in React memory for the
 * lifetime of the browser tab.
 */
export default function App() {
  return (
    <ConfigProvider>
      <ConfiguratorProvider>
        <RouterProvider router={router} />
      </ConfiguratorProvider>
    </ConfigProvider>
  );
}

import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { ConfigProvider } from "@/features/configurator/ConfigContext";
import { ConfiguratorProvider } from "@/features/configurator/ConfiguratorContext";

/**
 * App composition root: global state providers wrap the router so every route
 * reads from the same configuration store.
 *
 * `ConfigProvider` holds the design preference configuration itself — client,
 * components, variants, comments, progress — and persists it to localStorage.
 * `ConfiguratorProvider` is the earlier draft/completed shell the current pages
 * still render from; its screens move over to `useConfig` as each one is built.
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

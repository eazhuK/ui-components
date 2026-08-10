import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { ConfiguratorProvider } from "@/features/configurator/ConfiguratorContext";

/**
 * App composition root: global state provider wraps the router so every route
 * reads from the same in-memory configuration store.
 */
export default function App() {
  return (
    <ConfiguratorProvider>
      <RouterProvider router={router} />
    </ConfiguratorProvider>
  );
}

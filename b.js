import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import RootLayout from "./layouts/rootLayout";
import Home from "./pages/Home";
import Hooks from "./pages/Hooks";
import UseFormMui from "./pages/useFormMui";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index element={<Home />} />
      <Route path="hooks" element={<Hooks />} />
      <Route path="form" element={<UseFormMui />} />
    </Route>,
  ),
);

export default function App() {
  return <RouterProvider router={router} />;
}

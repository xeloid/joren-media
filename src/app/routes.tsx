import { createBrowserRouter } from "react-router";
import { Root } from "./components/layout/Root";
import { HomePage } from "./pages/home/HomePage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { CollectionDetailPage } from "./pages/CollectionDetailPage";
//import { StorePage } from "./pages/StorePage";
import { ContactPage } from "./pages/ContactPage";
import { MyStoryPage } from "./pages/MyStoryPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "collections", Component: CollectionsPage },
      { path: "collections/:slug", Component: CollectionDetailPage },
      //{ path: "store", Component: StorePage },
      { path: "contact", Component: ContactPage },
      { path: "story", Component: MyStoryPage },
    ],
  },
]);

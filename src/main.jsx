import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import SongPage from "./pages/SongPage";
import { SongsProvider } from "./state/songs";
import { NotesProvider } from "./state/notes";
import "./index.css";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "songs/:id", element: <SongPage /> }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SongsProvider>
      <NotesProvider>
       <RouterProvider router={router} />
      </NotesProvider>
    </SongsProvider>
  </React.StrictMode>
);
import React from "react";
import { VideoProvider } from "./components.jsx";
import { useSiteMotion } from "./motion.jsx";
export default function App({ Page }) {
  useSiteMotion();
  return (
    <VideoProvider>
      <Page />
    </VideoProvider>
  );
}

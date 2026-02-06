// components/MolStarClient.tsx
"use client";

import dynamic from "next/dynamic";

const MolStarViewer = dynamic(
  () => import("./MolStarViewer"),
  { ssr: false }
);

export default function MolStarClient() {
  return <MolStarViewer />;
}

// app/page.tsx
import MolStarClient from "@/components/MolStarClient";

export default function Page() {
  return (
    <main style={{ padding: 20 }}>
      <h1>Mol* Viewer</h1>
      <MolStarClient />
    </main>
  );
}

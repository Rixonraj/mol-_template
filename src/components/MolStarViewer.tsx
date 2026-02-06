"use client";

import { useEffect, useRef } from "react";

export default function MolStarViewer() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let viewer: any;
        let destroyed = false;
        let objectUrl: string | null = null;

        const loadMolStar = () =>
            new Promise<void>((resolve) => {
                if ((window as any).molstar) {
                    resolve();
                    return;
                }

                const script = document.createElement("script");
                script.src = "/molstar/molstar.js";
                script.async = true;
                script.onload = () => resolve();
                document.body.appendChild(script);
            });

        const init = async () => {
            if (!containerRef.current) return;

            await loadMolStar();
            if (destroyed) return;

            const molstar = (window as any).molstar;
            if (!molstar?.Viewer?.create) {
                console.error("Mol* Viewer factory not found");
                return;
            }

            // 1️⃣ Create viewer
            viewer = await molstar.Viewer.create(containerRef.current, {
                // layoutIsExpanded: true,
                // layoutShowControls: true,
                // layoutShowLeftPanel: true,
                layoutIsExpanded: false,
                layoutShowControls: false,
                layoutShowSequence: false,
                layoutShowLeftPanel: false,
                layoutShowLog: false,
            });

            // 2️⃣ Wait for full init (VERY IMPORTANT)
            await new Promise(requestAnimationFrame);
            await new Promise(requestAnimationFrame);
            if (destroyed) return;

            // ✅ REAL, SAFE PDB DATA
            const pdbData = `
HEADER    TEST STRUCTURE
ATOM      1  N   ALA A   1       8.316  21.206   4.784  1.00 20.00           N
ATOM      2  CA  ALA A   1       9.722  21.504   4.483  1.00 20.00           C
ATOM      3  C   ALA A   1      10.354  20.312   3.736  1.00 20.00           C
ATOM      4  O   ALA A   1      10.065  19.146   4.033  1.00 20.00           O
ATOM      5  CB  ALA A   1      10.458  21.939   5.759  1.00 20.00           C
ATOM      6  N   GLY A   2      11.206  20.614   2.784  1.00 20.00           N
ATOM      7  CA  GLY A   2      11.916  19.574   2.034  1.00 20.00           C
ATOM      8  C   GLY A   2      13.316  19.974   1.634  1.00 20.00           C
ATOM      9  O   GLY A   2      13.716  21.134   1.734  1.00 20.00           O
TER
END
`;

            // 3️⃣ Convert to Blob → URL (THIS IS THE KEY)
            const blob = new Blob([pdbData], { type: "text/plain" });
            objectUrl = URL.createObjectURL(blob);

            // 4️⃣ Load via URL (stable code path)
            await viewer.loadStructureFromUrl(objectUrl, "pdb");
        };

        init();

        return () => {
            destroyed = true;
            if (objectUrl) URL.revokeObjectURL(objectUrl);
            viewer?.dispose?.();
        };
    }, []);

    return (
        <>
            <link rel="stylesheet" href="/molstar/molstar.css" />
            <div
                ref={containerRef}
                style={{ width: "100%", height: "600px" }}
            />
        </>
    );
}

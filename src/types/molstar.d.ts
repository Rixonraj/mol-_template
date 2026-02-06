declare module "molstar/build/viewer/molstar" {
  const MolStar: {
    Viewer: new (
      element: HTMLElement,
      options?: Record<string, any>
    ) => {
      loadStructureFromData(
        data: string | ArrayBuffer,
        format: string
      ): Promise<void>;
      dispose(): void;
    };
  };

  export default MolStar;
}

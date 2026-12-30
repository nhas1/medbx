import { PreloaderSurface } from "./components/PreloaderOverlay";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[90]">
      <PreloaderSurface />
    </div>
  );
}

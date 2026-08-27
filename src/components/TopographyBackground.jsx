export default function TopographyBackground() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
      {/* Topographic Contour Pattern */}
      <div 
        className="absolute inset-0 bg-slate-900 opacity-7 dark:bg-slate-100 dark:opacity-7" 
        style={{ 
          maskImage: "url('/topography.svg')", 
          WebkitMaskImage: "url('/topography.svg')",
          maskSize: "600px",
          WebkitMaskSize: "600px",
          maskRepeat: "repeat",
          WebkitMaskRepeat: "repeat"
        }} 
      />


    </div>
  );
}

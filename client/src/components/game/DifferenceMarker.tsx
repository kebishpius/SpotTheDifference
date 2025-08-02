interface DifferenceMarkerProps {
  x: number;
  y: number;
  radius: number;
  found: boolean;
}

export default function DifferenceMarker({ x, y, radius, found }: DifferenceMarkerProps) {
  if (!found) return null;

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: x - radius,
        top: y - radius,
        width: radius * 2,
        height: radius * 2,
      }}
    >
      <div className="w-full h-full border-4 border-green-500 rounded-full bg-green-200 bg-opacity-30 animate-pulse">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-green-600 font-bold text-xl">✓</span>
        </div>
      </div>
    </div>
  );
}

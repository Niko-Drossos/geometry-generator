import { useState, useCallback, useRef } from 'react';
import { Controls } from './components/Controls';
import { GeometryCanvas } from './components/GeometryCanvas';
import type { SkipConfig } from './types';
import './App.css';

function clampSkipValue(value: number, sides: number): number {
  const max = Math.max(1, sides - 1);
  return Math.min(max, Math.max(1, value));
}

const DEFAULT_EXPORT_BG = '#ffffff';

function App() {
  const [sides, setSides] = useState(5);
  const [skips, setSkips] = useState<SkipConfig[]>([{ value: 2 }]);
  const [exportIncludeBackground, setExportIncludeBackground] = useState(false);
  const [exportBackgroundColor, setExportBackgroundColor] = useState(DEFAULT_EXPORT_BG);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const onSidesChange = useCallback((newSides: number) => {
    setSides(newSides);
    setSkips((prev) =>
      prev.map((s) => ({ ...s, value: clampSkipValue(s.value, newSides) }))
    );
  }, []);

  const onExport = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `geometry-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  }, []);

  return (
    <div className="app">
      <Controls
        sides={sides}
        onSidesChange={onSidesChange}
        skips={skips}
        onSkipsChange={setSkips}
        onExport={onExport}
        exportIncludeBackground={exportIncludeBackground}
        onExportIncludeBackgroundChange={setExportIncludeBackground}
        exportBackgroundColor={exportBackgroundColor}
        onExportBackgroundColorChange={setExportBackgroundColor}
      />
      <main className="canvas-wrapper">
        <GeometryCanvas
          sides={sides}
          skips={skips}
          canvasRef={canvasRef}
          showBackground={exportIncludeBackground}
          backgroundColor={exportBackgroundColor}
        />
      </main>
    </div>
  );
}

export default App;

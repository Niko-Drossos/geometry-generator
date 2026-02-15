import { DEFAULT_SKIP_COLORS, getSkipDisplayColor } from '../constants';
import type { SkipConfig } from '../types';

const SIDES_MIN = 3;
const SIDES_MAX = 24;

interface ControlsProps {
  sides: number;
  onSidesChange: (value: number) => void;
  skips: SkipConfig[];
  onSkipsChange: (skips: SkipConfig[]) => void;
  onExport: () => void;
  exportIncludeBackground: boolean;
  onExportIncludeBackgroundChange: (value: boolean) => void;
  exportBackgroundColor: string;
  onExportBackgroundColorChange: (value: string) => void;
}

export function Controls({
  sides,
  onSidesChange,
  skips,
  onSkipsChange,
  onExport,
  exportIncludeBackground,
  onExportIncludeBackgroundChange,
  exportBackgroundColor,
  onExportBackgroundColorChange,
}: ControlsProps) {
  const maxSkip = Math.max(1, sides - 1);

  const addSkip = () => {
    const nextIndex = skips.length;
    const color = DEFAULT_SKIP_COLORS[nextIndex % DEFAULT_SKIP_COLORS.length];
    onSkipsChange([...skips, { value: Math.min(2, maxSkip), color }]);
  };

  const updateSkip = (index: number, updates: Partial<SkipConfig>) => {
    const next = [...skips];
    next[index] = { ...next[index], ...updates };
    onSkipsChange(next);
  };

  const removeSkip = (index: number) => {
    onSkipsChange(skips.filter((_, i) => i !== index));
  };

  return (
    <aside className="controls">
      <section className="controls-section">
        <label>
          <span className="controls-label">Sides</span>
          <div className="controls-slider-row">
            <input
              type="range"
              min={SIDES_MIN}
              max={SIDES_MAX}
              value={sides}
              onChange={(e) => onSidesChange(Number(e.target.value))}
              aria-label="Number of polygon sides"
            />
            <span className="controls-value">{sides}</span>
          </div>
        </label>
      </section>

      <section className="controls-section">
        <div className="controls-section-header">
          <h2 className="controls-heading">Skips</h2>
          <button type="button" onClick={addSkip} className="controls-add">
            Add skip
          </button>
        </div>
        {skips.length === 0 ? (
          <p className="controls-empty">Add a skip to draw lines between vertices.</p>
        ) : (
          <ul className="controls-skip-list">
            {skips.map((skip, index) => (
              <li key={index} className="controls-skip-item">
                <div className="controls-slider-row">
                  <input
                    type="range"
                    min={1}
                    max={maxSkip}
                    value={Math.min(skip.value, maxSkip)}
                    onChange={(e) =>
                      updateSkip(index, { value: Number(e.target.value) })
                    }
                    aria-label={`Skip ${index + 1} value`}
                  />
                  <span className="controls-value">
                    {Math.min(skip.value, maxSkip)}
                  </span>
                </div>
                <div className="controls-skip-actions">
                  <input
                    type="color"
                    value={getSkipDisplayColor(index, skip)}
                    onChange={(e) => updateSkip(index, { color: e.target.value })}
                    aria-label={`Skip ${index + 1} color`}
                    className="controls-color"
                  />
                  <button
                    type="button"
                    onClick={() => removeSkip(index)}
                    className="controls-remove"
                    aria-label={`Remove skip ${index + 1}`}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="controls-section">
        <h2 className="controls-heading">Export</h2>
        <label className="controls-checkbox">
          <input
            type="checkbox"
            checked={exportIncludeBackground}
            onChange={(e) => onExportIncludeBackgroundChange(e.target.checked)}
            aria-label="Include background in export"
          />
          <span>Include background</span>
        </label>
        {exportIncludeBackground && (
          <label className="controls-export-bg-row">
            <span className="controls-label">Background color</span>
            <input
              type="color"
              value={exportBackgroundColor}
              onChange={(e) => onExportBackgroundColorChange(e.target.value)}
              aria-label="Export background color"
              className="controls-color"
            />
          </label>
        )}
        <button type="button" onClick={onExport} className="controls-export">
          Export image
        </button>
      </section>
    </aside>
  );
}

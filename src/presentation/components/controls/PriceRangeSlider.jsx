import { useEffect, useRef, useState } from 'react';

export function PriceRangeSlider({ min, max, step = 1, value, onChange }) {
  const trackRef = useRef(null);
  const [dragging, setDragging] = useState(null); // 'min' | 'max' | null

  const pct = (v) => ((v - min) / Math.max(1, max - min)) * 100;

  useEffect(() => {
    function onMove(e) {
      if (!dragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const rect = trackRef.current.getBoundingClientRect();
      let p = (clientX - rect.left) / rect.width;
      p = Math.max(0, Math.min(1, p));
      const raw = min + Math.round((p * (max - min)) / step) * step;
      if (dragging === 'min') {
        const next = Math.min(raw, value.max);
        onChange({ min: next, max: value.max });
      } else {
        const next = Math.max(raw, value.min);
        onChange({ min: value.min, max: next });
      }
    }

    function onUp() {
      setDragging(null);
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);
    };
  }, [dragging, min, max, step, value, onChange]);

  const minPct = pct(value.min);
  const maxPct = pct(value.max);

  return (
    <div className="range-slider">
      <div className="range-slider__track" ref={trackRef} aria-hidden="true">
        <div className="range-slider__fill" style={{ left: `${minPct}%`, width: `${Math.max(0, maxPct - minPct)}%` }} />
        <div className="range-slider__ticks" aria-hidden="true">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="range-slider__tick" style={{ left: `${(i / 8) * 100}%` }} />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="range-slider__thumb range-slider__thumb--min"
        style={{ left: `${minPct}%` }}
        onMouseDown={() => setDragging('min')}
        onTouchStart={() => setDragging('min')}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange({ min: Math.max(min, value.min - step), max: value.max });
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange({ min: Math.min(value.min + step, value.max), max: value.max });
        }}
        aria-label="Мінімальна ціна"
      />

      <button
        type="button"
        className="range-slider__thumb range-slider__thumb--max"
        style={{ left: `${maxPct}%` }}
        onMouseDown={() => setDragging('max')}
        onTouchStart={() => setDragging('max')}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange({ min: value.min, max: Math.max(value.min, value.max - step) });
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange({ min: value.min, max: Math.min(max, value.max + step) });
        }}
        aria-label="Максимальна ціна"
      />
    </div>
  );
}

export default PriceRangeSlider;

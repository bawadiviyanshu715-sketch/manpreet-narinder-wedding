import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { weddingData, type ScratchSeal } from '../data/wedding';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface ScratchCardProps {
  seal: ScratchSeal;
  index: number;
  revealed: boolean;
  onReveal: (id: string) => void;
}

function drawFoilSurface(
  canvas: HTMLCanvasElement,
  seal: ScratchSeal,
  index: number,
) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(220, Math.round(rect.width || 240));
  const height = Math.max(180, Math.round(rect.height || 190));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = 'source-over';

  // Luminous brushed champagne-gold foil base with warm radial highlight
  const grad = ctx.createRadialGradient(
    width * 0.3,
    height * 0.25,
    width * 0.08,
    width * 0.55,
    height * 0.65,
    width * 0.9,
  );
  grad.addColorStop(0, '#f3dfab');
  grad.addColorStop(0.55, '#ddb462');
  grad.addColorStop(1, '#ba8833');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle diagonal brushed foil sheen
  ctx.strokeStyle = 'rgba(255, 252, 244, 0.26)';
  ctx.lineWidth = 1;
  for (let x = -height; x < width + height; x += 8) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height, height);
    ctx.stroke();
  }

  // Ornamental circular medallion watermark on foil
  ctx.strokeStyle = 'rgba(83, 24, 35, 0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.36, 0, Math.PI * 2);
  ctx.stroke();

  // Delicate double inner engraved border
  ctx.strokeStyle = 'rgba(101, 31, 44, 0.34)';
  ctx.lineWidth = 1;
  ctx.strokeRect(10, 10, width - 20, height - 20);
  ctx.strokeStyle = 'rgba(255, 250, 238, 0.45)';
  ctx.strokeRect(13, 13, width - 26, height - 26);

  // Seal number & prompt label in deep wine ink
  ctx.fillStyle = '#531823';
  ctx.textAlign = 'center';
  ctx.font = '600 11px Inter, sans-serif';
  ctx.fillText(`SEAL 0${index + 1}`, width / 2, height / 2 - 22);

  ctx.fillStyle = '#3b1119';
  ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(seal.foilTitle, width / 2, height / 2 + 5);

  ctx.fillStyle = '#531823';
  ctx.font = '500 12px Inter, sans-serif';
  ctx.fillText('Scratch here to reveal', width / 2, height / 2 + 29);
}

function ScratchCard({ seal, index, revealed, onReveal }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const moveCounterRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    drawFoilSurface(canvas, seal, index);

    const handleResize = () => {
      if (!revealed && canvasRef.current) {
        drawFoilSurface(canvasRef.current, seal, index);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [revealed, seal, index]);

  const computeClearedRatio = useCallback((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;
    const { width, height } = canvas;
    if (!width || !height) return 0;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    // Sample every 16th pixel for fast, smooth checking
    for (let i = 3; i < data.length; i += 64) {
      total += 1;
      if (data[i] < 64) cleared += 1;
    }
    return total > 0 ? cleared / total : 0;
  }, []);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || revealed) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 46;

      ctx.beginPath();
      if (lastPointRef.current) {
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      } else {
        ctx.moveTo(x - 0.1, y - 0.1);
      }
      ctx.lineTo(x, y);
      ctx.stroke();

      lastPointRef.current = { x, y };
      moveCounterRef.current += 1;

      if (moveCounterRef.current % 5 === 0) {
        if (computeClearedRatio(canvas) >= 0.3) {
          drawingRef.current = false;
          onReveal(seal.id);
        }
      }
    },
    [computeClearedRatio, onReveal, revealed, seal.id],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.preventDefault();
    drawingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const finishStroke = () => {
    if (!drawingRef.current || revealed) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    const canvas = canvasRef.current;
    if (canvas && computeClearedRatio(canvas) >= 0.28) {
      onReveal(seal.id);
    }
  };

  return (
    <article
      className={`scratch-card ${revealed ? 'is-revealed' : ''}`.trim()}
    >
      <div className="scratch-card__stage">
        <div
          className="scratch-card__underlay"
          aria-hidden={!revealed}
        >
          <span className="scratch-card__eyebrow">{seal.revealLabel}</span>
          <p className="scratch-card__headline">{seal.revealValue}</p>
          <p className="scratch-card__sub">{seal.revealSubtext}</p>
        </div>

        {!revealed && (
          <canvas
            ref={canvasRef}
            className="scratch-card__canvas"
            aria-label={`Foil scratch card: ${seal.foilTitle}. Drag to scratch or use the reveal button below.`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishStroke}
            onPointerCancel={finishStroke}
          />
        )}
      </div>

      <div className="scratch-card__footer">
        {!revealed ? (
          <button
            type="button"
            className="scratch-card__btn"
            onClick={() => onReveal(seal.id)}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>Tap to reveal {seal.foilTitle}</span>
          </button>
        ) : (
          <span className="scratch-card__status">Revealed</span>
        )}
      </div>
    </article>
  );
}

export function ScratchRevealSection() {
  const { scratchSection } = weddingData;
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  const revealOne = useCallback((id: string) => {
    setRevealedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const revealAll = () => {
    const next: Record<string, boolean> = {};
    for (const seal of scratchSection.seals) {
      next[seal.id] = true;
    }
    setRevealedIds(next);
  };

  const resetAll = () => {
    setRevealedIds({});
  };

  const revealedCount = scratchSection.seals.filter(
    (s) => revealedIds[s.id],
  ).length;
  const allRevealed = revealedCount === scratchSection.seals.length;

  return (
    <section
      id="scratch-reveals"
      ref={ref}
      className={`section-block scratch-section reveal-block ${visible ? 'is-visible' : ''}`.trim()}
      aria-labelledby="scratch-heading"
    >
      <div className="container">
        <div className="scratch-header">
          <div className="scratch-header__copy">
            <p className="section-eyebrow">{scratchSection.eyebrow}</p>
            <h2 id="scratch-heading" className="section-title">
              {scratchSection.heading}
            </h2>
            <p className="scratch-subtitle">{scratchSection.subtitle}</p>
          </div>

          <div className="scratch-header__controls">
            <p className="scratch-counter" aria-live="polite">
              {revealedCount} of {scratchSection.seals.length} seals revealed
            </p>
            {!allRevealed ? (
              <button
                type="button"
                className="secondary-pill-btn"
                onClick={revealAll}
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>Reveal All Seals</span>
              </button>
            ) : (
              <button
                type="button"
                className="secondary-pill-btn"
                onClick={resetAll}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Reset Foil</span>
              </button>
            )}
          </div>
        </div>

        <div className="scratch-grid">
          {scratchSection.seals.map((seal, index) => (
            <ScratchCard
              key={seal.id}
              seal={seal}
              index={index}
              revealed={Boolean(revealedIds[seal.id])}
              onReveal={revealOne}
            />
          ))}
        </div>

        {allRevealed && (
          <p className="scratch-complete-banner" role="status">
            {scratchSection.allRevealedMessage}
          </p>
        )}
      </div>
    </section>
  );
}

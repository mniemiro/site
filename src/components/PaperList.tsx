import { useState, useCallback, useRef, useEffect } from 'react';
import Confetti from 'react-confetti';
import { MathJax } from 'better-react-mathjax';

interface Paper {
  title: string;
  subtitle: string;
  description: string;
  date: string;
  link?: string;
  arxiv?: string;
}

interface PaperListProps {
  papers: Paper[];
}

const CONFETTI_HEADROOM = 140;

export const PaperList = ({ papers }: PaperListProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const paperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const confettiTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0, x: 0, y: 0 });

  useEffect(() => {
    if (openIndex !== null && paperRefs.current[openIndex]) {
      const rect = paperRefs.current[openIndex]?.getBoundingClientRect();
      if (rect) {
        setDimensions({
          width: rect.width,
          height: Math.max(window.innerHeight - rect.y, 0) + CONFETTI_HEADROOM,
          x: rect.x,
          y: rect.y - CONFETTI_HEADROOM
        });
      }
    }
  }, [openIndex]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (confettiTimeoutRef.current) {
        clearTimeout(confettiTimeoutRef.current);
      }
    };
  }, []);

  const handleClick = useCallback((index: number) => {
    // Only handle clicks for papers with descriptions
    if (!papers[index].description) return;
    
    if (openIndex !== index) {
      // Clear any existing timeout
      if (confettiTimeoutRef.current) {
        clearTimeout(confettiTimeoutRef.current);
      }
      
      // Force confetti to restart by updating the key
      setConfettiKey(prev => prev + 1);
      setShowConfetti(true);
      
      // Set new timeout
      confettiTimeoutRef.current = setTimeout(() => {
        setShowConfetti(false);
        confettiTimeoutRef.current = null;
      }, 4000);
    }
    setOpenIndex(openIndex === index ? null : index);
  }, [openIndex, papers]);

  return (
    <div className="relative">
      <div className="absolute" style={{ pointerEvents: 'none' }}>
        {showConfetti && (
          <Confetti
            key={confettiKey}
            width={dimensions.width}
            height={dimensions.height}
            recycle={false}
            numberOfPieces={67}
            tweenDuration={400}
            confettiSource={{ x: 0, y: CONFETTI_HEADROOM, w: dimensions.width, h: 0 }}
            gravity={0.4}
            wind={0.007}
            friction={0.9}
            initialVelocityY={{ min: -4, max: -1 }}
            style={{
              position: 'fixed',
              left: dimensions.x,
              top: dimensions.y,
              pointerEvents: 'none',
              zIndex: 50
            }}
            drawShape={function (this: { spawnedAt?: number }, ctx) {
              if (this.spawnedAt == null) this.spawnedAt = performance.now();
              const age = (performance.now() - this.spawnedAt) / 1000;
              ctx.globalAlpha = Math.exp(-Math.max(0, age - 0.4) / 0.55);
              ctx.beginPath();
              ctx.arc(0, 0, 1.67, 0, 2 * Math.PI);
              ctx.fill();
            }}
          />
        )}
      </div>
      <div className="space-y-[38px]">
        {papers.map((paper, index) => (
          <div 
            key={index} 
            className="paper-entry relative"
            ref={el => paperRefs.current[index] = el}
          >
            <div className="flex items-start justify-between gap-x-4">
              <div className="min-w-0">
                <div
                  className={`relative font-bold text-[17.36px] leading-none tracking-[-0.5px] ${paper.description ? "cursor-pointer" : ""}`}
                  onClick={paper.description ? () => handleClick(index) : undefined}
                >
                  {paper.description && (
                    <span className="absolute top-1/2 -left-4 -translate-y-1/2 text-[14.88px] font-normal leading-none tracking-normal">
                      {openIndex === index ? '-' : '+'}
                    </span>
                  )}
                  [{index + 1}] {paper.title}
                </div>
                <div
                  className={`mt-[3px] font-light italic text-[14.88px] leading-none tracking-wide ${paper.description ? "cursor-pointer" : ""}`}
                  onClick={paper.description ? () => handleClick(index) : undefined}
                >
                  {paper.subtitle}
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-y-[8px]">
                {paper.arxiv ? (
                  <a
                    href={paper.arxiv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14.88px] leading-none text-link hover:text-link-hover hover:underline"
                  >
                    [arXiv]
                  </a>
                ) : null}
                {paper.link ? (
                  <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14.88px] leading-none text-link hover:text-link-hover hover:underline"
                  >
                    [pdf]
                  </a>
                ) : null}
                {paper.date ? (
                  <span className="text-[14.88px] leading-none text-muted-foreground opacity-80">
                    {paper.date}
                  </span>
                ) : null}
              </div>
            </div>
            {openIndex === index && paper.description && (
              <div className="pl-4 mt-2 text-[13.64px] leading-[1.45] max-w-[75%]">
                <MathJax dynamic>{paper.description}</MathJax>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}; 
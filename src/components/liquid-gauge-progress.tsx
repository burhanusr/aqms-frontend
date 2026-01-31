import { adjustColorBrightness } from '@/lib/utils';
import { useEffect, useState, useRef } from 'react';

export function LiquidGaugeProgress({
  size = 200,
  value = 0,
  color = '#178BCA',
  maxValue = 300,
}) {
  const [currentValue, setCurrentValue] = useState(0);
  const [animatedFill, setAnimatedFill] = useState(0);
  const [displayColor, setDisplayColor] = useState(color);
  const colorTransitionRef = useRef<number | null>(null);

  const radius = size * 0.5;
  const circleThickness = radius * 0.05;
  const circleFillGap = 0.05 * radius;
  const fillCircleMargin = circleThickness + circleFillGap;
  const fillCircleRadius = radius - fillCircleMargin;

  const minValue = 0;
  const fillPercent = Math.max(minValue, Math.min(maxValue, value)) / maxValue;

  const waveHeight = fillCircleRadius * 0.1;
  const waveCount = 1;
  const waveRiseTime = 1000;
  const colorTransitionTime = 1000;

  // Smooth color transition
  useEffect(() => {
    const startColor = displayColor;
    const targetColor = color;

    if (startColor === targetColor) return;

    const startTime = Date.now();

    // Parse hex colors to RGB
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
          }
        : { r: 0, g: 0, b: 0 };
    };

    const rgbToHex = (r: number, g: number, b: number) => {
      return (
        '#' +
        [r, g, b]
          .map((x) => {
            const hex = Math.round(x).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
          })
          .join('')
      );
    };

    const startRgb = hexToRgb(startColor);
    const targetRgb = hexToRgb(targetColor);

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / colorTransitionTime, 1);
      const easeProgress = easeInOutCubic(progress);

      const currentR = startRgb.r + (targetRgb.r - startRgb.r) * easeProgress;
      const currentG = startRgb.g + (targetRgb.g - startRgb.g) * easeProgress;
      const currentB = startRgb.b + (targetRgb.b - startRgb.b) * easeProgress;

      setDisplayColor(rgbToHex(currentR, currentG, currentB));

      if (progress < 1) {
        colorTransitionRef.current = requestAnimationFrame(animate);
      }
    };

    colorTransitionRef.current = requestAnimationFrame(animate);

    return () => {
      if (colorTransitionRef.current) {
        cancelAnimationFrame(colorTransitionRef.current);
      }
    };
  }, [color]);

  useEffect(() => {
    const valueInterval = setInterval(() => {
      setCurrentValue((prev) => {
        if (prev < value) {
          return Math.min(prev + 1, value);
        } else if (prev > value) {
          return Math.max(prev - 1, value);
        }
        clearInterval(valueInterval);
        return prev;
      });
    }, 10);

    return () => clearInterval(valueInterval);
  }, [value]);

  useEffect(() => {
    let animationFrameId: number;
    const startTime = Date.now();
    const startFill = animatedFill;
    const targetFill = fillPercent;
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / waveRiseTime, 1);

      const easeProgress = easeInOutCubic(progress);
      const newFill = startFill + (targetFill - startFill) * easeProgress;

      setAnimatedFill(newFill);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [fillPercent]);

  const fontSize = radius / 2.5;
  const textY = size * 0.5 + fontSize * 0.3;

  const generateWavePath = () => {
    const points = 160;
    const waveWidth = fillCircleRadius * 2;

    let path = `M 0 0`;

    for (let i = 0; i <= points; i++) {
      const t = i / points;
      const x = t * waveWidth;
      const angle = t * Math.PI * 2 * waveCount;
      const y = Math.sin(angle) * waveHeight;
      path += ` L ${x} ${y}`;
    }

    path += `
      L ${waveWidth} ${fillCircleRadius * 3}
      L 0 ${fillCircleRadius * 3}
      Z
    `;

    return path;
  };

  const wavePath = generateWavePath();
  const waveY = fillCircleMargin + fillCircleRadius * 2 * (1 - animatedFill);
  const waveWidth = fillCircleRadius * 2;

  const lighterColor = adjustColorBrightness(displayColor, 20);
  const darkerColor = adjustColorBrightness(displayColor, -20);

  // Unique ID for this gauge instance
  const uniqueId = `${size}-${Date.now()}`;

  return (
    <svg width={size} height={size} style={{ overflow: 'visible' }}>
      <defs>
        <clipPath id={`clip-wave-${uniqueId}`}>
          <circle cx={radius} cy={radius} r={fillCircleRadius} />
        </clipPath>

        <linearGradient
          id={`wave-gradient-${uniqueId}`}
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor={lighterColor} stopOpacity="0.8" />
          <stop offset="100%" stopColor={darkerColor} stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <circle
        cx={radius}
        cy={radius}
        r={radius - circleThickness * 0.5}
        fill="none"
        stroke={displayColor}
        strokeWidth={circleThickness}
      />

      <g clipPath={`url(#clip-wave-${uniqueId})`}>
        <g transform={`translate(0, ${waveY})`}>
          <g className="wave-primary">
            <path d={wavePath} fill={`url(#wave-gradient-${uniqueId})`} />
            <path
              d={wavePath}
              fill={`url(#wave-gradient-${uniqueId})`}
              transform={`translate(${waveWidth}, 0)`}
            />
            <path
              d={wavePath}
              fill={`url(#wave-gradient-${uniqueId})`}
              transform={`translate(${waveWidth * 2}, 0)`}
            />
          </g>
          <g className="wave-secondary">
            <path d={wavePath} fill={displayColor} fillOpacity="0.3" />
            <path
              d={wavePath}
              fill={displayColor}
              fillOpacity="0.3"
              transform={`translate(${waveWidth}, 0)`}
            />
            <path
              d={wavePath}
              fill={displayColor}
              fillOpacity="0.3"
              transform={`translate(${waveWidth * 2}, 0)`}
            />
          </g>
        </g>
      </g>

      <text
        x={radius}
        y={textY}
        textAnchor="middle"
        fontSize={fontSize}
        fontWeight="bold"
        fill={darkerColor}
        style={{ pointerEvents: 'none', zIndex: 10 }}
      >
        {currentValue}
      </text>

      <style>{`
        @keyframes wave-flow {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-${waveWidth}px);
          }
        }

        .wave-primary {
          animation: wave-flow 3s linear infinite;
          will-change: transform;
        }
        
        .wave-secondary {
          animation: wave-flow 4s linear infinite reverse;
          will-change: transform;
        }

        .wave-primary path,
        .wave-secondary path {
          shape-rendering: geometricPrecision;
        }
      `}</style>
    </svg>
  );
}

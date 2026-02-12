import { useCurrentFrame, useVideoConfig, spring, interpolate, AnimatedImage } from "remotion";

// Stonks GIF URL
const STONKS_GIF_URL = "https://media.tenor.com/wjS2sXen8iMAAAAC/stonks-up-stongs.gif";

export const MyComposition = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Spring animation for text entrance (bouncy)
  const textEntrance = spring({
    frame,
    fps,
    config: {
      damping: 8, // Bouncy entrance
      stiffness: 100,
      mass: 1,
    },
    delay: 10, // Start slightly after the video begins
  });

  // Map spring (0-1) to scale values
  const scale = interpolate(textEntrance, [0, 1], [0, 1]);
  const opacity = interpolate(textEntrance, [0, 0.5, 1], [0, 0.8, 1]);
  const translateY = interpolate(textEntrance, [0, 1], [50, 0]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#000",
        overflow: "hidden",
      }}
    >
      {/* Stonks GIF Background */}
      <AnimatedImage
        src={STONKS_GIF_URL}
        width={1280}
        height={720}
        fit="cover"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
      />

      {/* Gradient Overlay - transparent to dark at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "40%",
          background:
            "linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.4) 50%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Animated "$0.00" Text */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: "50%",
          transform: `translateX(-50%) translateY(${translateY}px) scale(${scale})`,
          opacity,
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: 120,
          fontWeight: 900,
          color: "#00FF41",
          textShadow: `
            0 0 10px rgba(0, 255, 65, 0.8),
            0 0 20px rgba(0, 255, 65, 0.6),
            0 0 30px rgba(0, 255, 65, 0.4),
            0 0 40px rgba(0, 255, 65, 0.2),
            0 0 50px rgba(0, 255, 65, 0.1),
            0 4px 6px rgba(0, 0, 0, 0.5)
          `,
          WebkitTextStroke: "2px rgba(0, 200, 50, 0.5)",
          letterSpacing: "-2px",
        }}
      >
        $0.00
      </div>

      {/* Subtitle text */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: 24,
          fontWeight: 600,
          color: "rgba(255, 255, 255, 0.8)",
          textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
          opacity: interpolate(frame, [30, 45], [0, 1]),
        }}
      >
        Free Moltbot Forever
      </div>
    </div>
  );
};

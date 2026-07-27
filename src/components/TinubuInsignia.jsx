import { motion } from "framer-motion";
import { useId } from "react";

/**
 * Neutral app monogram used for small decorative and loading states.
 */
const TinubuInsignia = ({
  size = 40,
  color = "#006B3F",
  secondaryColor = "#C5960C",
  animated = false,
  style = {},
  className = "",
}) => {
  const Wrapper = animated ? motion.svg : "svg";
  const animProps = animated
    ? {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.6, type: "spring" },
      }
    : {};

  const uid = `ins-${useId().replaceAll(":", "")}`;

  return (
    <Wrapper
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      {...animProps}
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={secondaryColor} />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#${uid}-g)`} />
      <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="2" />
      <text x="50" y="61" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="800">OT</text>
    </Wrapper>
  );
};

/**
 * Watermark version — very faint, used as background decoration
 */
export const InsigniaWatermark = ({ opacity = 0.04, size = 200, style = {} }) => (
  <div
    style={{
      position: "absolute",
      pointerEvents: "none",
      zIndex: 0,
      opacity,
      ...style,
    }}
  >
    <TinubuInsignia size={size} color="#006B3F" secondaryColor="#C5960C" />
  </div>
);

/**
 * Small inline badge version
 */
export const InsigniaBadge = ({ size = 24, style = {} }) => (
  <span style={{ display: "inline-flex", alignItems: "center", ...style }}>
    <TinubuInsignia size={size} color="#006B3F" secondaryColor="#C5960C" />
  </span>
);

/**
 * Animated loading spinner.
 */
export const InsigniaSpinner = ({ size = 32, style = {} }) => {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(0,107,63,.2)" strokeWidth="10" />
        <path d="M50 10a40 40 0 0 1 40 40" fill="none" stroke="#C5960C" strokeWidth="10" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur=".9s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  );
};

export default TinubuInsignia;

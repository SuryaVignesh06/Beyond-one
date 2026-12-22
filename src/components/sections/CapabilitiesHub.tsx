import type { CSSProperties } from "react";
import {
  Clapperboard,
  Compass,
  Globe,
  Megaphone,
  Palette,
  PenTool,
  Search,
  Share2,
} from "lucide-react";
import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import styles from "./CapabilitiesHub.module.css";

const NODES = [
  {
    id: "logo",
    label: "Logo design",
    icon: PenTool,
    color: "#7ef0b5",
    x: 118,
    y: 62,
    path: "M118 62 H280 Q296 62 296 78 V202",
    socket: [296, 202] as const,
    delay: "0s",
  },
  {
    id: "identity",
    label: "Visual identity",
    icon: Palette,
    color: "#f5c430",
    x: 340,
    y: 42,
    path: "M340 42 V202",
    socket: [340, 202] as const,
    delay: "-0.7s",
  },
  {
    id: "strategy",
    label: "Brand strategy",
    icon: Compass,
    color: "#60a5fa",
    x: 562,
    y: 62,
    path: "M562 62 H400 Q384 62 384 78 V202",
    socket: [384, 202] as const,
    delay: "-1.3s",
  },
  {
    id: "web",
    label: "Web design & dev",
    icon: Globe,
    color: "#f47722",
    x: 86,
    y: 240,
    path: "M86 240 H274",
    socket: [274, 240] as const,
    delay: "-1.9s",
  },
  {
    id: "social",
    label: "Social content",
    icon: Share2,
    color: "#a78bfa",
    x: 594,
    y: 240,
    path: "M594 240 H406",
    socket: [406, 240] as const,
    delay: "-0.4s",
  },
  {
    id: "seo",
    label: "SEO & search",
    icon: Search,
    color: "#38bdf8",
    x: 118,
    y: 418,
    path: "M118 418 H280 Q296 418 296 402 V278",
    socket: [296, 278] as const,
    delay: "-2.2s",
  },
  {
    id: "video",
    label: "Video direction",
    icon: Clapperboard,
    color: "#fb7185",
    x: 340,
    y: 438,
    path: "M340 438 V278",
    socket: [340, 278] as const,
    delay: "-1.1s",
  },
  {
    id: "campaigns",
    label: "Campaigns & ads",
    icon: Megaphone,
    color: "#4ade80",
    x: 562,
    y: 418,
    path: "M562 418 H400 Q384 418 384 402 V278",
    socket: [384, 278] as const,
    delay: "-1.6s",
  },
] as const;

export function CapabilitiesHub() {
  return (
    <div
      className={styles.hub}
      aria-label="Capabilities connected into Beyond One"
    >
      {/* Ambient pulsing rings behind the central logo */}
      <div className={styles.aura} aria-hidden="true">
        <span />
        <span />
      </div>

      {/* Animated orthogonal circuit connectors feeding into Beyond One */}
      <svg
        className={styles.wires}
        viewBox="0 0 680 480"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {NODES.map((node) => (
          <g key={node.id} style={{ "--c": node.color } as CSSProperties}>
            <path d={node.path} className={styles.rail} />
            <path
              d={node.path}
              pathLength={100}
              className={styles.pulse}
              style={{ animationDelay: node.delay }}
            />
            <circle
              cx={node.socket[0]}
              cy={node.socket[1]}
              r={4}
              className={styles.socket}
              style={{ animationDelay: node.delay }}
            />
          </g>
        ))}
      </svg>

      {/* Central Beyond One emblem receiving every stream */}
      <div className={styles.core}>
        <div className={styles.logoPlate}>
          <Image
            src={BRAND.logoSrc}
            width={BRAND.logoWidth}
            height={BRAND.logoHeight}
            unoptimized
            alt="Beyond One"
            className="studio-mark"
          />
        </div>
        <span className={styles.coreCaption}>One connected studio</span>
      </div>

      {/* Outer discipline nodes */}
      <ul className={styles.nodes}>
        {NODES.map((node) => {
          const Icon = node.icon;
          return (
            <li
              key={node.id}
              className={styles.node}
              style={
                {
                  "--c": node.color,
                  "--x": `${(node.x / 680) * 100}%`,
                  "--y": `${(node.y / 480) * 100}%`,
                } as CSSProperties
              }
            >
              <span className={styles.iconWrap} aria-hidden="true">
                <Icon size={15} strokeWidth={2} />
              </span>
              <span>{node.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

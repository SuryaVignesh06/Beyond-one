import {
  Bookmark,
  Ellipsis,
  Heart,
  MessageCircle,
  Send,
  House,
  Search,
  PlusSquare,
  Clapperboard,
  CircleUserRound,
  Wifi,
  BatteryFull,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import Image from "./SiteImage";
import styles from "./StudioMockup.module.css";

type Visual = "social" | "web" | "campaign" | "identity";

function Print({ id }: { id: number }) {
  return (
    <Image
      alt=""
      src={`/editorial/${id}.webp`}
      width={307}
      height={307}
      unoptimized
    />
  );
}

function Phone({ markEnd = false }: { markEnd?: boolean }) {
  return (
    <div className={styles.phone}>
      <div className={styles.screen}>
        <div className={styles.status}>
          <i />
          <Wifi />
          <BatteryFull />
        </div>
        <div className={styles.feed}>
          Instagram
          <Heart />
          <Send />
        </div>
        <div className={styles.profile}>
          <Print id={6} />
          Beyond One
          <Ellipsis />
        </div>
        <div className={styles.post} data-end={markEnd ? "" : undefined}>
          <Print id={6} />
        </div>
        <div className={styles.tools}>
          <Heart />
          <MessageCircle />
          <Send />
          <Bookmark />
        </div>
        <div className={styles.caption}>
          <b>Beyond One</b> Make your brand impossible to overlook.
        </div>
        <div className={styles.dock}>
          <House />
          <Search />
          <PlusSquare />
          <Clapperboard />
          <CircleUserRound />
        </div>
      </div>
    </div>
  );
}

export function StudioMockup({
  visual,
  markEnd = false,
}: {
  visual: Visual;
  markEnd?: boolean;
}) {
  return (
    <div className={styles.canvas} data-visual={visual} aria-hidden="true">
      {visual === "social" && (
        <>
          <div className={styles.prints}>
            <Print id={9} />
            <Print id={11} />
          </div>
          <Phone markEnd={markEnd} />
        </>
      )}
      {visual === "web" && (
        <div className={styles.browser}>
          <div className={styles.chrome}>
            <i />
            <i />
            <i />
          </div>
          <Image
            alt=""
            width={1280}
            height={856}
            sizes="(max-width: 767px) 92vw, 600px"
            src="/studio/site-preview.webp"
          />
        </div>
      )}
      {visual === "campaign" && (
        <div className={styles.campaign}>
          <Print id={12} />
          <Image
            src="/editorial/coral.webp"
            width={1983}
            height={793}
            sizes="(max-width: 767px) 100vw, 1100px"
            alt=""
          />
          <span className={styles.rings} />
        </div>
      )}
      {visual === "identity" && (
        <div className={styles.identity}>
          <Image
            src={BRAND.logoSrc}
            unoptimized
            className="studio-mark"
            width={BRAND.logoWidth}
            height={BRAND.logoHeight}
            sizes="(max-width:767px) 94vw, 540px"
            alt=""
          />
        </div>
      )}
    </div>
  );
}

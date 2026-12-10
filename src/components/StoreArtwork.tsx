import React from "react";
import { StoreItem } from "../types";

export function AvatarVisual({
  artworkKey,
  customImageUrl,
  alt = "Avatar",
  className = "w-12 h-12",
}: {
  artworkKey?: string;
  customImageUrl?: string;
  alt?: string;
  className?: string;
}) {
  if (customImageUrl) {
    return (
      <img
        src={customImageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`${className} rounded-full object-cover bg-[#0B0714]`}
      />
    );
  }

  switch (artworkKey) {
    case "guy-fawkes":
      return (
        <div className={`${className} rounded-full bg-black border border-white/20 flex items-center justify-center overflow-hidden`}>
          <svg viewBox="0 0 64 64" className="w-[78%] h-[78%]">
            <path d="M16 14C16 8 48 8 48 14L46 42C44 52 38 56 32 56C26 56 20 52 18 42Z" fill="#F4F4F5" />
            <path d="M21 26L28 24M36 24L43 26" stroke="#111" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="25" cy="29" rx="3" ry="1.8" fill="#111" />
            <ellipse cx="39" cy="29" rx="3" ry="1.8" fill="#111" />
            <path d="M19 38C25 41 29 38 32 36C35 38 39 41 45 38" stroke="#111" strokeWidth="2.3" fill="none" strokeLinecap="round" />
            <path d="M29 44L32 52L35 44Z" fill="#111" />
          </svg>
        </div>
      );

    case "anonymous-legion":
      return (
        <div className={`${className} rounded-full bg-[#09090B] border border-white/30 flex items-center justify-center relative overflow-hidden`}>
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <circle cx="32" cy="32" r="28" fill="none" stroke="#E4E4E7" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="32" cy="32" r="22" fill="#141418" stroke="#A1A1AA" strokeWidth="1" />
            <path d="M22 44C22 36 42 36 42 44" fill="#F4F4F5" />
            <circle cx="32" cy="25" r="8" fill="#E4E4E7" />
            <path d="M24 23L32 14L40 23" fill="#09090B" />
            <circle cx="29" cy="26" r="1.3" fill="#09090B" />
            <circle cx="35" cy="26" r="1.3" fill="#09090B" />
          </svg>
        </div>
      );

    case "wolf-darkgpt":
      return (
        <div className={`${className} rounded-full bg-gradient-to-b from-[#2E1065] via-[#1B0B3B] to-[#090414] border border-purple-400/50 flex items-center justify-center overflow-hidden shadow-[0_0_16px_rgba(168,85,247,0.45)]`}>
          <svg viewBox="0 0 64 64" className="w-[86%] h-[86%]">
            <path d="M16 14L24 24L32 18L40 24L48 14L50 34L38 52L32 56L26 52L14 34Z" fill="#E9D5FF" stroke="#7E22CE" strokeWidth="2" />
            <path d="M20 26L28 32L22 35Z" fill="#A855F7" />
            <path d="M44 26L36 32L42 35Z" fill="#A855F7" />
            <circle cx="25" cy="31" r="1.8" fill="#F0ABFC" />
            <circle cx="39" cy="31" r="1.8" fill="#F0ABFC" />
            <path d="M29 42L32 46L35 42Z" fill="#3B0764" />
          </svg>
        </div>
      );

    case "ghost-skull":
      return (
        <div className={`${className} rounded-full bg-gradient-to-br from-[#3B0A1E] via-[#170914] to-[#09090B] border border-rose-500/50 flex items-center justify-center overflow-hidden`}>
          <svg viewBox="0 0 64 64" className="w-[82%] h-[82%]">
            <path d="M18 28C18 17 24 12 32 12C40 12 46 17 46 28L44 42L38 48H26L20 42Z" fill="#27272A" stroke="#F43F5E" strokeWidth="1.8" />
            <path d="M22 27L29 30L24 34Z" fill="#EF4444" />
            <path d="M42 27L35 30L40 34Z" fill="#EF4444" />
            <path d="M26 42H38M29 40V46M32 40V46M35 40V46" stroke="#E4E4E7" strokeWidth="1.6" />
          </svg>
        </div>
      );

    case "matrix-spartan":
      return (
        <div className={`${className} rounded-full bg-gradient-to-b from-[#052E16] to-[#020B06] border border-emerald-400/50 flex items-center justify-center overflow-hidden shadow-[0_0_14px_rgba(52,211,153,0.35)]`}>
          <svg viewBox="0 0 64 64" className="w-[82%] h-[82%]">
            <path d="M32 10L44 20V38L32 54L20 38V20Z" fill="#064E3B" stroke="#34D399" strokeWidth="2" />
            <path d="M24 26H40L36 32H34V46H30V32H28Z" fill="#6EE7B7" />
          </svg>
        </div>
      );

    case "tactical-ghost":
      return (
        <div className={`${className} rounded-full bg-gradient-to-b from-[#1E293B] to-[#09090B] border border-sky-400/40 flex items-center justify-center overflow-hidden`}>
          <svg viewBox="0 0 64 64" className="w-[80%] h-[80%]">
            <circle cx="32" cy="30" r="17" fill="#CBD5E1" />
            <path d="M18 32L28 38L32 34L36 38L46 32L42 50H22Z" fill="#0F172A" />
            <circle cx="25" cy="28" r="3" fill="#0EA5E9" />
            <circle cx="39" cy="28" r="3" fill="#0EA5E9" />
          </svg>
        </div>
      );

    case "eclipse-mask":
      return (
        <div className={`${className} rounded-full bg-gradient-to-b from-[#1E1B4B] to-[#09090B] border border-indigo-300/40 flex items-center justify-center overflow-hidden`}>
          <svg viewBox="0 0 64 64" className="w-[80%] h-[80%]">
            <path d="M32 11L46 22L42 46L32 54L22 46L18 22Z" fill="#312E81" stroke="#C4B5FD" strokeWidth="1.8" />
            <path d="M21 28L30 31L23 34Z" fill="#E9D5FF" />
            <path d="M43 28L34 31L41 34Z" fill="#E9D5FF" />
            <path d="M32 16V48" stroke="#A78BFA" strokeWidth="1.4" opacity="0.7" />
          </svg>
        </div>
      );

    case "fsociety":
      return (
        <div className={`${className} rounded-full bg-gradient-to-b from-[#2E0808] to-[#090505] border border-red-500/50 flex items-center justify-center overflow-hidden`}>
          <svg viewBox="0 0 64 64" className="w-[82%] h-[82%]">
            <circle cx="32" cy="32" r="22" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="4 2" />
            <path d="M22 25H42L39 17H25Z" fill="#DC2626" />
            <circle cx="32" cy="33" r="8" fill="#111" stroke="#F87171" strokeWidth="1.5" />
            <path d="M22 48C22 41 42 41 42 48" fill="#DC2626" />
          </svg>
        </div>
      );

    case "shinobi":
      return (
        <div className={`${className} rounded-full bg-gradient-to-br from-[#27272A] via-[#18181B] to-[#450A0A] border border-orange-400/50 flex items-center justify-center overflow-hidden`}>
          <svg viewBox="0 0 64 64" className="w-[82%] h-[82%]">
            <circle cx="32" cy="28" r="14" fill="#FDBA74" />
            <path d="M16 24H48V30H16Z" fill="#18181B" />
            <path d="M18 33H46V48H18Z" fill="#27272A" />
            <circle cx="26" cy="29" r="2" fill="#EF4444" />
            <circle cx="38" cy="29" r="2" fill="#EF4444" />
          </svg>
        </div>
      );

    case "dragon-seal":
      return (
        <div className={`${className} rounded-full bg-gradient-to-br from-[#451A03] via-[#1C0F04] to-[#09090B] border border-amber-400/60 flex items-center justify-center overflow-hidden shadow-[0_0_14px_rgba(245,158,11,0.35)]`}>
          <svg viewBox="0 0 64 64" className="w-[84%] h-[84%]">
            <circle cx="32" cy="32" r="24" fill="none" stroke="#FBBF24" strokeWidth="2.5" />
            <path d="M20 40C18 28 28 16 40 20C46 22 46 34 38 38C30 42 26 30 34 26" stroke="#F59E0B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <circle cx="38" cy="24" r="2" fill="#FEF3C7" />
          </svg>
        </div>
      );

    case "beast-panther":
      return (
        <img
          src="/assets/aistudio/c09e5c561247e1e24da415c443225b21_175c6697.jpg"
          alt={alt}
          referrerPolicy="no-referrer"
          className={`${className} rounded-full object-cover border border-red-500/60`}
        />
      );

    case "neon-oni":
    default:
      return (
        <div className={`${className} rounded-full bg-gradient-to-b from-[#061830] to-[#020612] border border-sky-400/50 flex items-center justify-center overflow-hidden shadow-[0_0_16px_rgba(56,189,248,0.4)]`}>
          <svg viewBox="0 0 64 64" className="w-[84%] h-[84%]">
            <path d="M18 12L24 22L32 16L40 22L46 12L48 34L32 52L16 34Z" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
            <path d="M22 28L29 31L24 34Z" fill="#7DD3FC" />
            <path d="M42 28L35 31L40 34Z" fill="#7DD3FC" />
            <path d="M25 41L28 45L32 41L36 45L39 41" stroke="#38BDF8" strokeWidth="2" fill="none" />
          </svg>
        </div>
      );
  }
}

export function ProfileFrameRing({
  frameKey,
  customImageUrl,
  sizeClass = "w-14 h-14",
  children,
}: {
  frameKey?: string;
  customImageUrl?: string;
  sizeClass?: string;
  children: React.ReactNode;
}) {
  if (!frameKey || frameKey === "none") {
    return <div className={`relative inline-flex items-center justify-center ${sizeClass}`}>{children}</div>;
  }

  let ringGradient = "from-purple-500 via-fuchsia-500 to-indigo-500";
  let glowShadow = "shadow-[0_0_18px_rgba(168,85,247,0.55)]";
  let crownAccent: string | null = "#C084FC";

  switch (frameKey) {
    case "imperial-dragon":
      ringGradient = "from-amber-400 via-purple-600 to-amber-300";
      glowShadow = "shadow-[0_0_22px_rgba(245,158,11,0.55)]";
      crownAccent = "#FBBF24";
      break;
    case "white-dragon-fire":
      ringGradient = "from-orange-500 via-white to-red-600";
      glowShadow = "shadow-[0_0_22px_rgba(249,115,22,0.55)]";
      crownAccent = "#FB923C";
      break;
    case "white-tiger":
      ringGradient = "from-amber-200 via-slate-100 to-amber-500";
      glowShadow = "shadow-[0_0_18px_rgba(253,224,71,0.45)]";
      crownAccent = "#FDE047";
      break;
    case "naruto-sasuke":
      ringGradient = "from-orange-500 via-amber-400 to-blue-500";
      glowShadow = "shadow-[0_0_20px_rgba(59,130,246,0.55)]";
      crownAccent = "#38BDF8";
      break;
    case "luffy-wano":
      ringGradient = "from-amber-300 via-yellow-600 to-stone-700";
      glowShadow = "shadow-[0_0_18px_rgba(234,179,8,0.45)]";
      crownAccent = "#FACC15";
      break;
    case "samurai-moon":
      ringGradient = "from-rose-600 via-slate-300 to-indigo-900";
      glowShadow = "shadow-[0_0_18px_rgba(225,29,72,0.5)]";
      crownAccent = "#FB7185";
      break;
    case "emerald-dragon":
      ringGradient = "from-emerald-400 via-amber-400 to-teal-600";
      glowShadow = "shadow-[0_0_22px_rgba(16,185,129,0.55)]";
      crownAccent = "#34D399";
      break;
    case "crimson-shadow":
    case "fiery-dragon":
      ringGradient = "from-red-600 via-orange-500 to-rose-700";
      glowShadow = "shadow-[0_0_22px_rgba(239,68,68,0.6)]";
      crownAccent = "#EF4444";
      break;
    case "purple-thorns":
    default:
      ringGradient = "from-fuchsia-500 via-purple-600 to-violet-400";
      glowShadow = "shadow-[0_0_20px_rgba(192,38,211,0.55)]";
      crownAccent = "#E879F9";
      break;
  }

  return (
    <div className={`relative inline-flex items-center justify-center ${sizeClass} shrink-0`}>
      {customImageUrl ? (
        <>
          <div className="relative z-0 w-[68%] h-[68%] rounded-full overflow-hidden flex items-center justify-center">
            {children}
          </div>
          <img
            src={customImageUrl}
            alt="Frame"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-contain rounded-full pointer-events-none z-10 mix-blend-lighten scale-110"
          />
        </>
      ) : (
        <>
          <div
            className={`absolute -inset-1 rounded-full bg-gradient-to-tr ${ringGradient} ${glowShadow} p-[3px] animate-[spin_14s_linear_infinite] opacity-95`}
          >
            <div className="w-full h-full rounded-full bg-[#0D0719]" />
          </div>
          {crownAccent && (
            <svg
              viewBox="0 0 64 64"
              className="absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)] pointer-events-none"
            >
              <path
                d="M12 18L18 8L26 14L32 4L38 14L46 8L52 18"
                fill="none"
                stroke={crownAccent}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
              />
              <circle cx="32" cy="59" r="3" fill={crownAccent} />
            </svg>
          )}
          <div className="relative z-10 w-[84%] h-[84%] rounded-full overflow-hidden flex items-center justify-center">
            {children}
          </div>
        </>
      )}
    </div>
  );
}

export function MessageFrameBox({
  frameKey,
  customImageUrl,
  children,
  className = "",
}: {
  frameKey?: string;
  customImageUrl?: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (!frameKey || frameKey === "none") {
    return <div className={className}>{children}</div>;
  }

  let borderClass = "border-[#A855F7]/70 bg-[#1A102B]/90 shadow-[0_0_24px_rgba(168,85,247,0.22)]";
  let crestColor = "#C084FC";
  let spikeColor = "#7E22CE";

  switch (frameKey) {
    case "crimson-dragon-msg":
      borderClass = "border-rose-500/75 bg-[#1E0A12]/90 shadow-[0_0_24px_rgba(244,63,94,0.25)]";
      crestColor = "#FB7185";
      spikeColor = "#BE123C";
      break;
    case "thorns-msg":
      borderClass = "border-purple-400/75 bg-[#150E22]/95 shadow-[0_0_24px_rgba(147,51,234,0.28)]";
      crestColor = "#D8B4FE";
      spikeColor = "#6B21A8";
      break;
    case "purple-flame-msg":
      borderClass = "border-violet-300/70 bg-gradient-to-br from-[#23183A]/95 to-[#120B1F]/95 shadow-[0_0_24px_rgba(192,132,252,0.28)]";
      crestColor = "#E9D5FF";
      spikeColor = "#9333EA";
      break;
    case "ruby-dragon-msg":
      borderClass = "border-amber-400/80 bg-gradient-to-br from-[#2A1408]/95 via-[#170914]/95 to-[#0C1936]/95 shadow-[0_0_26px_rgba(245,158,11,0.3)]";
      crestColor = "#FBBF24";
      spikeColor = "#38BDF8";
      break;
    case "purple-crest-msg":
    default:
      borderClass = "border-[#C4B5FD]/75 bg-gradient-to-br from-[#271C3A]/95 to-[#130C21]/95 shadow-[0_0_24px_rgba(168,85,247,0.28)]";
      crestColor = "#C084FC";
      spikeColor = "#A855F7";
      break;
  }

  return (
    <div className={`relative rounded-2xl border-2 px-4 py-3 ${borderClass} ${className}`}>
      {customImageUrl && (
        <div
          className="absolute inset-0 rounded-2xl opacity-30 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${customImageUrl})` }}
        />
      )}
      <svg
        viewBox="0 0 80 20"
        className="w-16 h-4 absolute -top-2.5 left-1/2 -translate-x-1/2 pointer-events-none drop-shadow-[0_0_6px_rgba(168,85,247,0.7)]"
      >
        <path d="M10 18L26 12L40 2L54 12L70 18Z" fill="#140C24" stroke={crestColor} strokeWidth="2" />
        <circle cx="40" cy="11" r="3" fill={spikeColor} />
      </svg>
      <span
        className="absolute -bottom-1.5 -start-1.5 w-3.5 h-3.5 rounded-sm rotate-45 border pointer-events-none"
        style={{ backgroundColor: "#140C24", borderColor: crestColor }}
      />
      <span
        className="absolute -bottom-1.5 -end-1.5 w-3.5 h-3.5 rounded-sm rotate-45 border pointer-events-none"
        style={{ backgroundColor: "#140C24", borderColor: crestColor }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function WallpaperBackdrop({ item }: { item?: StoreItem | null }) {
  if (!item) return null;

  if (item.customImageUrl) {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={item.customImageUrl}
          alt={item.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090514]/85 via-[#0B0617]/75 to-[#090514]/95" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.18)_0%,rgba(9,5,20,0.92)_68%)]" />
      <div className="opacity-20 scale-[3.4] sm:scale-[4.2]">
        <AvatarVisual artworkKey={item.artworkKey} className="w-40 h-40" />
      </div>
    </div>
  );
}

export function StoreItemPreview({
  item,
  avatarKey = "neon-oni",
  previewText = "Welcome",
}: {
  item: StoreItem;
  avatarKey?: string;
  previewText?: string;
}) {
  if (item.category === "profile_frame") {
    return (
      <ProfileFrameRing
        frameKey={item.artworkKey}
        customImageUrl={item.customImageUrl}
        sizeClass="w-24 h-24"
      >
        <AvatarVisual artworkKey={avatarKey} className="w-full h-full" />
      </ProfileFrameRing>
    );
  }

  if (item.customImageUrl) {
    return (
      <img
        src={item.customImageUrl}
        alt={item.title}
        referrerPolicy="no-referrer"
        className="w-full max-w-[160px] h-24 rounded-2xl object-cover border border-white/15 shadow-lg"
      />
    );
  }

  if (item.category === "message_frame") {
    return (
      <MessageFrameBox frameKey={item.artworkKey} className="w-full max-w-[175px] py-2 px-3">
        <div className="text-[11px] font-medium text-white text-center truncate">
          {previewText}
        </div>
      </MessageFrameBox>
    );
  }

  if (item.category === "wallpaper") {
    return (
      <div className="relative w-full h-24 rounded-2xl overflow-hidden bg-gradient-to-b from-[#1E1038] to-[#0A0614] border border-purple-500/30 flex items-center justify-center">
        <AvatarVisual artworkKey={item.artworkKey} className="w-16 h-16" />
      </div>
    );
  }

  if (item.category === "api_key") {
    return (
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500/25 via-purple-600/25 to-slate-900 border border-amber-400/50 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)]">
        <span className="text-3xl">🔑</span>
      </div>
    );
  }

  return <AvatarVisual artworkKey={item.artworkKey} className="w-20 h-20" />;
}

import React from "react";
import { AiModelId } from "../types";

export function DeepSeekWhaleLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="DeepSeek"
    >
      <path
        d="M55.4 20.6c-.8-.9-2.2-1.2-3.5-.7-2.4.9-4.7 2.8-6.4 5.3-.5.7-1.1 1.3-1.8 1.6-.9.4-1.9.3-2.6-.3-1.2-1-1.6-2.9-1.1-5 .3-1.3-.3-2.6-1.5-3.1-1.3-.5-2.8 0-3.6 1.1-1.4 1.9-2.9 3.1-4.8 3.6-2.1.5-4.3.2-6.5-.8-2.9-1.3-6.4-1.5-9.8-.2-4.6 1.7-8.2 5.6-9.5 10.3-1.6 5.8-.1 12.1 4.1 16.4 4.1 4.2 10.2 6.5 16.9 6.3 7.6-.2 14.8-3.6 19.7-9.4 4.5-5.3 6.8-12 6.5-18.8-.1-2.5-.6-4.7-1.6-6.3zm-35.9 9.7c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm18.9 10.4c-3.7 3.6-9 5.3-14.4 4.6-4.7-.6-8.7-3.1-10.7-6.8-.4-.8.4-1.7 1.2-1.3 2.7 1.3 5.7 1.8 8.7 1.3 3.7-.6 7.1-2.5 9.6-5.4 1.3-1.5 3.6-1.3 4.7.3 1.4 2.1 2.2 4.7 1.8 6.4-.2.4-.5.6-.9.9z"
        fill="#4D6BFE"
      />
      <path
        d="M52.8 18.2c-1.4-2.1-3.3-3.4-5.4-3.7-.9-.1-1.7.6-1.6 1.5.1.8.8 1.4 1.6 1.5 1.1.2 2.2 1 3 2.2.4.7 1.3.9 2 .5.7-.4.9-1.3.4-2z"
        fill="#4D6BFE"
      />
    </svg>
  );
}

export function ChatGptLogo({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="ChatGPT">
      <path
        d="M20.6 10.2a5.2 5.2 0 0 0-.45-4.3 5.3 5.3 0 0 0-5.7-2.53A5.25 5.25 0 0 0 10.5 1.5a5.3 5.3 0 0 0-5.05 3.66A5.25 5.25 0 0 0 1.94 7.7a5.3 5.3 0 0 0 .65 6.22 5.2 5.2 0 0 0 .45 4.3 5.3 5.3 0 0 0 5.7 2.53 5.25 5.25 0 0 0 3.95 1.87 5.3 5.3 0 0 0 5.05-3.66 5.25 5.25 0 0 0 3.51-2.54 5.3 5.3 0 0 0-.65-6.22Zm-8.09 10.87a3.9 3.9 0 0 1-2.52-.91l.13-.07 4.18-2.41a.68.68 0 0 0 .34-.59v-5.9l1.77 1.02a.06.06 0 0 1 .03.05v4.88a3.94 3.94 0 0 1-3.93 3.93ZM3.96 17.43a3.9 3.9 0 0 1-.47-2.64l.13.08 4.18 2.41a.68.68 0 0 0 .68 0l5.11-2.95v2.04a.06.06 0 0 1-.02.05l-4.23 2.44a3.94 3.94 0 0 1-5.38-1.43ZM2.87 8.38a3.9 3.9 0 0 1 2.05-1.73v4.98a.68.68 0 0 0 .34.59l5.11 2.95-1.77 1.02a.06.06 0 0 1-.06 0L4.31 13.75A3.94 3.94 0 0 1 2.87 8.38Zm14.53 3.38-5.11-2.95 1.77-1.02a.06.06 0 0 1 .06 0l4.23 2.44a3.94 3.94 0 0 1-.61 7.11v-4.99a.68.68 0 0 0-.34-.59Zm1.76-2.65-.13-.08-4.18-2.41a.68.68 0 0 0-.68 0L9.06 9.57V7.53a.06.06 0 0 1 .02-.05l4.23-2.44a3.94 3.94 0 0 1 5.85 4.07ZM8.11 13.1l-1.77-1.02a.06.06 0 0 1-.03-.05V7.15a3.94 3.94 0 0 1 6.45-3.02l-.13.07-4.18 2.41a.68.68 0 0 0-.34.59v5.9Zm.96-2.08 2.28-1.31 2.28 1.31v2.63l-2.28 1.31-2.28-1.31v-2.63Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GeminiLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Gemini">
      <defs>
        <linearGradient id="geminiGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="35%" stopColor="#EA4335" />
          <stop offset="70%" stopColor="#FBBC05" />
          <stop offset="100%" stopColor="#34A853" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12 7.52 7.52 12 2 12c5.52 0 10 4.48 10 10 0-5.52 4.48-10 10-10-5.52 0-10-4.48-10-10Z"
        fill="url(#geminiGrad)"
      />
    </svg>
  );
}

export function ClaudeLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Claude">
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#D97757" />
      <path
        d="M12 5.5v13M5.5 12h13M7.4 7.4l9.2 9.2M16.6 7.4l-9.2 9.2"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GrokLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Grok">
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="2.1" />
      <path d="M5.5 18.5 19.5 4.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

export function PerplexityLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Perplexity">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#18181B" stroke="#3F3F46" />
      <path
        d="M12 5.5v13M7.5 8.5l4.5 3.5 4.5-3.5M7.5 15.5l4.5-3.5 4.5 3.5M6.5 12h11"
        stroke="#22B8CF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MistralLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Mistral AI">
      <rect x="4" y="5" width="3" height="3" fill="#FACC15" />
      <rect x="17" y="5" width="3" height="3" fill="#FACC15" />
      <rect x="4" y="8.5" width="6" height="3" fill="#FB923C" />
      <rect x="14" y="8.5" width="6" height="3" fill="#FB923C" />
      <rect x="4" y="12" width="16" height="3" fill="#F97316" />
      <rect x="4" y="15.5" width="4" height="3.5" fill="#EF4444" />
      <rect x="10" y="15.5" width="4" height="3.5" fill="#EF4444" />
      <rect x="16" y="15.5" width="4" height="3.5" fill="#EF4444" />
    </svg>
  );
}

export function CopilotLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Copilot">
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#F4F4F5" />
      <path
        d="M7.5 8.5c1.5-2 4-2 5.5 0l3.5 5c1.5 2-1 4-3 3l-2.5-1.5-2.5 1.5c-2 1-4.5-1-3-3l2-5Z"
        fill="#0EA5E9"
      />
      <circle cx="10" cy="12" r="1.1" fill="#18181B" />
      <circle cx="14" cy="12" r="1.1" fill="#18181B" />
    </svg>
  );
}

export function AiModelAvatar({
  aiId,
  imageSrc,
  className = "w-7 h-7",
  preferPhoto = false,
}: {
  aiId: AiModelId;
  imageSrc?: string;
  className?: string;
  preferPhoto?: boolean;
}) {
  if (imageSrc && aiId !== "deepseek" && aiId !== "chatgpt-beast" && aiId !== "darkgpt") {
    return (
      <img
        src={imageSrc}
        alt={aiId}
        referrerPolicy="no-referrer"
        className={`${className} rounded-xl object-cover border border-white/15`}
      />
    );
  }

  if (aiId === "darkgpt") {
    return (
      <div
        className={`${className} rounded-xl bg-black border border-purple-500/45 flex items-center justify-center overflow-hidden shadow-[0_0_14px_rgba(168,85,247,0.35)]`}
      >
        <svg viewBox="0 0 64 64" className="w-[82%] h-[82%]">
          <path d="M18 14L26 20L32 14L38 20L46 14L44 24H20Z" fill="#EF4444" />
          <path d="M18 28C18 21 24 18 32 18C40 18 46 21 46 28L43 44L36 48H28L21 44Z" fill="#F4F4F5" />
          <path d="M23 29L29 31L25 35Z" fill="#EF4444" />
          <path d="M41 29L35 31L39 35Z" fill="#EF4444" />
          <path d="M27 42H37M30 40V46M34 40V46" stroke="#18181B" strokeWidth="1.8" />
        </svg>
      </div>
    );
  }

  if (aiId === "deepseek") {
    if (preferPhoto) {
      return (
        <img
          src="/assets/aistudio/9c9644b17919b294da1b7e467626e3e0_9207f4ae.jpg"
          alt="DeepSeek"
          referrerPolicy="no-referrer"
          className={`${className} rounded-xl object-cover`}
        />
      );
    }
    return <DeepSeekWhaleLogo className={className} />;
  }

  if (aiId === "chatgpt-beast") {
    return (
      <img
        src="/assets/aistudio/c09e5c561247e1e24da415c443225b21_175c6697.jpg"
        alt="ChatGPT Beast"
        referrerPolicy="no-referrer"
        className={`${className} rounded-xl object-cover border border-red-500/40`}
      />
    );
  }

  if (aiId === "chatgpt") {
    return (
      <div
        className={`${className} rounded-xl bg-[#10A37F]/18 text-[#10A37F] flex items-center justify-center p-1`}
      >
        <ChatGptLogo className="w-full h-full" />
      </div>
    );
  }

  if (aiId === "gemini") {
    return (
      <div className={`${className} rounded-xl bg-white/[0.06] flex items-center justify-center p-1`}>
        <GeminiLogo className="w-full h-full" />
      </div>
    );
  }

  if (aiId === "claude") {
    return <ClaudeLogo className={className} />;
  }

  if (aiId === "grok") {
    return (
      <div className={`${className} rounded-xl bg-white/[0.08] text-white flex items-center justify-center p-1`}>
        <GrokLogo className="w-full h-full" />
      </div>
    );
  }

  if (aiId === "perplexity") {
    return <PerplexityLogo className={className} />;
  }

  if (aiId === "mistral") {
    return (
      <div className={`${className} rounded-xl bg-white/[0.06] flex items-center justify-center p-0.5`}>
        <MistralLogo className="w-full h-full" />
      </div>
    );
  }

  if (aiId === "copilot") {
    return <CopilotLogo className={className} />;
  }

  return (
    <div className={`${className} rounded-xl bg-purple-600/25 border border-purple-400/50 text-purple-200 font-bold text-xs flex items-center justify-center`}>
      {String(aiId).slice(0, 2).toUpperCase()}
    </div>
  );
}

export function SidebarToggleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 9h16M4 15h10"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NewChatBubbleIcon({ className = "w-[22px] h-[22px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 21a9 9 0 1 0-8.1-5.05c-.35 1.37-.92 2.91-1.36 3.92-.22.5.28 1 .78.78 1.01-.44 2.55-1.01 3.92-1.36A8.95 8.95 0 0 0 12 21Z"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 8.75v6.5M8.75 12h6.5"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DeepThinkAtomIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="4.2"
        transform="rotate(-35 12 12)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="4.2"
        transform="rotate(35 12 12)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

export function AudioWaveIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

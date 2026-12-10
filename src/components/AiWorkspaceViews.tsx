import React, { useState } from "react";
import {
  ChevronDown,
  Image,
  Pencil,
  Search,
  Smartphone,
  Sparkles,
  Wand2,
} from "lucide-react";
import { AiModelConfig } from "../aiModels";
import { Translations } from "../i18n";
import {
  AiModelAvatar,
  NewChatBubbleIcon,
  SidebarToggleIcon,
} from "./Icons";

interface AiHeaderProps {
  activeAi: AiModelConfig;
  deepThink: boolean;
  onToggleDeepThink: () => void;
  onOpenSidebar: () => void;
  onOpenInstallModal: () => void;
  onNewChat: () => void;
  t: Translations;
}

export function AiHeader({
  activeAi,
  deepThink,
  onToggleDeepThink,
  onOpenSidebar,
  onOpenInstallModal,
  onNewChat,
  t,
}: AiHeaderProps) {
  const id = activeAi.id;

  // Gemini Header (matches Screenshot_20261210-203351_5f4e32af.jpg)
  if (id === "gemini") {
    return (
      <header className="h-14 px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0 z-20">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Menu"
            className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#E4E4E7] hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
          >
            <SidebarToggleIcon className="w-[22px] h-[22px]" />
          </button>

          <button
            type="button"
            onClick={onToggleDeepThink}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="text-[19px] font-medium text-white tracking-tight">Gemini</span>
            <span className="text-[15px] font-normal text-[#9CA3AF] flex items-center gap-0.5">
              {deepThink ? t.geminiPro : t.geminiAuto}
              <ChevronDown className="w-4 h-4" />
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenInstallModal}
            aria-label={t.getApp}
            title={t.getApp}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#E4E4E7] hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            <Smartphone className="w-[19px] h-[19px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={onNewChat}
            aria-label={t.newChat}
            title={t.newChat}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#E4E4E7] hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            <Wand2 className="w-[19px] h-[19px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Profile"
            className="w-9 h-9 rounded-full bg-[#0D5B55] hover:bg-[#106B64] text-white text-[14px] font-semibold flex items-center justify-center transition-colors cursor-pointer ms-1"
          >
            Y
          </button>
        </div>
      </header>
    );
  }

  // ChatGPT & ChatGPT Beast Header (matches Screenshot_20261210-202516_590183fb.jpg)
  if (id === "chatgpt" || id === "chatgpt-beast") {
    return (
      <header className="h-14 px-3 sm:px-5 flex items-center justify-between gap-4 shrink-0 z-20">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Menu"
          className="min-w-[44px] min-h-[44px] rounded-full bg-[#222226] hover:bg-[#2C2C32] flex items-center justify-center text-[#D4D4D8] hover:text-white transition-colors cursor-pointer shrink-0"
        >
          <SidebarToggleIcon className="w-[22px] h-[22px]" />
        </button>

        <button
          type="button"
          onClick={onOpenSidebar}
          className={`h-9 px-4 rounded-full text-[14px] font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            id === "chatgpt-beast"
              ? "bg-[#311A1E] hover:bg-[#3F2026] text-[#FCA5A5] border border-red-500/30"
              : "bg-[#252B3B] hover:bg-[#2D3548] text-[#93C5FD]"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>{id === "chatgpt-beast" ? "ChatGPT Beast" : t.viewOffers}</span>
        </button>

        <button
          type="button"
          onClick={onNewChat}
          title={t.newChat}
          aria-label={t.newChat}
          className="min-w-[44px] min-h-[44px] rounded-full bg-[#222226] hover:bg-[#2C2C32] flex items-center justify-center text-[#E4E4E7] hover:text-white transition-colors cursor-pointer shrink-0"
        >
          <NewChatBubbleIcon className="w-[22px] h-[22px]" />
        </button>
      </header>
    );
  }

  // Claude / Grok / Perplexity / Mistral / Copilot Distinct Branded Header
  if (id !== "deepseek") {
    return (
      <header className="h-14 px-3 sm:px-5 flex items-center justify-between gap-4 shrink-0 z-20">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Menu"
          className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#D4D4D8] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
        >
          <SidebarToggleIcon className="w-[22px] h-[22px]" />
        </button>

        <button
          type="button"
          onClick={onOpenSidebar}
          className="h-9 px-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] text-[#F4F4F5] text-[14px] font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <AiModelAvatar aiId={id} className="w-5 h-5" />
          <span>{activeAi.name}</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#A1A1AA]" />
        </button>

        <button
          type="button"
          onClick={onNewChat}
          title={t.newChat}
          aria-label={t.newChat}
          className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#E4E4E7] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
        >
          <NewChatBubbleIcon className="w-[22px] h-[22px]" />
        </button>
      </header>
    );
  }

  // DeepSeek Header (matches first screenshot)
  return (
    <header className="h-14 px-3 sm:px-5 flex items-center justify-between gap-4 shrink-0 z-20">
      <button
        type="button"
        onClick={onOpenSidebar}
        aria-label="Menu"
        className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#D4D4D8] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
      >
        <SidebarToggleIcon className="w-[22px] h-[22px]" />
      </button>

      <button
        type="button"
        onClick={onOpenInstallModal}
        className="h-9 px-4 rounded-full border border-[#2E2E33] bg-[#19191C] hover:bg-[#232327] text-[#E4E4E7] text-[14px] font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Smartphone className="w-4 h-4 text-[#D4D4D8]" strokeWidth={1.8} />
        <span>{t.getApp}</span>
      </button>

      <button
        type="button"
        onClick={onNewChat}
        title={t.newChat}
        aria-label={t.newChat}
        className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#E4E4E7] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
      >
        <NewChatBubbleIcon className="w-[22px] h-[22px]" />
      </button>
    </header>
  );
}

interface EmptyWorkspaceProps {
  activeAi: AiModelConfig;
  greeting: string;
  onQuickSend: (text: string) => void;
  composerNode: React.ReactNode;
  t: Translations;
}

export function EmptyWorkspace({
  activeAi,
  greeting,
  onQuickSend,
  composerNode,
  t,
}: EmptyWorkspaceProps) {
  const [geminiTab, setGeminiTab] = useState<"chat" | "task">("chat");
  const id = activeAi.id;

  // 1. Gemini Showcase Empty State (matches Screenshot_20261210-203351_5f4e32af.jpg)
  if (id === "gemini") {
    return (
      <div className="flex-1 flex flex-col justify-between px-4 pb-4 overflow-y-auto">
        <main className="flex-1 flex flex-col items-center justify-center py-4">
          {/* Creative collage visual centerpiece inspired by Nano Banana 3 */}
          <div className="relative w-full max-w-[360px] h-[185px] sm:h-[210px] mb-5 flex items-center justify-center select-none pointer-events-none">
            <div className="absolute left-2 top-6 w-24 h-28 rounded-2xl bg-gradient-to-br from-amber-500/30 via-rose-500/20 to-slate-900 border border-white/15 -rotate-12 shadow-xl flex items-center justify-center">
              <span className="text-2xl">🌷</span>
            </div>
            <div className="absolute left-16 bottom-3 w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500/25 to-slate-900 border border-white/15 rotate-6 shadow-xl flex items-center justify-center">
              <span className="text-2xl">🌿</span>
            </div>
            <div className="relative z-10 w-28 h-34 rounded-2xl bg-[#1C4ED8] border border-blue-400/40 -rotate-3 shadow-2xl flex flex-col items-center justify-center p-2">
              <span className="text-[10px] font-bold tracking-widest text-pink-300 uppercase mb-1">
                GROOVY
              </span>
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-slate-300 to-white flex items-center justify-center shadow-inner">
                <span className="text-xl">🧢</span>
              </div>
            </div>
            <div className="absolute right-8 top-4 w-24 h-28 rounded-2xl bg-gradient-to-br from-zinc-700/40 to-zinc-900 border border-white/15 rotate-12 shadow-xl flex items-center justify-center">
              <span className="font-mono text-sm italic text-white border border-pink-400/50 px-2 py-0.5 rounded">
                text
              </span>
            </div>
            <div className="absolute right-3 bottom-2 w-24 h-20 rounded-2xl bg-gradient-to-br from-yellow-400/30 to-amber-600/20 border border-yellow-300/30 -rotate-6 shadow-xl flex items-center justify-center">
              <span className="text-3xl">🍌</span>
            </div>
          </div>

          <h1 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.02em] text-white text-center leading-tight text-balance mb-2.5">
            {t.geminiHeadline}
          </h1>
          <p className="text-[14.5px] sm:text-[15px] text-[#A1A1AA] text-center max-w-[350px] sm:max-w-[420px] leading-relaxed mb-5">
            {t.geminiSubtitle}
          </p>

          <button
            type="button"
            onClick={() => onQuickSend(t.suggestImagePrompt)}
            className="h-9 px-5 rounded-full bg-[#242731] hover:bg-[#2F3340] border border-white/[0.1] text-[14px] font-medium text-[#E4E4E7] transition-colors cursor-pointer"
          >
            {t.geminiExplore}
          </button>
        </main>

        <footer className="w-full max-w-[740px] mx-auto pt-2 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setGeminiTab("chat")}
              className={`h-10 px-5 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                geminiTab === "chat"
                  ? "bg-[#2C2F3A] text-white"
                  : "text-[#A1A1AA] hover:text-white"
              }`}
            >
              {t.geminiDiscussion}
            </button>
            <button
              type="button"
              onClick={() => {
                setGeminiTab("task");
                onQuickSend(t.suggestWritePrompt);
              }}
              className={`h-10 px-5 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                geminiTab === "task"
                  ? "bg-[#2C2F3A] text-white"
                  : "text-[#A1A1AA] hover:text-white"
              }`}
            >
              {t.geminiTask}
            </button>
          </div>

          {composerNode}
        </footer>
      </div>
    );
  }

  // 2. ChatGPT & ChatGPT Beast Layout (matches Screenshot_20261210-202516_590183fb.jpg)
  if (id === "chatgpt" || id === "chatgpt-beast") {
    return (
      <div className="flex-1 flex flex-col justify-between px-4 pb-4 overflow-y-auto">
        <main className="flex-1 flex flex-col items-center justify-center">
          <div className="flex flex-col items-center">
            {id === "chatgpt-beast" ? (
              <img
                src="/assets/aistudio/c09e5c561247e1e24da415c443225b21_175c6697.jpg"
                alt="ChatGPT Beast"
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-3xl object-cover border border-red-500/40 shadow-[0_0_32px_rgba(239,68,68,0.25)] mb-4"
              />
            ) : (
              <AiModelAvatar aiId="chatgpt" className="w-14 h-14 mb-4" />
            )}
            <h1 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.015em] text-[#F4F4F5] text-center leading-[1.35] text-balance max-w-[330px] sm:max-w-[540px]">
              {id === "chatgpt-beast" ? "ChatGPT Beast" : greeting}
            </h1>
          </div>
        </main>

        <footer className="w-full max-w-[740px] mx-auto pt-2">
          <div className="space-y-3 mb-4 px-1">
            <button
              type="button"
              onClick={() => onQuickSend(t.suggestImagePrompt)}
              className="w-full flex items-center gap-3.5 text-start py-1.5 text-[15px] text-[#D4D4D8] hover:text-white transition-colors cursor-pointer"
            >
              <Image className="w-5 h-5 text-[#A1A1AA] shrink-0" strokeWidth={1.8} />
              <span>{t.suggestImageOrSticker}</span>
            </button>
            <button
              type="button"
              onClick={() => onQuickSend(t.suggestWritePrompt)}
              className="w-full flex items-center gap-3.5 text-start py-1.5 text-[15px] text-[#D4D4D8] hover:text-white transition-colors cursor-pointer"
            >
              <Pencil className="w-5 h-5 text-[#A1A1AA] shrink-0" strokeWidth={1.8} />
              <span>{t.suggestWriteOrEdit}</span>
            </button>
          </div>

          {composerNode}
        </footer>
      </div>
    );
  }

  // 3. Claude Warm Espresso Workspace
  if (id === "claude") {
    return (
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-10 overflow-y-auto">
        <div className="w-full max-w-[720px] flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <AiModelAvatar aiId="claude" className="w-9 h-9" />
            <h1 className="text-[24px] sm:text-[30px] font-medium tracking-tight text-[#F5EFEA] text-center">
              {t.claudeGreeting}
            </h1>
          </div>
          {composerNode}
        </div>
      </main>
    );
  }

  // 4. Grok Pure OLED High-Contrast Workspace
  if (id === "grok") {
    return (
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-10 overflow-y-auto">
        <div className="w-full max-w-[720px] flex flex-col items-center">
          <AiModelAvatar aiId="grok" className="w-12 h-12 mb-4" />
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight text-white text-center mb-7">
            {t.grokHeadline}
          </h1>
          {composerNode}
        </div>
      </main>
    );
  }

  // 5. Perplexity Research Search Engine Workspace
  if (id === "perplexity") {
    return (
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-10 overflow-y-auto">
        <div className="w-full max-w-[720px] flex flex-col items-center">
          <div className="flex items-center gap-2.5 mb-3">
            <AiModelAvatar aiId="perplexity" className="w-9 h-9" />
            <span className="text-[22px] font-semibold text-white tracking-tight">perplexity</span>
          </div>
          <h1 className="text-[21px] sm:text-[26px] font-medium text-[#E4E4E7] text-center mb-6">
            {t.perplexityHeadline}
          </h1>
          {composerNode}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {[t.suggestImagePrompt, t.suggestWritePrompt].map((promptText, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onQuickSend(promptText)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1C2126] hover:bg-[#232A30] border border-[#2C343C] px-3.5 py-2 text-[13px] text-[#D4D4D8] transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-[#22B8CF]" />
                <span className="truncate max-w-[240px]">{promptText}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // 6. DarkGPT Royal Purple Showcase Empty State
  if (id === "darkgpt") {
    return (
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-10 overflow-y-auto relative z-10">
        <div className="w-full max-w-[740px] flex flex-col items-center">
          <div className="w-20 h-20 rounded-3xl bg-[#160D28] border border-purple-500/45 shadow-[0_0_32px_rgba(168,85,247,0.3)] flex items-center justify-center mb-4 overflow-hidden">
            <AiModelAvatar aiId={id} imageSrc={activeAi.imageSrc} className="w-16 h-16" preferPhoto />
          </div>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-white text-center mb-1.5">
            DarkGPT
          </h1>
          <p className="text-[13.5px] text-[#C4B5FD] text-center mb-7">
            {activeAi.subtitle || "Mistral Small / 12B · NoRestrictions"}
          </p>
          {composerNode}
        </div>
      </main>
    );
  }

  // 7. Mistral AI, Copilot, DeepSeek & Custom AI centered hero layouts
  const headline =
    id === "mistral"
      ? t.mistralHeadline
      : id === "copilot"
      ? t.copilotHeadline
      : activeAi.isCustom
      ? activeAi.name
      : greeting;

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 pb-10 overflow-y-auto relative z-10">
      <div className="w-full max-w-[740px] flex flex-col items-center">
        <AiModelAvatar
          aiId={id}
          imageSrc={activeAi.imageSrc}
          className={id === "deepseek" ? "w-10 h-10 mb-3.5" : "w-12 h-12 mb-3.5"}
          preferPhoto={Boolean(activeAi.imageSrc)}
        />

        <h1 className="text-[23px] sm:text-[26px] font-semibold tracking-[-0.015em] text-[#F4F4F5] text-center leading-[1.35] text-balance max-w-[330px] sm:max-w-[540px] mb-7">
          {headline}
        </h1>

        {composerNode}
      </div>
    </main>
  );
}

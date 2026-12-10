import React, { useMemo, useState } from "react";
import { Check, Gem, LogOut, Search, Settings, Shield, Store, Trash2, X } from "lucide-react";
import {
  AiEngineConfig,
  AiModelId,
  AppViewMode,
  ChatSession,
  Language,
  UserProfileState,
  isAdminEmail,
} from "../types";
import { Translations } from "../i18n";
import { getAiModel } from "../aiModels";
import { AiModelAvatar, NewChatBubbleIcon } from "./Icons";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  aiEngines: AiEngineConfig[];
  selectedAiId: AiModelId;
  onSelectAi: (aiId: AiModelId) => void;
  userProfile: UserProfileState;
  onOpenView: (mode: AppViewMode) => void;
  onOpenGemsModal: () => void;
  onLogout: () => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  t: Translations;
}

export function Sidebar({
  isOpen,
  onClose,
  sessions,
  activeSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  aiEngines,
  selectedAiId,
  onSelectAi,
  userProfile,
  onOpenView,
  onOpenGemsModal,
  onLogout,
  language,
  onChangeLanguage,
  t,
}: SidebarProps) {
  const [query, setQuery] = useState("");
  const activeAi = getAiModel(selectedAiId, aiEngines);
  const showAdmin = isAdminEmail(userProfile.email);

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? sessions.filter(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.messages.some((m) => m.text.toLowerCase().includes(q))
        )
      : sessions;

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfYesterday = startOfToday - 24 * 60 * 60 * 1000;

    const today: ChatSession[] = [];
    const yesterday: ChatSession[] = [];
    const older: ChatSession[] = [];

    for (const s of filtered) {
      if (s.updatedAt >= startOfToday) {
        today.push(s);
      } else if (s.updatedAt >= startOfYesterday) {
        yesterday.push(s);
      } else {
        older.push(s);
      }
    }

    return { today, yesterday, older };
  }, [sessions, query]);

  if (!isOpen) return null;

  const renderGroup = (label: string, items: ChatSession[]) => {
    if (items.length === 0) return null;
    return (
      <div className="mb-4">
        <div className="px-3 mb-1.5 text-[12px] font-medium text-[#71717A]">{label}</div>
        <div className="space-y-0.5">
          {items.map((session) => {
            const isActive = session.id === activeSessionId;
            return (
              <div
                key={session.id}
                className={`group flex items-center justify-between gap-2 rounded-xl px-2.5 min-h-[42px] transition-colors ${
                  isActive
                    ? "bg-[#27272B] text-white"
                    : "text-[#D4D4D8] hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectSession(session.id);
                    onClose();
                  }}
                  className="flex-1 flex items-center gap-2.5 text-start min-w-0 py-2 cursor-pointer"
                >
                  <AiModelAvatar
                    aiId={session.aiId || "deepseek"}
                    className="w-5 h-5 shrink-0"
                    preferPhoto
                  />
                  <span className="text-[13.5px] truncate">{session.title}</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSession(session.id);
                  }}
                  title={t.deleteChat}
                  aria-label={t.deleteChat}
                  className="opacity-70 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 p-1.5 rounded-lg text-[#8E8E93] hover:text-red-400 hover:bg-white/[0.06] transition-all shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const hasAny =
    grouped.today.length > 0 || grouped.yesterday.length > 0 || grouped.older.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex" dir={t.dir}>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-[308px] max-w-[88vw] h-full bg-[#19191C] border-e border-white/[0.08] flex flex-col shadow-2xl">
        {/* Top brand bar */}
        <div className="flex items-center justify-between px-4 h-14 border-b border-white/[0.06] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <AiModelAvatar
              aiId={selectedAiId}
              imageSrc={activeAi.imageSrc}
              className="w-7 h-7 shrink-0"
              preferPhoto
            />
            <span className="text-[16px] font-semibold tracking-tight text-white truncate">
              {activeAi.name}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* New chat + search + Store & Settings shortcuts */}
        <div className="p-3 space-y-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              onNewChat();
              onClose();
            }}
            className="w-full h-11 rounded-xl bg-[#4D6BFE]/15 hover:bg-[#4D6BFE]/25 border border-[#4D6BFE]/35 text-[#8BA2FF] font-medium text-[14px] flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <NewChatBubbleIcon className="w-[18px] h-[18px]" />
            <span>{t.newChat}</span>
          </button>

          {/* Store & Settings quick links */}
          <div className={`grid gap-1.5 ${showAdmin ? "grid-cols-3" : "grid-cols-2"}`}>
            <button
              type="button"
              onClick={() => {
                onOpenView("store");
                onClose();
              }}
              className="h-10 rounded-xl bg-[#222226] hover:bg-[#2B2B31] border border-white/[0.07] text-[#F4F4F5] text-[12.5px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Store className="w-4 h-4 text-amber-400" />
              <span>{t.storeTitle}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenView("settings");
                onClose();
              }}
              className="h-10 rounded-xl bg-[#222226] hover:bg-[#2B2B31] border border-white/[0.07] text-[#F4F4F5] text-[12.5px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4 text-[#8BA2FF]" />
              <span>{t.settingsTitle}</span>
            </button>

            {showAdmin && (
              <button
                type="button"
                onClick={() => {
                  onOpenView("admin");
                  onClose();
                }}
                className="h-10 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-300 text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                <span>{t.adminTitle}</span>
              </button>
            )}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#71717A] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchHistory}
              className="w-full h-9 rounded-xl bg-[#222226] border border-white/[0.06] ps-9 pe-3 text-[13px] text-[#E4E4E7] placeholder-[#71717A] outline-none focus:border-white/[0.16]"
            />
          </div>
        </div>

        {/* History list */}
        <div className="flex-1 overflow-y-auto px-2 py-1">
          {hasAny ? (
            <>
              {renderGroup(t.today, grouped.today)}
              {renderGroup(t.yesterday, grouped.yesterday)}
              {renderGroup(t.older, grouped.older)}
            </>
          ) : (
            <div className="px-4 py-6 text-center text-[13px] text-[#71717A]">
              {t.emptyHistory}
            </div>
          )}
        </div>

        {/* Real Interactive AI Picker Grid + Gems + Language Settings */}
        <div className="p-3 border-t border-white/[0.06] space-y-3 shrink-0 bg-[#17171A]">
          <div>
            <div className="flex items-center justify-between text-[11px] font-medium text-[#8E8E93] mb-2 px-1">
              <span>{t.aiModelsLabel}</span>
              <button
                type="button"
                onClick={() => {
                  onOpenGemsModal();
                  onClose();
                }}
                className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold cursor-pointer"
              >
                <Gem className="w-3 h-3 text-amber-400" />
                <span>{userProfile.infiniteGems ? "∞" : userProfile.gems}</span>
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5 max-h-[190px] overflow-y-auto">
              {aiEngines.map((model) => {
                const selected = model.id === selectedAiId;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => {
                      onSelectAi(model.id);
                      onClose();
                    }}
                    className={`relative flex flex-col items-center justify-center gap-1.5 rounded-xl p-2 transition-all cursor-pointer border ${
                      selected
                        ? "bg-[#27272D] border-[#4D6BFE] text-white"
                        : "bg-[#202024] border-white/[0.05] text-[#D4D4D8] hover:bg-[#26262B] hover:border-white/[0.12]"
                    }`}
                  >
                    {selected && (
                      <span
                        className="absolute top-1 end-1 w-3.5 h-3.5 rounded-full flex items-center justify-center text-white"
                        style={{ backgroundColor: model.accentColor }}
                      >
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </span>
                    )}
                    <AiModelAvatar
                      aiId={model.id}
                      imageSrc={model.imageSrc}
                      className="w-8 h-8"
                      preferPhoto
                    />
                    <span className="text-[11px] font-medium leading-tight text-center truncate w-full">
                      {model.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-[#71717A] mb-1.5 px-1">
              {t.languageLabel}
            </div>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#222226]">
              {(
                [
                  { code: "fr", label: "Français" },
                  { code: "ar", label: "العربية" },
                  { code: "en", label: "English" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLanguage(opt.code)}
                  className={`h-8 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    language === opt.code
                      ? "bg-[#323238] text-white"
                      : "text-[#A1A1AA] hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
            <div className="min-w-0">
              <div className="text-[12px] font-semibold text-white truncate">
                {userProfile.displayName}
              </div>
              <div className="text-[10.5px] text-[#71717A] truncate" dir="ltr">
                {userProfile.email}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              title={t.logoutLabel}
              className="h-8 px-2.5 rounded-lg bg-[#222226] hover:bg-rose-500/20 border border-white/[0.08] text-[11px] text-rose-300 inline-flex items-center gap-1 cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.logoutShort}</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

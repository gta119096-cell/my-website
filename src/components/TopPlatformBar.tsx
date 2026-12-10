import React from "react";
import {
  Gem,
  Globe,
  Menu,
  Settings,
  Shield,
  Star,
  Store,
} from "lucide-react";
import {
  AiEngineConfig,
  AppViewMode,
  Language,
  UserProfileState,
  isAdminEmail,
} from "../types";
import { AiModelAvatar } from "./Icons";
import { Translations } from "../i18n";

interface TopPlatformBarProps {
  activeAi: AiEngineConfig;
  userProfile: UserProfileState;
  language: Language;
  viewMode: AppViewMode;
  onChangeView: (mode: AppViewMode) => void;
  onOpenSidebar: () => void;
  onCycleLanguage: () => void;
  onOpenGemsModal: () => void;
  t: Translations;
}

export function TopPlatformBar({
  activeAi,
  userProfile,
  language,
  viewMode,
  onChangeView,
  onOpenSidebar,
  onCycleLanguage,
  onOpenGemsModal,
  t,
}: TopPlatformBarProps) {
  const showAdmin = isAdminEmail(userProfile.email);

  return (
    <header className="h-16 px-2.5 sm:px-5 flex items-center justify-between gap-1.5 sm:gap-3 shrink-0 z-30 bg-[#0A0614]/85 backdrop-blur-md border-b border-purple-500/20">
      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Menu"
          className="w-10 h-10 rounded-2xl bg-[#130B22] hover:bg-[#1E1236] border border-purple-500/35 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-[18px] h-[18px]" />
        </button>

        <button
          type="button"
          onClick={() => {
            if (viewMode !== "chat") {
              onChangeView("chat");
            } else {
              onOpenSidebar();
            }
          }}
          className="relative h-10 px-2.5 rounded-full bg-[#140C24] hover:bg-[#1E1236] border border-purple-500/40 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex items-center gap-0.5 pointer-events-none">
            {[0, 1, 2, 3, 4].map((idx) => (
              <Star key={idx} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <AiModelAvatar
            aiId={activeAi.id}
            imageSrc={activeAi.imageSrc}
            className="w-6 h-6 rounded-full"
            preferPhoto
          />
          <span className="text-[12px] font-bold text-white max-w-[68px] truncate">
            {activeAi.name}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onChangeView(viewMode === "store" ? "chat" : "store")}
          aria-label="Store"
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
            viewMode === "store"
              ? "bg-amber-500/25 border-amber-400 text-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.35)]"
              : "bg-[#191029] border-amber-500/40 text-amber-400 hover:bg-[#24163B]"
          }`}
        >
          <Store className="w-[18px] h-[18px]" />
        </button>

        <button
          type="button"
          onClick={onCycleLanguage}
          aria-label="Language"
          className="h-10 px-2.5 rounded-full bg-[#140C24] hover:bg-[#1E1236] border border-purple-500/35 text-white text-[12px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <Globe className="w-3.5 h-3.5 text-purple-300" />
          <span className="uppercase">{language}</span>
        </button>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {showAdmin && (
          <button
            type="button"
            onClick={() => onChangeView(viewMode === "admin" ? "chat" : "admin")}
            aria-label={t.adminHeaderTitle}
            title={t.adminHeaderTitle}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
              viewMode === "admin"
                ? "bg-amber-500 border-amber-300 text-[#111827] shadow-[0_0_20px_rgba(245,158,11,0.5)]"
                : "bg-[#22150D] border-amber-500/50 text-amber-400 hover:bg-[#321F13]"
            }`}
          >
            <Shield className="w-[18px] h-[18px]" />
          </button>
        )}

        <button
          type="button"
          onClick={onOpenGemsModal}
          className="h-10 px-3 rounded-full bg-[#24170C] hover:bg-[#332111] border border-amber-500/50 text-amber-300 text-[12.5px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <Gem className="w-3.5 h-3.5 text-amber-400" />
          <span>{userProfile.infiniteGems ? "∞" : userProfile.gems}</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeView(viewMode === "settings" ? "chat" : "settings")}
          aria-label="Settings"
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
            viewMode === "settings"
              ? "bg-purple-600/35 border-purple-300 text-white shadow-[0_0_16px_rgba(168,85,247,0.4)]"
              : "bg-[#140C24] border-purple-500/40 text-white hover:bg-[#1E1236]"
          }`}
        >
          <Settings className="w-[18px] h-[18px]" />
        </button>
      </div>
    </header>
  );
}

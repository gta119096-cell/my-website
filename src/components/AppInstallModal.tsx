import React, { useState } from "react";
import { Check, Copy, Download, Smartphone, X } from "lucide-react";
import { Translations } from "../i18n";
import { DeepSeekWhaleLogo } from "./Icons";

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface AppInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt: BeforeInstallPromptEvent | null;
  onClearPrompt: () => void;
  t: Translations;
}

export function AppInstallModal({
  isOpen,
  onClose,
  deferredPrompt,
  onClearPrompt,
  t,
}: AppInstallModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    onClearPrompt();
    onClose();
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard ignored
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      dir={t.dir}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[400px] rounded-[24px] bg-[#1E1E22] border border-white/[0.08] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#27272C] border border-white/[0.08] flex items-center justify-center shrink-0">
              <DeepSeekWhaleLogo className="w-7 h-7" />
            </div>
            <h2 className="text-[17px] font-semibold text-white leading-snug">
              {t.appModalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <p className="text-[14px] text-[#A1A1AA] leading-relaxed mb-5">{t.appModalDesc}</p>

        <div className="rounded-2xl bg-[#161619] border border-white/[0.06] p-4 mb-5 space-y-2.5">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#E4E4E7]">
            <Smartphone className="w-4 h-4 text-[#6E8BFF]" />
            <span>{t.appStepsTitle}</span>
          </div>
          <p className="text-[13px] text-[#A1A1AA] leading-relaxed">{t.appStep1}</p>
          <p className="text-[13px] text-[#A1A1AA] leading-relaxed">{t.appStep2}</p>
        </div>

        <div className="flex flex-col gap-2.5">
          {deferredPrompt && (
            <button
              type="button"
              onClick={handleInstall}
              className="w-full h-11 rounded-xl bg-[#4D6BFE] hover:bg-[#3F5DF0] text-white text-[14px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{t.appInstallBtn}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyUrl}
            className="w-full h-11 rounded-xl bg-[#27272C] hover:bg-[#303036] border border-white/[0.08] text-[#E4E4E7] text-[14px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#6E8BFF]" />
                <span>{t.appLinkCopied}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>{t.appCopyLink}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

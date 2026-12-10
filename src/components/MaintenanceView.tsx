import React from "react";
import { Globe, LogIn, ShieldAlert } from "lucide-react";
import { Language, PublicPlatformSettings } from "../types";
import { Translations } from "../i18n";

interface MaintenanceViewProps {
  settings: PublicPlatformSettings;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenAuth: () => void;
  t: Translations;
}

export function MaintenanceView({
  settings,
  language,
  onChangeLanguage,
  onOpenAuth,
  t,
}: MaintenanceViewProps) {
  return (
    <div
      className="h-dvh w-full bg-[#06030C] flex items-center justify-center p-5 relative overflow-hidden"
      dir={t.dir}
    >
      <div
        className="animate-purple-fire-rise absolute -bottom-24 left-0 right-0 h-[55vh] blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(168,85,247,0.45), rgba(88,28,135,0.25) 55%, transparent 80%)",
        }}
      />

      <div className="relative z-10 max-w-md w-full rounded-3xl bg-[#10081D]/90 border border-purple-500/35 p-7 text-center space-y-4 shadow-2xl">
        <div className="flex items-center justify-center gap-1">
          <Globe className="w-3.5 h-3.5 text-purple-300 me-1" />
          {(["fr", "ar", "en"] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onChangeLanguage(code)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase cursor-pointer transition-colors ${
                language === code
                  ? "bg-purple-600 text-white"
                  : "bg-white/[0.06] text-purple-200/75 hover:text-white"
              }`}
            >
              {code}
            </button>
          ))}
        </div>

        <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center">
          <ShieldAlert className="w-8 h-8 text-amber-400" />
        </div>

        <h1 className="text-[22px] font-extrabold text-white text-balance">
          {language === "ar"
            ? settings.maintenanceTitle || t.maintenanceDefaultTitle
            : t.maintenanceDefaultTitle}
        </h1>

        <p className="text-[14px] text-purple-200/80 leading-relaxed">
          {language === "ar"
            ? settings.maintenanceMessage || t.maintenanceDefaultDesc
            : t.maintenanceDefaultDesc}
        </p>

        <button
          type="button"
          onClick={onOpenAuth}
          className="h-11 px-5 rounded-2xl bg-purple-600/25 hover:bg-purple-600/40 border border-purple-400/35 text-purple-100 text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <LogIn className="w-4 h-4" />
          <span>{t.maintenanceAdminBtn}</span>
        </button>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { ExternalLink, Gem, KeyRound, Send, Ticket, X } from "lucide-react";
import { Language, PublicPlatformSettings, UserProfileState } from "../types";
import { localizeGemPackage, Translations } from "../i18n";

interface GemsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfileState;
  settings: PublicPlatformSettings;
  language: Language;
  onRedeemCode: (code: string) => Promise<{ ok: boolean; gemsAdded?: number; error?: string }>;
  onOpenApiKeysStore: () => void;
  t: Translations;
}

function safeExternalUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(normalized);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

export function GemsModal({
  isOpen,
  onClose,
  userProfile,
  settings,
  language,
  onRedeemCode,
  onOpenApiKeysStore,
  t,
}: GemsModalProps) {
  const [codeInput, setCodeInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  if (!isOpen) return null;

  const telegramHref = safeExternalUrl(settings.telegramUrl || "https://t.me/+8ThQLFBfNFxkMDc0");
  const tiktokHref = safeExternalUrl(
    settings.tiktokUrl || "https://www.tiktok.com/@artthuroficial_100"
  );
  const whatsappHref = safeExternalUrl(settings.whatsappUrl);

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim();
    if (!cleaned || busy) return;
    setBusy(true);
    setNotice(null);
    const res = await onRedeemCode(cleaned);
    setBusy(false);
    if (res.ok) {
      setCodeInput("");
      setNotice({
        type: "ok",
        text: `${t.codeActivatedPrefix} ${res.gemsAdded ?? 0} ${t.codeActivatedSuffix}`,
      });
    } else {
      setNotice({
        type: "err",
        text: res.error || t.codeRedeemError,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
      dir={t.dir}
    >
      <div className="relative w-full max-w-md rounded-3xl bg-[#0E0819] border border-purple-500/35 shadow-[0_0_50px_rgba(147,51,234,0.28)] p-5 space-y-4 my-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/45 flex items-center justify-center shrink-0">
              <Gem className="w-6 h-6 text-amber-400" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[17px] font-bold text-white truncate">
                {t.gemsCodesTitle}
              </h2>
              <p className="text-[12px] text-[#C4B5FD]">
                {t.aiChatRateLabel} = {settings.defaultMessageGemCost} 💎 · {t.imageRateLabel} ={" "}
                {settings.defaultImageGemCost} 💎
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-[#D4D4D8] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Gem Balance Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#281C0B] via-[#1B1209] to-[#120B1C] border border-amber-500/35 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] text-amber-200/80 font-medium">
                {t.currentGemsBalance}
              </div>
              <div className="text-[32px] font-extrabold text-amber-400 leading-tight tabular-nums">
                {userProfile.infiniteGems ? "∞" : userProfile.gems}
              </div>
            </div>
            <Gem className="w-10 h-10 text-amber-400/85" />
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenApiKeysStore();
            }}
            className="w-full h-10 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#7E22CE] hover:brightness-110 text-white font-bold text-[13px] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span>{t.apiStoreAndItemsBtn}</span>
          </button>
        </div>

        {/* Gem Recharge Packages & Prices */}
        <div className="rounded-2xl bg-[#140B26] border border-purple-500/25 p-4 space-y-3">
          <div className="text-[14px] font-bold text-white">{t.gemPackagesPricesTitle}</div>
          <div className="grid grid-cols-2 gap-2">
            {(settings.gemPackages || []).map((rawPack) => {
              const pack = localizeGemPackage(rawPack, language);
              return (
                <div
                  key={pack.id}
                  className={`rounded-xl p-2.5 border ${
                    pack.popular
                      ? "bg-[#22123F] border-amber-400/50"
                      : "bg-[#0D061A] border-purple-500/20"
                  }`}
                >
                  <div className="text-[11px] text-[#C4B5FD] truncate">{pack.title}</div>
                  <div className="text-[16px] font-extrabold text-amber-300 tabular-nums mt-0.5">
                    {pack.gems} 💎
                  </div>
                  <div className="text-[12px] font-semibold text-white mt-0.5" dir="ltr">
                    {pack.priceLabel}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact Links for Gem Top-Up */}
          <div className="pt-1 space-y-2">
            <div className="text-[12px] text-[#C4B5FD] font-medium">{t.rechargeContactHint}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {telegramHref && (
                <a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-3 rounded-xl bg-[#0088CC]/20 hover:bg-[#0088CC]/35 border border-[#0088CC]/50 text-[#7DD3FC] text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>{t.telegramRechargeBtn}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              )}

              {tiktokHref && (
                <a
                  href={tiktokHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-3 rounded-xl bg-pink-500/15 hover:bg-pink-500/30 border border-pink-400/45 text-pink-200 text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>{t.tiktokRechargeBtn}</span>
                </a>
              )}

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/45 text-emerald-200 text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-colors sm:col-span-2"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>{t.whatsappRechargeBtn}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Redeem Promo Code Section */}
        <form
          onSubmit={handleRedeem}
          className="rounded-2xl bg-[#140B26] border border-purple-500/25 p-4 space-y-3"
        >
          <div className="flex items-center gap-2 text-[14px] font-bold text-white">
            <Ticket className="w-4 h-4 text-amber-400" />
            <span>{t.redeemGiftCodeTitle}</span>
          </div>

          <input
            type="text"
            dir="ltr"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
            placeholder="ENTER-CODE"
            className="w-full h-11 rounded-xl bg-[#090412] border border-purple-500/30 px-4 text-[14px] font-mono text-white placeholder-[#71717A] outline-none focus:border-amber-400"
          />

          {notice && (
            <div
              className={`rounded-xl px-3 py-2 text-[12px] text-center border ${
                notice.type === "ok"
                  ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-200"
                  : "bg-red-950/50 border-red-500/40 text-red-200"
              }`}
            >
              {notice.text}
            </div>
          )}

          <button
            type="submit"
            disabled={busy || !codeInput.trim()}
            className="w-full h-11 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#111827] font-extrabold text-[13.5px] transition-colors cursor-pointer disabled:opacity-50"
          >
            {busy ? t.activatingCode : t.redeemCodeNowBtn}
          </button>
        </form>
      </div>
    </div>
  );
}

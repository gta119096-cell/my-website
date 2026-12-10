import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Gem,
  Globe,
  KeyRound,
  LogOut,
  Palette,
  Save,
  Shield,
  Sparkles,
  User,
  Volume2,
} from "lucide-react";
import {
  AiEngineConfig,
  AiModelId,
  Language,
  StoreCategory,
  StoreItem,
  UserProfileState,
} from "../types";
import { localizeStoreItem, Translations } from "../i18n";
import { AiModelAvatar } from "./Icons";
import {
  AvatarVisual,
  MessageFrameBox,
  ProfileFrameRing,
} from "./StoreArtwork";

interface SettingsProfileViewProps {
  userProfile: UserProfileState;
  items: StoreItem[];
  aiEngines: AiEngineConfig[];
  selectedAiId: AiModelId;
  language: Language;
  onSelectAi: (id: AiModelId) => void;
  onSaveAccount: (patch: Partial<UserProfileState>) => Promise<void>;
  onEquipItem: (category: StoreCategory, itemId: string) => Promise<void>;
  onOpenGemsModal: () => void;
  onLogout: () => void;
  onOpenStore: (category?: StoreCategory) => void;
  onGoToChat: () => void;
  t: Translations;
}

export function SettingsProfileView({
  userProfile,
  items,
  aiEngines,
  selectedAiId,
  language,
  onSelectAi,
  onSaveAccount,
  onEquipItem,
  onOpenGemsModal,
  onLogout,
  onOpenStore,
  onGoToChat,
  t,
}: SettingsProfileViewProps) {
  const [displayName, setDisplayName] = useState(userProfile.displayName);
  const [emailInput, setEmailInput] = useState(userProfile.email);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    setDisplayName(userProfile.displayName);
    setEmailInput(userProfile.email);
  }, [userProfile.displayName, userProfile.email]);

  const localizedItems = useMemo(
    () => items.map((i) => localizeStoreItem(i, language)),
    [items, language]
  );

  const avatars = localizedItems.filter((i) => i.category === "avatar");
  const profileFrames = localizedItems.filter(
    (i) =>
      i.category === "profile_frame" &&
      (i.price === 0 || userProfile.ownedItemIds.includes(i.id))
  );
  const messageFrames = localizedItems.filter(
    (i) =>
      i.category === "message_frame" &&
      (i.price === 0 || userProfile.ownedItemIds.includes(i.id))
  );
  const wallpapers = localizedItems.filter(
    (i) =>
      i.category === "wallpaper" &&
      (i.price === 0 || userProfile.ownedItemIds.includes(i.id))
  );
  const aiProfiles = localizedItems.filter(
    (i) =>
      i.category === "ai_profile" &&
      (i.price === 0 || userProfile.ownedItemIds.includes(i.id))
  );

  const activeAvatar = localizedItems.find((i) => i.id === userProfile.activeAvatarId);
  const activeFrame = localizedItems.find((i) => i.id === userProfile.activeProfileFrameId);
  const activeEngine = aiEngines.find((a) => a.id === selectedAiId) || aiEngines[0];

  const handleSave = async () => {
    setSaving(true);
    setSavedNotice(null);
    try {
      await onSaveAccount({
        displayName: displayName.trim() || "DarkGPT User",
      });
      setSavedNotice(t.savedAccountNotice);
      setTimeout(() => setSavedNotice(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-3 sm:px-6 pb-12 pt-3 bg-gradient-to-b from-[#090514] via-[#100922] to-[#080410]">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Profile & Account Card */}
        <section className="rounded-3xl bg-[#120B22]/95 border border-purple-500/25 p-5 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-[19px] font-bold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-purple-400" />
              <span>{t.profileAccountTitle}</span>
            </h2>
            <button
              type="button"
              onClick={onGoToChat}
              className="text-xs text-purple-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{t.goToChat}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[13px] text-[#C4B5FD] mb-1.5">
                {t.displayNameLabel}
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full h-11 rounded-2xl bg-[#0D0719] border border-purple-500/25 px-4 text-[14.5px] text-white outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[13px] text-[#C4B5FD]">
                  {t.registeredEmailLabel}
                </label>
                <button
                  type="button"
                  onClick={onLogout}
                  className="text-[11.5px] text-rose-300 hover:text-rose-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t.switchAccountBtn}</span>
                </button>
              </div>
              <input
                type="email"
                dir="ltr"
                readOnly
                value={emailInput}
                className="w-full h-11 rounded-2xl bg-[#0D0719]/75 border border-purple-500/20 px-4 text-[14px] text-[#A1A1AA] outline-none cursor-not-allowed"
              />
            </div>
          </div>

          {/* Current Framed Avatar + Header */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3">
              <ProfileFrameRing
                frameKey={activeFrame?.artworkKey}
                customImageUrl={activeFrame?.customImageUrl}
                sizeClass="w-16 h-16"
              >
                <AvatarVisual
                  artworkKey={activeAvatar?.artworkKey || "neon-oni"}
                  customImageUrl={activeAvatar?.customImageUrl}
                  className="w-full h-full"
                />
              </ProfileFrameRing>
              <div>
                <div className="text-[14px] font-semibold text-white">
                  {t.profileAvatarHeading}
                </div>
                <div className="text-[12px] text-[#A1A1AA]">
                  {t.profileAvatarSub}
                </div>
              </div>
            </div>
          </div>

          {/* Avatars 3-column grid */}
          <div className="grid grid-cols-3 gap-2.5">
            {avatars.map((av) => {
              const owned = av.price === 0 || userProfile.ownedItemIds.includes(av.id);
              const active = userProfile.activeAvatarId === av.id;
              return (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => {
                    if (owned) {
                      onEquipItem("avatar", av.id);
                    } else {
                      onOpenStore("avatar");
                    }
                  }}
                  className={`relative rounded-2xl p-2.5 flex flex-col items-center gap-2 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#281548] border-purple-400 shadow-[0_0_16px_rgba(168,85,247,0.35)]"
                      : "bg-[#150D26] border-purple-500/20 hover:border-purple-400/40"
                  }`}
                >
                  <AvatarVisual
                    artworkKey={av.artworkKey}
                    customImageUrl={av.customImageUrl}
                    className="w-14 h-14"
                  />
                  <span className="text-[11.5px] text-white font-medium truncate w-full text-center">
                    {av.title}
                  </span>
                  {!owned && (
                    <span className="text-[10px] text-amber-400 font-bold">
                      {av.price} 💎
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Purchased Profile Frames */}
          <div className="space-y-2.5 pt-2 border-t border-purple-500/20">
            <div className="flex items-center justify-between text-[13px]">
              <button
                type="button"
                onClick={() => onOpenStore("profile_frame")}
                className="text-amber-400 hover:text-amber-300 font-medium cursor-pointer"
              >
                {t.browseStoreFrames}
              </button>
              <span className="text-[#C4B5FD] font-semibold">{t.purchasedFramesTitle}</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onEquipItem("profile_frame", "none")}
                className={`rounded-2xl p-3 flex flex-col items-center gap-2 border transition-all cursor-pointer ${
                  userProfile.activeProfileFrameId === "none"
                    ? "bg-[#281548] border-purple-400"
                    : "bg-[#150D26] border-purple-500/20 hover:border-purple-400/40"
                }`}
              >
                <div className="w-14 h-14 flex items-center justify-center">
                  <AvatarVisual
                    artworkKey={activeAvatar?.artworkKey || "neon-oni"}
                    customImageUrl={activeAvatar?.customImageUrl}
                    className="w-12 h-12"
                  />
                </div>
                <span className="text-[12px] text-white font-medium">{t.noFrameLabel}</span>
              </button>

              {profileFrames.map((pf) => {
                const active = userProfile.activeProfileFrameId === pf.id;
                return (
                  <button
                    key={pf.id}
                    type="button"
                    onClick={() => onEquipItem("profile_frame", pf.id)}
                    className={`rounded-2xl p-3 flex flex-col items-center gap-2 border transition-all cursor-pointer ${
                      active
                        ? "bg-[#281548] border-purple-400 shadow-[0_0_16px_rgba(168,85,247,0.35)]"
                        : "bg-[#150D26] border-purple-500/20 hover:border-purple-400/40"
                    }`}
                  >
                    <ProfileFrameRing
                      frameKey={pf.artworkKey}
                      customImageUrl={pf.customImageUrl}
                      sizeClass="w-14 h-14"
                    >
                      <AvatarVisual
                        artworkKey={activeAvatar?.artworkKey || "neon-oni"}
                        customImageUrl={activeAvatar?.customImageUrl}
                        className="w-full h-full"
                      />
                    </ProfileFrameRing>
                    <span className="text-[12px] text-white font-medium truncate w-full text-center">
                      {pf.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Save Account Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-emerald-400">
              <Shield className="w-4 h-4" />
              <span>
                {t.currentPlanLabel} {userProfile.plan}
              </span>
            </div>

            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="h-11 px-6 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#7E22CE] hover:brightness-110 text-white font-bold text-[14px] inline-flex items-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.35)] cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "..." : t.saveAccount}</span>
            </button>
          </div>

          {savedNotice && (
            <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-3 py-2 text-xs text-emerald-200 text-center">
              {savedNotice}
            </div>
          )}
        </section>

        {/* Gems & API Keys Store Card */}
        <section className="rounded-3xl bg-[#120B22]/95 border border-purple-500/25 p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-[17px] font-bold text-white">{t.gemsApiStoreTitle}</h3>
              <p className="text-[12.5px] text-[#A1A1AA] mt-0.5">
                {t.gemsApiStoreDesc}
              </p>
            </div>
            <div className="w-11 h-11 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center shrink-0">
              <Gem className="w-5 h-5 text-amber-400" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onOpenStore("api_key")}
              className="h-11 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#7E22CE] text-white font-bold text-[13.5px] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              <span>{t.apiKeysStoreBtn}</span>
            </button>
            <button
              type="button"
              onClick={onOpenGemsModal}
              className="h-11 rounded-2xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#111827] font-bold text-[13px] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Gem className="w-4 h-4" />
              <span>{t.rechargeCodeBtn}</span>
            </button>
          </div>
        </section>

        {/* AI Engines Card */}
        <section className="rounded-3xl bg-[#120B22]/95 border border-purple-500/25 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[17px] font-bold text-white">{t.aiEnginesSectionTitle}</h3>
            <span className="text-[12px] text-[#C4B5FD]">
              {activeEngine?.name} · {activeEngine?.subtitle || "Active"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {aiEngines.map((engine) => {
              const active = engine.id === selectedAiId;
              return (
                <button
                  key={engine.id}
                  type="button"
                  onClick={() => onSelectAi(engine.id)}
                  className={`rounded-2xl p-3 flex flex-col items-center gap-2 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#2A154A] border-purple-400 shadow-[0_0_16px_rgba(168,85,247,0.35)]"
                      : "bg-[#150D26] border-purple-500/20 hover:border-purple-400/40"
                  }`}
                >
                  <AiModelAvatar
                    aiId={engine.id}
                    imageSrc={engine.imageSrc}
                    className="w-11 h-11"
                    preferPhoto
                  />
                  <span className="text-[13px] font-semibold text-white truncate w-full text-center">
                    {engine.name}
                  </span>
                  <span className="text-[10.5px] text-amber-300">
                    {engine.gemCostPerMessage > 0
                      ? `${engine.gemCostPerMessage} ${t.gemsPerMsgSuffix}`
                      : t.freeLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Toggles Section */}
        <section className="rounded-3xl bg-[#120B22]/95 border border-purple-500/25 p-5 space-y-3">
          {[
            {
              key: "autoWebSearch" as const,
              title: t.autoWebSearchTitle,
              desc: t.autoWebSearchDesc,
              icon: <Globe className="w-5 h-5 text-purple-300" />,
              value: userProfile.autoWebSearch,
            },
            {
              key: "soundEnabled" as const,
              title: t.soundTitle,
              desc: t.soundDesc,
              icon: <Volume2 className="w-5 h-5 text-purple-300" />,
              value: userProfile.soundEnabled,
            },
            {
              key: "compactMessages" as const,
              title: t.compactTitle,
              desc: t.compactDesc,
              icon: <Palette className="w-5 h-5 text-purple-300" />,
              value: userProfile.compactMessages,
            },
          ].map((row) => (
            <div
              key={row.key}
              className="flex items-center justify-between gap-3 rounded-2xl bg-[#170E2C] border border-purple-500/15 p-3.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#241642] flex items-center justify-center shrink-0">
                  {row.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold text-white truncate">{row.title}</div>
                  <div className="text-[12px] text-[#A1A1AA] truncate">{row.desc}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSaveAccount({ [row.key]: !row.value })}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                  row.value ? "bg-[#A855F7]" : "bg-[#2D2442]"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    row.value ? "-translate-x-5 rtl:-translate-x-5 ltr:translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          ))}
        </section>

        {/* AI Profile Picker */}
        <section className="rounded-3xl bg-[#120B22]/95 border border-purple-500/25 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{t.aiProfileHeading}</span>
            </h3>
            <button
              type="button"
              onClick={() => onOpenStore("ai_profile")}
              className="text-xs text-amber-400 hover:text-amber-300 cursor-pointer"
            >
              {t.buyAiProfilesLink}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onEquipItem("ai_profile", "auto")}
              className={`rounded-2xl p-3 flex flex-col items-center gap-2 border cursor-pointer ${
                userProfile.activeAiProfileId === "auto"
                  ? "bg-[#2A154A] border-purple-400"
                  : "bg-[#150D26] border-purple-500/20"
              }`}
            >
              <AiModelAvatar aiId={selectedAiId} className="w-12 h-12" preferPhoto />
              <span className="text-[12.5px] text-white font-medium">{t.autoPerEngineLabel}</span>
            </button>

            {aiProfiles.map((ap) => (
              <button
                key={ap.id}
                type="button"
                onClick={() => onEquipItem("ai_profile", ap.id)}
                className={`rounded-2xl p-3 flex flex-col items-center gap-2 border cursor-pointer ${
                  userProfile.activeAiProfileId === ap.id
                    ? "bg-[#2A154A] border-purple-400"
                    : "bg-[#150D26] border-purple-500/20"
                }`}
              >
                <AvatarVisual
                  artworkKey={ap.artworkKey}
                  customImageUrl={ap.customImageUrl}
                  className="w-12 h-12"
                />
                <span className="text-[12.5px] text-white font-medium truncate w-full text-center">
                  {ap.title}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Message Frames Section */}
        <section className="rounded-3xl bg-[#120B22]/95 border border-purple-500/25 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-bold text-white">{t.messageFramesHeading}</h3>
            <button
              type="button"
              onClick={() => onOpenStore("message_frame")}
              className="text-xs text-amber-400 hover:text-amber-300 cursor-pointer"
            >
              {t.buyNewFramesLink}
            </button>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onEquipItem("message_frame", "none")}
              className={`w-full rounded-2xl p-3.5 text-center border text-[13.5px] font-medium cursor-pointer ${
                userProfile.activeMessageFrameId === "none"
                  ? "bg-[#2A154A] border-purple-400 text-white"
                  : "bg-[#150D26] border-purple-500/20 text-[#D4D4D8]"
              }`}
            >
              {t.noFrameDefaultLabel}
            </button>

            {messageFrames.map((mf) => {
              const active = userProfile.activeMessageFrameId === mf.id;
              return (
                <button
                  key={mf.id}
                  type="button"
                  onClick={() => onEquipItem("message_frame", mf.id)}
                  className={`w-full rounded-2xl p-3 flex items-center justify-between gap-3 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#2A154A] border-purple-400 shadow-[0_0_16px_rgba(168,85,247,0.3)]"
                      : "bg-[#150D26] border-purple-500/20 hover:border-purple-400/40"
                  }`}
                >
                  <span className="text-[13px] text-white font-semibold truncate">{mf.title}</span>
                  <MessageFrameBox
                    frameKey={mf.artworkKey}
                    customImageUrl={mf.customImageUrl}
                    className="w-40 py-1.5 px-2 shrink-0"
                  >
                    <span className="text-[11px] text-white">{t.framePreviewLabel}</span>
                  </MessageFrameBox>
                </button>
              );
            })}
          </div>
        </section>

        {/* Wallpapers Section */}
        <section className="rounded-3xl bg-[#120B22]/95 border border-purple-500/25 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-bold text-white">{t.wallpapersHeading}</h3>
            <button
              type="button"
              onClick={() => onOpenStore("wallpaper")}
              className="text-xs text-amber-400 hover:text-amber-300 cursor-pointer"
            >
              Auto (Per AI Engine)
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onEquipItem("wallpaper", "auto")}
              className={`rounded-2xl p-3.5 text-center border flex flex-col items-center justify-center gap-1.5 min-h-[110px] cursor-pointer ${
                userProfile.activeWallpaperId === "auto"
                  ? "bg-[#2A154A] border-purple-400 text-white"
                  : "bg-[#150D26] border-purple-500/20 text-[#D4D4D8]"
              }`}
            >
              <div className="text-[13.5px] font-bold">Auto · Per AI Engine</div>
              <div className="text-[11px] text-[#C4B5FD]">{t.autoPerAiInterface}</div>
            </button>

            {wallpapers.map((wp) => {
              const active = userProfile.activeWallpaperId === wp.id;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => onEquipItem("wallpaper", wp.id)}
                  className={`rounded-2xl p-2.5 border flex flex-col items-center gap-2 cursor-pointer ${
                    active
                      ? "bg-[#2A154A] border-purple-400"
                      : "bg-[#150D26] border-purple-500/20"
                  }`}
                >
                  {wp.customImageUrl ? (
                    <img
                      src={wp.customImageUrl}
                      alt={wp.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-16 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="w-full h-16 rounded-xl bg-gradient-to-b from-[#1E1038] to-[#0A0614] flex items-center justify-center">
                      <AvatarVisual artworkKey={wp.artworkKey} className="w-11 h-11" />
                    </div>
                  )}
                  <span className="text-[12px] text-white font-medium truncate w-full text-center">
                    {wp.title}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

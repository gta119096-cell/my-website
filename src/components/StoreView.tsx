import React, { useMemo, useState } from "react";
import {
  Bot,
  Check,
  Crown,
  Gem,
  Menu,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  Language,
  PublicPlatformSettings,
  StoreCategory,
  StoreItem,
  UserProfileState,
} from "../types";
import { localizeStoreItem, Translations } from "../i18n";
import { AvatarVisual, StoreItemPreview } from "./StoreArtwork";

interface StoreViewProps {
  items: StoreItem[];
  userProfile: UserProfileState;
  settings: PublicPlatformSettings;
  language: Language;
  onBuyItem: (itemId: string) => Promise<void>;
  onEquipItem: (category: StoreCategory, itemId: string) => Promise<void>;
  onOpenGemsModal: () => void;
  onOpenSettings: () => void;
  onGoToChat: () => void;
  onOpenSidebar: () => void;
  t: Translations;
}

const STORE_CATEGORY_KEYS: StoreCategory[] = [
  "profile_frame",
  "message_frame",
  "avatar",
  "wallpaper",
  "ai_profile",
  "api_key",
];

export function StoreView({
  items,
  userProfile,
  settings,
  language,
  onBuyItem,
  onEquipItem,
  onOpenGemsModal,
  onOpenSettings,
  onGoToChat,
  onOpenSidebar,
  t,
}: StoreViewProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | StoreCategory>("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const localizedItems = useMemo(
    () => items.map((item) => localizeStoreItem(item, language)),
    [items, language]
  );

  const activeAvatarItem = useMemo(
    () => localizedItems.find((i) => i.id === userProfile.activeAvatarId),
    [localizedItems, userProfile.activeAvatarId]
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return localizedItems.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        t.categoryLabels[item.category].toLowerCase().includes(q)
      );
    });
  }, [localizedItems, selectedCategory, search, t.categoryLabels]);

  const ownedCount = userProfile.ownedItemIds.length;

  const isEquipped = (item: StoreItem): boolean => {
    switch (item.category) {
      case "avatar":
        return userProfile.activeAvatarId === item.id;
      case "profile_frame":
        return userProfile.activeProfileFrameId === item.id;
      case "message_frame":
        return userProfile.activeMessageFrameId === item.id;
      case "wallpaper":
        return userProfile.activeWallpaperId === item.id;
      case "ai_profile":
        return userProfile.activeAiProfileId === item.id;
      default:
        return false;
    }
  };

  const handleAction = async (item: StoreItem) => {
    const owned = userProfile.ownedItemIds.includes(item.id) || item.price === 0;
    setBusyId(item.id);
    setStatusMsg(null);
    try {
      if (owned) {
        if (item.category !== "api_key") {
          await onEquipItem(item.category, item.id);
          setStatusMsg(`${t.activatedPrefix} ${item.title}`);
        }
      } else {
        await onBuyItem(item.id);
        setStatusMsg(`${t.purchasedPrefix} ${item.title}`);
      }
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : t.actionFailed);
    } finally {
      setBusyId(null);
    }
  };

  const displayHeadline =
    language === "ar"
      ? settings.storeHeadline || t.storeDefaultHeadline
      : t.storeDefaultHeadline;
  const displayDesc =
    language === "ar"
      ? settings.storeDescription || t.storeDefaultDesc
      : t.storeDefaultDesc;

  return (
    <div
      className="flex-1 overflow-y-auto px-3 sm:px-6 pb-10 pt-2 bg-gradient-to-b from-[#090514] via-[#100922] to-[#080410] relative"
      style={
        settings.storeBackgroundUrl
          ? {
              backgroundImage: `linear-gradient(to bottom, rgba(9,5,20,0.84), rgba(8,4,16,0.92)), url(${settings.storeBackgroundUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Top Store Navigation Card */}
        <div className="rounded-3xl bg-[#120B22]/90 border border-purple-500/25 p-4 sm:p-5 space-y-3.5 shadow-[0_12px_40px_rgba(88,28,135,0.2)]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {settings.storeAvatarUrl ? (
                <img
                  src={settings.storeAvatarUrl}
                  alt={settings.storeName || "Dark gpt"}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-2xl object-cover border border-purple-400/40 shrink-0"
                />
              ) : (
                <AvatarVisual artworkKey="beast-panther" className="w-11 h-11 rounded-2xl shrink-0" />
              )}
              <div className="min-w-0">
                <div className="text-[18px] font-bold text-white truncate">
                  {settings.storeName || "Dark gpt"}
                </div>
                <div className="text-[12.5px] text-[#C4B5FD] truncate">
                  {t.storeSubtitle}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSidebar}
              className="w-11 h-11 rounded-2xl bg-[#1C1233] border border-purple-500/25 flex items-center justify-center text-white hover:bg-[#261845] transition-colors cursor-pointer shrink-0"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#A1A1AA] absolute end-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`${t.storeSearchPlaceholder} (${settings.storeName || "Dark gpt"})...`}
              className="w-full h-11 rounded-2xl bg-[#0D0719] border border-purple-500/25 ps-4 pe-10 text-[14px] text-white placeholder-[#71717A] outline-none focus:border-purple-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOpenSettings}
              className="h-11 rounded-2xl bg-[#1B1130] hover:bg-[#251742] border border-purple-500/25 text-[#E4E4E7] text-[13.5px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-purple-300" />
              <span>
                {t.storeSettingsCount} ({ownedCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="h-11 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#7E22CE] hover:brightness-110 text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{t.storeShopAll}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onGoToChat}
            className="w-full h-11 rounded-2xl bg-[#140D26] hover:bg-[#1D1336] border border-purple-500/25 text-[#F4F4F5] text-[14px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Bot className="w-4 h-4 text-amber-400" />
            <span>{t.goToChat}</span>
          </button>
        </div>

        {/* Hero Banner Card */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#1D1036] via-[#140B26] to-[#0E071B] border border-purple-500/30 p-6 text-center overflow-hidden shadow-2xl">
          {settings.storeBannerUrl && (
            <img
              src={settings.storeBannerUrl}
              alt="Store banner"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
            />
          )}
          <div className="relative z-10 flex flex-col items-center space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1C112E] border border-amber-400/40 px-4 py-1.5 text-[12.5px] font-medium text-amber-300">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              <span>
                {settings.storeName} · {t.storeRoyalBadge}
              </span>
            </div>

            <h1 className="text-[26px] sm:text-[32px] font-extrabold text-white tracking-tight">
              {displayHeadline}
            </h1>

            <p className="text-[13.5px] sm:text-[14.5px] text-[#C4B5FD] max-w-md leading-relaxed">
              {displayDesc}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 w-full max-w-xs">
              <button
                type="button"
                onClick={onOpenGemsModal}
                className="w-full h-12 rounded-2xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#111827] font-bold text-[15px] inline-flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(245,158,11,0.35)] transition-all cursor-pointer"
              >
                <Gem className="w-4 h-4" />
                <span>
                  {t.yourBalanceLabel}: {userProfile.infiniteGems ? "∞" : userProfile.gems}{" "}
                  {t.gemsLabel} · {t.rechargeSlashCode}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenSettings}
                className="w-full h-11 rounded-2xl bg-[#18102B] hover:bg-[#23173F] border border-purple-400/25 text-white text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-purple-300" />
                <span>{t.storeSettingsCount}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Status Toast */}
        {statusMsg && (
          <div className="rounded-2xl bg-purple-600/20 border border-purple-400/40 px-4 py-2.5 text-sm text-purple-100 text-center">
            {statusMsg}
          </div>
        )}

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`h-10 px-4 rounded-2xl text-[13.5px] font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "bg-gradient-to-r from-[#A855F7] to-[#7E22CE] text-white shadow-[0_0_16px_rgba(168,85,247,0.4)]"
                : "bg-[#150E26] border border-purple-500/25 text-[#D4D4D8] hover:text-white"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {t.mainAllDesigns} ({items.length})
            </span>
          </button>

          {STORE_CATEGORY_KEYS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`h-10 px-4 rounded-2xl text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#7E22CE] text-white border border-purple-300/40"
                  : "bg-[#150E26] border border-purple-500/20 text-[#C4B5FD] hover:bg-[#1E1436]"
              }`}
            >
              {t.categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-white font-bold text-[17px]">
            <Crown className="w-4 h-4 text-amber-400" />
            <span>
              {selectedCategory === "all"
                ? `${t.mostFeaturedIn} ${settings.storeName} (${filteredItems.length})`
                : `${t.categoryLabels[selectedCategory]} (${filteredItems.length})`}
            </span>
          </div>
        </div>

        {/* 2-Column Product Cards Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {filteredItems.map((item, idx) => {
            const owned = userProfile.ownedItemIds.includes(item.id) || item.price === 0;
            const equipped = isEquipped(item);
            const busy = busyId === item.id;

            return (
              <div
                key={item.id}
                className="relative rounded-3xl bg-[#130C22]/95 border border-purple-500/25 p-3 sm:p-4 flex flex-col justify-between gap-3 hover:border-purple-400/50 transition-all shadow-lg"
              >
                {/* Numbered Crown Badge */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1F1435] border border-amber-400/35 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                    <span>{item.orderNumber || idx + 1}</span>
                    <Crown className="w-3 h-3 text-amber-400" />
                  </span>
                </div>

                {/* Preview Artwork */}
                <div className="h-28 flex items-center justify-center py-1">
                  <StoreItemPreview
                    item={item}
                    avatarKey={activeAvatarItem?.artworkKey || "neon-oni"}
                    previewText={t.welcomePreviewText}
                  />
                </div>

                {/* Metadata */}
                <div className="space-y-1">
                  <div className="text-[11px] font-medium text-purple-300 truncate">
                    {t.categoryLabels[item.category]} · {t.rarityLabels[item.rarity] || item.rarity}
                  </div>
                  <h3 className="text-[14.5px] font-bold text-white truncate">
                    {item.title}
                  </h3>
                  <p className="text-[12px] text-[#A1A1AA] line-clamp-2 min-h-[34px]">
                    {item.description}
                  </p>
                </div>

                {/* Price + CTA */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#D4D4D8]">{t.rarityLabels[item.rarity]}</span>
                    <span className="font-bold text-amber-400 inline-flex items-center gap-1">
                      {item.price === 0 ? t.freeLabel : `${item.price} ${t.gemsLabel}`}
                      <Gem className="w-3.5 h-3.5 text-amber-400" />
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleAction(item)}
                    className={`w-full h-10 rounded-2xl text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      equipped
                        ? "bg-emerald-600/25 border border-emerald-400/50 text-emerald-300"
                        : owned
                        ? "bg-[#311A5A] hover:bg-[#3F2273] border border-purple-400/40 text-white"
                        : "bg-gradient-to-r from-[#A855F7] to-[#7E22CE] hover:brightness-110 text-white shadow-[0_0_16px_rgba(168,85,247,0.35)]"
                    }`}
                  >
                    {equipped ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{t.activatedBtn}</span>
                      </>
                    ) : owned ? (
                      <span>{t.activateBtn}</span>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>{t.buyBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

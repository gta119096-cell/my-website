import React, { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Bot,
  Copy,
  Gem,
  Globe,
  KeyRound,
  Plus,
  Power,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  ShoppingBag,
  Ticket,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import {
  ADMIN_EMAIL,
  AdminPlatformSettings,
  AiEngineConfig,
  GemPackage,
  PromoCode,
  RarityTier,
  StoreCategory,
  StoreItem,
  UserProfileState,
  isAdminEmail,
} from "../types";
import { Translations } from "../i18n";
import { StoreItemPreview } from "./StoreArtwork";

interface AdminPanelViewProps {
  currentEmail: string;
  authToken: string | null;
  items: StoreItem[];
  aiEngines: AiEngineConfig[];
  onRefreshPlatform: () => Promise<void>;
  onGoToChat: () => void;
  t: Translations;
}

const ARTWORK_PRESETS = [
  { value: "wolf-darkgpt", label: "الذئب البنفسجي DarkGPT" },
  { value: "imperial-dragon", label: "إطار التنين الإمبراطوري" },
  { value: "white-dragon-fire", label: "إطار التنينين والنار" },
  { value: "purple-thorns", label: "إطار الأشواك القوطية" },
  { value: "white-tiger", label: "إطار الأسد / النمر الملكي" },
  { value: "samurai-moon", label: "إطار الأوني الأزرق" },
  { value: "fiery-dragon", label: "إطار التنين الناري" },
  { value: "purple-crest-msg", label: "إطار رسالة القمة البنفسجية" },
  { value: "ruby-dragon-msg", label: "إطار رسالة النسر الذهبي" },
  { value: "thorns-msg", label: "إطار رسالة الأشواك" },
  { value: "ghost-skull", label: "الوحش ذو القرون الفضية" },
  { value: "neon-oni", label: "Blue Neon Oni" },
  { value: "beast-panther", label: "الوحش الناري" },
  { value: "api-key-gold", label: "مفتاح API ذهبي" },
];

type AdminTab = "users" | "store" | "ais" | "promos" | "site" | "api";

export function AdminPanelView({
  currentEmail,
  authToken,
  items,
  aiEngines,
  onRefreshPlatform,
  onGoToChat,
  t,
}: AdminPanelViewProps) {
  const [tab, setTab] = useState<AdminTab>("users");
  const [users, setUsers] = useState<UserProfileState[]>([]);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [adminSettings, setAdminSettings] = useState<AdminPlatformSettings | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Users search & custom charge
  const [userSearch, setUserSearch] = useState("");
  const [customChargeAmt, setCustomChargeAmt] = useState("100");
  const [targetUserEmail, setTargetUserEmail] = useState("");
  const [targetUserGems, setTargetUserGems] = useState("500");

  // Store item filter & create form
  const [storeFilter, setStoreFilter] = useState<"all" | StoreCategory>("all");
  const [newCategory, setNewCategory] = useState<StoreCategory>("profile_frame");
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newPrice, setNewPrice] = useState("100");
  const [newFreeChecked, setNewFreeChecked] = useState(false);
  const [newRarity, setNewRarity] = useState<RarityTier>("exclusive");
  const [newArtwork, setNewArtwork] = useState("wolf-darkgpt");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newGemsGrant, setNewGemsGrant] = useState("");
  const [priceDrafts, setPriceDrafts] = useState<Record<string, string>>({});

  // AI Engines create & drafts
  const [aiId, setAiId] = useState("");
  const [aiName, setAiName] = useState("");
  const [aiSubtitle, setAiSubtitle] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiGemCost, setAiGemCost] = useState("5");
  const [aiImage, setAiImage] = useState("");
  const [aiBgUrl, setAiBgUrl] = useState("");
  const [aiColor, setAiColor] = useState("#A855F7");
  const [engineDrafts, setEngineDrafts] = useState<Record<string, AiEngineConfig>>({});

  // Gem packages
  const [newPackTitle, setNewPackTitle] = useState("");
  const [newPackGems, setNewPackGems] = useState("250");
  const [newPackPrice, setNewPackPrice] = useState("$2");

  // Promo code generator
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [promoGemsInput, setPromoGemsInput] = useState("100");
  const [promoMaxUsesInput, setPromoMaxUsesInput] = useState("50");

  // Broadcast Notification
  const [notifTitle, setNotifTitle] = useState("");
  const [notifMsg, setNotifMsg] = useState("");
  const [notifLevel, setNotifLevel] = useState<"info" | "warning" | "promo">("info");

  const authHeaders = useMemo(() => {
    const h: Record<string, string> = {
      "Content-Type": "application/json",
      "X-Requested-With": "DarkGPT",
    };
    if (authToken) h.Authorization = `Bearer ${authToken}`;
    return h;
  }, [authToken]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchOverview = async () => {
    const res = await fetch("/api/admin/overview", {
      headers: authHeaders,
    });
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users || []);
      setAdminSettings(data.settings || null);
      setPromoCodes(data.promoCodes || []);
    }
  };

  useEffect(() => {
    if (isAdminEmail(currentEmail)) {
      fetchOverview();
    }
  }, [currentEmail, authToken]);

  useEffect(() => {
    const map: Record<string, AiEngineConfig> = {};
    for (const eng of aiEngines) {
      map[eng.id] = { ...eng };
    }
    setEngineDrafts(map);
  }, [aiEngines]);

  if (!isAdminEmail(currentEmail)) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-center">
        <div className="rounded-3xl bg-red-950/30 border border-red-500/35 p-6 max-w-sm">
          <div className="text-red-300 font-bold text-lg mb-1">وصول مرفوض</div>
          <p className="text-sm text-red-200/80">
            هذه الإدارة محجوزة حصرياً للبريد {ADMIN_EMAIL}
          </p>
        </div>
      </div>
    );
  }

  const handleImageUpload = (file: File | undefined, onLoaded: (url: string) => void) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== "string") return;
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({ dataUrl: reader.result, filename: file.name }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.url) {
          onLoaded(data.url);
          showToast("تم رفع الصورة وحفظها على الخادم بنجاح");
          return;
        }
      }
      onLoaded(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const finalPrice = newFreeChecked ? 0 : Math.max(0, Number(newPrice) || 0);
    const res = await fetch("/api/admin/items/upsert", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        category: newCategory,
        title: newTitle.trim(),
        description: newDesc.trim() || "تصميم حصري مضاف من الإدارة",
        price: finalPrice,
        rarity: finalPrice === 0 ? "free" : newRarity,
        artworkKey: newArtwork,
        customImageUrl: newImageUrl.trim() || undefined,
        gemsGrant: newGemsGrant ? Number(newGemsGrant) : undefined,
        enabled: true,
      }),
    });
    if (res.ok) {
      setNewTitle("");
      setNewDesc("");
      setNewImageUrl("");
      setNewGemsGrant("");
      await onRefreshPlatform();
      await fetchOverview();
      showToast("تمت إضافة العنصر إلى المتجر بنجاح");
    }
  };

  const handleUpdateItemPrice = async (item: StoreItem) => {
    const draft = priceDrafts[item.id];
    const parsedPrice = draft !== undefined ? Math.max(0, Number(draft) || 0) : item.price;
    const res = await fetch("/api/admin/items/upsert", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        ...item,
        price: parsedPrice,
        rarity: parsedPrice === 0 ? "free" : item.rarity === "free" ? "exclusive" : item.rarity,
      }),
    });
    if (res.ok) {
      await onRefreshPlatform();
      showToast(`تم تحديث سعر "${item.title}" إلى ${parsedPrice} جوهرة`);
    }
  };

  const handleToggleItemEnabled = async (item: StoreItem) => {
    const res = await fetch("/api/admin/items/upsert", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({ ...item, enabled: !item.enabled }),
    });
    if (res.ok) {
      await onRefreshPlatform();
      showToast(item.enabled ? "تم إخفاء العنصر" : "تم تفعيل العنصر");
    }
  };

  const handleDeleteItem = async (id: string) => {
    const res = await fetch(`/api/admin/items/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: authHeaders,
    });
    if (res.ok) {
      await onRefreshPlatform();
      showToast("تم حذف العنصر");
    }
  };

  const handleSyncDefaults = async () => {
    const res = await fetch("/api/admin/items/sync-defaults", {
      method: "POST",
      headers: authHeaders,
    });
    if (res.ok) {
      await onRefreshPlatform();
      showToast("تمت مزامنة واستعادة العناصر والنماذج الافتراضية");
    }
  };

  const handleCreateOrUpdateAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiName.trim()) return;
    const slug = (aiId.trim() || aiName.trim()).toLowerCase().replace(/[^a-z0-9-_]/g, "-");
    const res = await fetch("/api/admin/ais/upsert", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        id: slug,
        name: aiName.trim(),
        subtitle: aiSubtitle.trim() || "Admin Custom AI",
        systemPrompt: aiPrompt.trim() || undefined,
        gemCostPerMessage: Math.max(0, Number(aiGemCost) || 0),
        accentColor: aiColor,
        imageSrc: aiImage.trim() || undefined,
        chatBackgroundUrl: aiBgUrl.trim() || undefined,
        enabled: true,
      }),
    });
    if (res.ok) {
      setAiId("");
      setAiName("");
      setAiSubtitle("");
      setAiPrompt("");
      setAiImage("");
      setAiBgUrl("");
      setAiGemCost("5");
      await onRefreshPlatform();
      showToast("تم حفظ نموذج الذكاء الاصطناعي بنجاح");
    }
  };

  const handleSaveExistingEngine = async (engId: string) => {
    const draft = engineDrafts[engId];
    if (!draft) return;
    const res = await fetch("/api/admin/ais/upsert", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify(draft),
    });
    if (res.ok) {
      await onRefreshPlatform();
      showToast(`تم حفظ تغييرات ${draft.name} وخلفيته وبروفايله`);
    }
  };

  const handleDeleteAi = async (id: string) => {
    const res = await fetch(`/api/admin/ais/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: authHeaders,
    });
    if (res.ok) {
      await onRefreshPlatform();
      showToast("تم حذف المحرك");
    }
  };

  const handleUpdateUser = async (
    email: string,
    patch: {
      gems?: number;
      deltaGems?: number;
      infiniteGems?: boolean;
      plan?: "Standard" | "VIP" | "Admin";
    }
  ) => {
    const res = await fetch("/api/admin/users/update", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({ targetEmail: email, ...patch }),
    });
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users || []);
      await onRefreshPlatform();
      showToast(`تم تحديث حساب ${email}`);
    }
  };

  const saveSettingsPatch = async (patch: Partial<AdminPlatformSettings>, msg: string) => {
    const merged = adminSettings ? { ...adminSettings, ...patch } : patch;
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify(merged),
    });
    if (res.ok) {
      const data = await res.json();
      setAdminSettings(data.settings);
      await onRefreshPlatform();
      showToast(msg);
    }
  };

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/promos/create", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        code: promoCodeInput.trim(),
        gems: Math.max(1, Number(promoGemsInput) || 100),
        maxUses: Math.max(1, Number(promoMaxUsesInput) || 1),
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setPromoCodes(data.promoCodes || []);
      setPromoCodeInput("");
      showToast("تم إنشاء كود الجواهر بنجاح");
    } else {
      showToast(data.error || "تعذر إنشاء الكود");
    }
  };

  const handleDeletePromo = async (code: string) => {
    const res = await fetch(`/api/admin/promos/${encodeURIComponent(code)}`, {
      method: "DELETE",
      headers: authHeaders,
    });
    if (res.ok) {
      const data = await res.json();
      setPromoCodes(data.promoCodes || []);
      showToast("تم حذف الكود");
    }
  };

  const handleSendNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/notifications", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        title: notifTitle,
        message: notifMsg,
        level: notifLevel,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setAdminSettings(data.settings);
      setNotifTitle("");
      setNotifMsg("");
      await onRefreshPlatform();
      showToast("تم إرسال الإشعار للجميع");
    }
  };

  const filteredUsers = users.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      u.email.toLowerCase().includes(q) ||
      u.displayName.toLowerCase().includes(q)
    );
  });

  const filteredStoreItems = items.filter((i) =>
    storeFilter === "all" ? true : i.category === storeFilter
  );

  const parsedCustomAmt = Math.max(1, Math.floor(Number(customChargeAmt) || 100));

  return (
    <div
      className="flex-1 overflow-y-auto px-3 sm:px-6 pb-12 pt-3 bg-gradient-to-b from-[#090514] via-[#120926] to-[#080410]"
      dir={t.dir}
    >
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Exclusive Admin Header + Quick Maintenance Toggle */}
        <div className="rounded-3xl bg-gradient-to-r from-[#28130A] via-[#1D1036] to-[#120B22] border border-amber-400/45 p-5 flex flex-wrap items-center justify-between gap-3 shadow-[0_0_30px_rgba(245,158,11,0.18)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="text-[18px] font-bold text-white">{t.adminHeaderTitle}</div>
              <div className="text-[12px] text-emerald-300 font-medium" dir="ltr">
                {ADMIN_EMAIL}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {adminSettings && (
              <button
                type="button"
                onClick={() =>
                  saveSettingsPatch(
                    { maintenanceMode: !adminSettings.maintenanceMode },
                    !adminSettings.maintenanceMode
                      ? t.adminMaintOnNotice
                      : t.adminMaintOffNotice
                  )
                }
                className={`h-10 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer border ${
                  adminSettings.maintenanceMode
                    ? "bg-emerald-600/25 border-emerald-400/45 text-emerald-200"
                    : "bg-red-950/60 border-red-500/45 text-red-200"
                }`}
              >
                <Power className="w-4 h-4" />
                <span>
                  {adminSettings.maintenanceMode
                    ? t.adminOpenSiteBtn
                    : t.adminMaintBtn}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onGoToChat}
              className="h-10 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold cursor-pointer"
            >
              {t.adminBackToChat}
            </button>
          </div>
        </div>

        {toast && (
          <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/40 px-4 py-2.5 text-sm text-emerald-200 text-center">
            {toast}
          </div>
        )}

        {/* Scrollable Admin Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: "users" as const, label: t.adminTabUsers, icon: <Users className="w-4 h-4" /> },
            { id: "store" as const, label: t.adminTabStore, icon: <ShoppingBag className="w-4 h-4" /> },
            { id: "ais" as const, label: t.adminTabAis, icon: <Bot className="w-4 h-4" /> },
            { id: "promos" as const, label: t.adminTabPromos, icon: <Ticket className="w-4 h-4" /> },
            { id: "site" as const, label: t.adminTabSite, icon: <Globe className="w-4 h-4" /> },
            { id: "api" as const, label: t.adminTabApi, icon: <KeyRound className="w-4 h-4" /> },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`h-11 px-4 rounded-2xl text-[13px] font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                tab === item.id
                  ? "bg-gradient-to-r from-[#A855F7] to-[#7E22CE] text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                  : "bg-[#150E26] border border-purple-500/25 text-[#E4E4E7] hover:bg-[#1E1436]"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: USERS & GEM RECHARGE */}
        {tab === "users" && (
          <div className="space-y-4">
            <div className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#A1A1AA] absolute end-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="ابحث بالاسم أو البريد الإلكتروني لشحن الجواهر..."
                  className="w-full h-11 rounded-2xl bg-[#0D0719] border border-purple-500/25 ps-4 pe-10 text-sm text-white outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-[#C4B5FD] font-semibold">مبلغ الشحن المخصص:</span>
                <input
                  type="number"
                  min="1"
                  value={customChargeAmt}
                  onChange={(e) => setCustomChargeAmt(e.target.value)}
                  className="w-28 h-10 rounded-xl bg-[#0D0719] border border-amber-400/45 px-3 text-sm text-amber-300 font-bold text-center outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-purple-500/15">
                <input
                  type="email"
                  dir="ltr"
                  value={targetUserEmail}
                  onChange={(e) => setTargetUserEmail(e.target.value)}
                  placeholder="تعيين جواهر بريد محدد: user@gmail.com"
                  className="flex-1 min-w-[180px] h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                />
                <input
                  type="number"
                  min="0"
                  value={targetUserGems}
                  onChange={(e) => setTargetUserGems(e.target.value)}
                  className="w-24 h-10 rounded-xl bg-[#0D0719] border border-amber-400/40 px-3 text-sm text-amber-300 font-bold outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!targetUserEmail.trim()) return;
                    handleUpdateUser(targetUserEmail.trim(), {
                      gems: Math.max(0, Number(targetUserGems) || 0),
                    });
                  }}
                  className="h-10 px-4 rounded-xl bg-amber-500 text-[#111827] text-xs font-bold cursor-pointer"
                >
                  تعيين الرصيد
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {filteredUsers.map((u) => (
                <div
                  key={u.email}
                  className="rounded-3xl bg-[#130C22] border border-purple-500/25 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[15px] font-bold text-white">{u.displayName}</div>
                      <div className="text-xs text-[#A1A1AA]" dir="ltr">
                        {u.email} · {u.plan}
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-bold tabular-nums">
                      {u.infiniteGems ? "∞ جوهرة" : `${u.gems} جوهرة`}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleUpdateUser(u.email, { deltaGems: 50 })}
                      className="h-9 px-3 rounded-xl bg-purple-600/30 hover:bg-purple-600/45 text-purple-100 text-xs font-bold cursor-pointer"
                    >
                      +50
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateUser(u.email, { deltaGems: 200 })}
                      className="h-9 px-3 rounded-xl bg-purple-600/30 hover:bg-purple-600/45 text-purple-100 text-xs font-bold cursor-pointer"
                    >
                      +200
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateUser(u.email, { deltaGems: 500 })}
                      className="h-9 px-3 rounded-xl bg-purple-600/30 hover:bg-purple-600/45 text-purple-100 text-xs font-bold cursor-pointer"
                    >
                      +500
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateUser(u.email, { deltaGems: parsedCustomAmt })}
                      className="h-9 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                    >
                      شحن +{parsedCustomAmt}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateUser(u.email, { deltaGems: -parsedCustomAmt })}
                      className="h-9 px-3 rounded-xl bg-red-900/50 hover:bg-red-800/70 text-red-200 text-xs font-bold cursor-pointer"
                    >
                      -{parsedCustomAmt}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateUser(u.email, { infiniteGems: !u.infiniteGems })}
                      className="h-9 px-3 rounded-xl bg-amber-500/20 text-amber-200 text-xs font-semibold cursor-pointer"
                    >
                      {u.infiniteGems ? "إلغاء ∞" : "تفعيل ∞"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateUser(u.email, {
                          plan: u.plan === "VIP" ? "Standard" : "VIP",
                        })
                      }
                      className="h-9 px-3 rounded-xl bg-white/10 text-white text-xs font-semibold cursor-pointer"
                    >
                      {u.plan === "VIP" ? "جعله Standard" : "ترقية VIP"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: STORE ITEMS & IMAGES */}
        {tab === "store" && (
          <div className="space-y-5">
            <form
              onSubmit={handleCreateItem}
              className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-4"
            >
              <div className="text-[16px] font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-400" />
                <span>إضافة صورة / إطار / خلفية / بروفايل لمتجر {adminSettings?.storeName || "Dark gpt"}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">اسم المنتج</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="مثال: إطار التنين الذهبي"
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">القسم</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as StoreCategory)}
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                  >
                    <option value="profile_frame">إطار بروفايل دائري</option>
                    <option value="message_frame">إطار رسائل المحادثة</option>
                    <option value="avatar">بروفايل شخصي (Avatar)</option>
                    <option value="wallpaper">خلفية شاشة ومحادثة</option>
                    <option value="ai_profile">بروفايل الذكاء الاصطناعي</option>
                    <option value="api_key">مفتاح API / باقة جواهر</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">الوصف</label>
                  <input
                    type="text"
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="وصف قصير للتصميم..."
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">الندرة</label>
                  <select
                    value={newRarity}
                    onChange={(e) => setNewRarity(e.target.value as RarityTier)}
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                  >
                    <option value="free">مجاني</option>
                    <option value="special">مميز</option>
                    <option value="exclusive">حصري</option>
                    <option value="rare">نادر</option>
                    <option value="legendary">أسطوري</option>
                    <option value="vip">VIP</option>
                    <option value="anime">أنمي</option>
                    <option value="bestseller">الأكثر مبيعاً</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#C4B5FD] mb-1">
                    الصورة (ارفع صورة من جهازك أو ضع رابطاً)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      dir="ltr"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="https://... أو مسار صورة"
                      className="flex-1 min-w-[180px] h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                    />
                    <label className="h-10 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#111827] font-bold text-xs flex items-center gap-1.5 cursor-pointer shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>رفع صورة من الجهاز</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e.target.files?.[0], setNewImageUrl)}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">السعر (بالجواهر)</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min="0"
                      disabled={newFreeChecked}
                      value={newFreeChecked ? "0" : newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="flex-1 h-10 rounded-xl bg-[#0D0719] border border-amber-400/40 px-3 text-sm text-amber-300 font-bold outline-none disabled:opacity-50"
                    />
                    <label className="inline-flex items-center gap-2 text-xs text-emerald-300 font-bold cursor-pointer shrink-0">
                      <input
                        type="checkbox"
                        checked={newFreeChecked}
                        onChange={(e) => setNewFreeChecked(e.target.checked)}
                        className="w-4 h-4 accent-emerald-500"
                      />
                      <span>جعله مجاناً (0)</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">الشكل الجاهز الاحتياطي</label>
                  <select
                    value={newArtwork}
                    onChange={(e) => setNewArtwork(e.target.value)}
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                  >
                    {ARTWORK_PRESETS.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#7E22CE] hover:brightness-110 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة للمتجر</span>
              </button>
            </form>

            {/* Filter + Sync + Item List */}
            <div className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "all" as const, label: `الكل (${items.length})` },
                    { id: "profile_frame" as const, label: "إطارات دائرية" },
                    { id: "message_frame" as const, label: "إطارات رسائل" },
                    { id: "wallpaper" as const, label: "خلفيات" },
                    { id: "avatar" as const, label: "بروفايل شخصي" },
                    { id: "ai_profile" as const, label: "بروفايل الذكاء" },
                    { id: "api_key" as const, label: "API Keys" },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setStoreFilter(f.id)}
                      className={`h-8 px-3 rounded-xl text-xs font-bold cursor-pointer ${
                        storeFilter === f.id
                          ? "bg-purple-600 text-white"
                          : "bg-[#0D0719] text-[#C4B5FD] border border-purple-500/20"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleSyncDefaults}
                  className="h-9 px-3 rounded-xl bg-[#1C1233] hover:bg-[#271847] border border-purple-500/30 text-xs text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>استعادة المحذوف ومزامنة الافتراضي</span>
                </button>
              </div>

              <div className="space-y-2.5 max-h-[540px] overflow-y-auto pe-1">
                {filteredStoreItems.map((item) => {
                  const currentDraft = priceDrafts[item.id] ?? String(item.price);
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#0D0719] border border-purple-500/20 p-3 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 flex items-center justify-center shrink-0 overflow-hidden rounded-xl bg-[#160D28]">
                          <StoreItemPreview item={item} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-bold text-white truncate">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-[#A1A1AA]">
                            {item.category} · {item.price === 0 ? "مجاني (0)" : `${item.price} جوهرة`}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-[#1A1030] border border-amber-400/35 rounded-xl px-2.5 h-9">
                          <Gem className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <input
                            type="number"
                            min="0"
                            value={currentDraft}
                            onChange={(e) =>
                              setPriceDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                            }
                            className="w-16 bg-transparent text-amber-300 font-bold text-xs outline-none"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => handleUpdateItemPrice(item)}
                          className="h-9 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#111827] text-xs font-bold cursor-pointer"
                        >
                          حفظ
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleItemEnabled(item)}
                          className={`h-9 px-2.5 rounded-xl text-xs font-medium cursor-pointer ${
                            item.enabled
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-zinc-700/40 text-zinc-300"
                          }`}
                        >
                          {item.enabled ? "ظاهر" : "مخفي"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteItem(item.id)}
                          aria-label="Delete"
                          className="w-9 h-9 rounded-xl bg-red-500/15 hover:bg-red-500/30 text-red-400 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PRICING, GEM PACKAGES, AI ENGINES & BACKGROUNDS */}
        {tab === "ais" && adminSettings && (
          <div className="space-y-5">
            {/* Gem Billing Rules */}
            <div className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-4">
              <div className="text-[16px] font-bold text-white">أسعار المحادثة والصور وهدية التسجيل</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">خصم محادثة الذكاء (جواهر)</label>
                  <input
                    type="number"
                    min="0"
                    value={adminSettings.defaultMessageGemCost}
                    onChange={(e) =>
                      setAdminSettings({
                        ...adminSettings,
                        defaultMessageGemCost: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-amber-400/40 px-3 text-sm text-amber-300 font-bold outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">خصم إرسال صورة (جواهر)</label>
                  <input
                    type="number"
                    min="0"
                    value={adminSettings.defaultImageGemCost}
                    onChange={(e) =>
                      setAdminSettings({
                        ...adminSettings,
                        defaultImageGemCost: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-amber-400/40 px-3 text-sm text-amber-300 font-bold outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">هدية إنشاء الحساب (مرة واحدة)</label>
                  <input
                    type="number"
                    min="0"
                    value={adminSettings.defaultStartingGems}
                    onChange={(e) =>
                      setAdminSettings({
                        ...adminSettings,
                        defaultStartingGems: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-amber-400/40 px-3 text-sm text-amber-300 font-bold outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  saveSettingsPatch(
                    {
                      defaultMessageGemCost: adminSettings.defaultMessageGemCost,
                      defaultImageGemCost: adminSettings.defaultImageGemCost,
                      defaultStartingGems: adminSettings.defaultStartingGems,
                    },
                    "تم حفظ أسعار الخصم والهدية بنجاح"
                  )
                }
                className="h-10 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#111827] text-xs font-extrabold cursor-pointer"
              >
                حفظ أسعار الجواهر
              </button>
            </div>

            {/* Gem Recharge Packages Manager */}
            <div className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-4">
              <div className="text-[16px] font-bold text-white">باقات وأسعار شحن الجواهر</div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <input
                  type="text"
                  value={newPackTitle}
                  onChange={(e) => setNewPackTitle(e.target.value)}
                  placeholder="اسم الباقة (مثال: فضية)"
                  className="h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                />
                <input
                  type="number"
                  min="1"
                  value={newPackGems}
                  onChange={(e) => setNewPackGems(e.target.value)}
                  placeholder="عدد الجواهر"
                  className="h-10 rounded-xl bg-[#0D0719] border border-amber-400/40 px-3 text-xs text-amber-300 font-bold outline-none"
                />
                <input
                  type="text"
                  dir="ltr"
                  value={newPackPrice}
                  onChange={(e) => setNewPackPrice(e.target.value)}
                  placeholder="السعر (مثال: $2 / 400 DZD)"
                  className="h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newPackTitle.trim()) return;
                    const newPkg: GemPackage = {
                      id: `pack-${Date.now()}`,
                      title: newPackTitle.trim(),
                      gems: Math.max(1, Number(newPackGems) || 100),
                      priceLabel: newPackPrice.trim() || "$1",
                    };
                    const updated = [...(adminSettings.gemPackages || []), newPkg];
                    setNewPackTitle("");
                    saveSettingsPatch({ gemPackages: updated }, "تمت إضافة باقة الشحن");
                  }}
                  className="h-10 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold cursor-pointer"
                >
                  + إضافة باقة
                </button>
              </div>

              <div className="space-y-2">
                {(adminSettings.gemPackages || []).map((pkg) => (
                  <div
                    key={pkg.id}
                    className="rounded-2xl bg-[#0D0719] border border-purple-500/20 p-3 flex items-center justify-between gap-2"
                  >
                    <div>
                      <span className="text-sm font-bold text-white">{pkg.title}</span>
                      <span className="mx-2 text-amber-300 text-xs font-bold">{pkg.gems} 💎</span>
                      <span className="text-xs text-[#C4B5FD]" dir="ltr">
                        {pkg.priceLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = (adminSettings.gemPackages || []).filter(
                          (p) => p.id !== pkg.id
                        );
                        saveSettingsPatch({ gemPackages: updated }, "تم حذف الباقة");
                      }}
                      className="w-8 h-8 rounded-lg bg-red-500/15 text-red-400 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Add New AI Engine */}
            <form
              onSubmit={handleCreateOrUpdateAi}
              className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-3"
            >
              <div className="text-[16px] font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-400" />
                <span>إضافة ذكاء اصطناعي جديد بخلفيته وبروفايله</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={aiName}
                  onChange={(e) => setAiName(e.target.value)}
                  placeholder="اسم الذكاء (مثال: Shadow AI)"
                  className="h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                />
                <input
                  type="text"
                  dir="ltr"
                  value={aiId}
                  onChange={(e) => setAiId(e.target.value)}
                  placeholder="ID (اختياري مثال: shadow-ai)"
                  className="h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                />
                <input
                  type="number"
                  min="0"
                  value={aiGemCost}
                  onChange={(e) => setAiGemCost(e.target.value)}
                  placeholder="سعر الرسالة (5 جواهر افتراضياً)"
                  className="h-10 rounded-xl bg-[#0D0719] border border-amber-400/40 px-3 text-sm text-amber-300 font-bold outline-none"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={aiSubtitle}
                    onChange={(e) => setAiSubtitle(e.target.value)}
                    placeholder="وصف قصير"
                    className="flex-1 h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                  <input
                    type="color"
                    value={aiColor}
                    onChange={(e) => setAiColor(e.target.value)}
                    className="w-10 h-10 rounded-xl bg-transparent cursor-pointer"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={aiImage}
                    onChange={(e) => setAiImage(e.target.value)}
                    placeholder="صورة بروفايل الذكاء"
                    className="flex-1 h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                  <label className="h-10 px-3 rounded-xl bg-purple-600/35 text-white text-xs flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>رفع</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e.target.files?.[0], setAiImage)}
                    />
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={aiBgUrl}
                    onChange={(e) => setAiBgUrl(e.target.value)}
                    placeholder="خلفية المحادثة لهذا الذكاء"
                    className="flex-1 h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                  <label className="h-10 px-3 rounded-xl bg-purple-600/35 text-white text-xs flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>رفع</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e.target.files?.[0], setAiBgUrl)}
                    />
                  </label>
                </div>
              </div>

              <textarea
                rows={2}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="تعليمات الشخصية (System Prompt)..."
                className="w-full rounded-xl bg-[#0D0719] border border-purple-500/25 p-3 text-sm text-white outline-none"
              />

              <button
                type="submit"
                className="w-full h-11 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#7E22CE] text-white font-bold text-sm cursor-pointer"
              >
                حفظ وإضافة المحرك
              </button>
            </form>

            {/* Edit All AI Engines (Avatar, Chat Background, Gem Cost) */}
            <div className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-3">
              <div className="text-[16px] font-bold text-white">
                تخصيص شخصيات وبروفايلات وخلفيات وأسعار الذكاء الاصطناعي ({aiEngines.length})
              </div>
              {aiEngines.map((engine) => {
                const draft = engineDrafts[engine.id] || engine;
                return (
                  <div
                    key={engine.id}
                    className="rounded-2xl bg-[#0D0719] border border-purple-500/20 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={draft.name}
                          onChange={(e) =>
                            setEngineDrafts((prev) => ({
                              ...prev,
                              [engine.id]: { ...draft, name: e.target.value },
                            }))
                          }
                          className="h-9 rounded-xl bg-[#160D28] border border-purple-500/25 px-3 text-sm font-bold text-white outline-none"
                        />
                        <input
                          type="number"
                          min="0"
                          value={draft.gemCostPerMessage}
                          onChange={(e) =>
                            setEngineDrafts((prev) => ({
                              ...prev,
                              [engine.id]: {
                                ...draft,
                                gemCostPerMessage: Math.max(0, Number(e.target.value) || 0),
                              },
                            }))
                          }
                          className="w-20 h-9 rounded-xl bg-[#160D28] border border-amber-400/40 px-2 text-xs text-amber-300 font-bold text-center outline-none"
                          title="سعر الرسالة بالجواهر"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setEngineDrafts((prev) => ({
                              ...prev,
                              [engine.id]: { ...draft, enabled: !draft.enabled },
                            }))
                          }
                          className={`h-8 px-3 rounded-lg text-xs font-bold cursor-pointer ${
                            draft.enabled
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-zinc-700/40 text-zinc-300"
                          }`}
                        >
                          {draft.enabled ? "مفعل" : "معطل"}
                        </button>
                        {engine.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleDeleteAi(engine.id)}
                            className="w-8 h-8 rounded-lg bg-red-500/15 text-red-400 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <div className="text-[11px] text-[#C4B5FD] mb-1">
                          بروفايل الذكاء الاصطناعي (Avatar)
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            dir="ltr"
                            value={draft.imageSrc || ""}
                            onChange={(e) =>
                              setEngineDrafts((prev) => ({
                                ...prev,
                                [engine.id]: { ...draft, imageSrc: e.target.value },
                              }))
                            }
                            placeholder="مسار أو رابط صورة الذكاء"
                            className="flex-1 h-9 rounded-xl bg-[#160D28] border border-purple-500/20 px-2.5 text-xs text-white outline-none"
                          />
                          <label className="h-9 px-3 rounded-xl bg-purple-600/35 text-white text-xs flex items-center gap-1 cursor-pointer shrink-0">
                            <Upload className="w-3.5 h-3.5" />
                            <span>رفع</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleImageUpload(e.target.files?.[0], (url) =>
                                  setEngineDrafts((prev) => ({
                                    ...prev,
                                    [engine.id]: { ...draft, imageSrc: url },
                                  }))
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] text-[#C4B5FD] mb-1">
                          خلفية المحادثة لهذا المحرك (Background)
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            dir="ltr"
                            value={draft.chatBackgroundUrl || ""}
                            onChange={(e) =>
                              setEngineDrafts((prev) => ({
                                ...prev,
                                [engine.id]: { ...draft, chatBackgroundUrl: e.target.value },
                              }))
                            }
                            placeholder="رابط أو رفع خلفية لهذا الذكاء"
                            className="flex-1 h-9 rounded-xl bg-[#160D28] border border-purple-500/20 px-2.5 text-xs text-white outline-none"
                          />
                          <label className="h-9 px-3 rounded-xl bg-purple-600/35 text-white text-xs flex items-center gap-1 cursor-pointer shrink-0">
                            <Upload className="w-3.5 h-3.5" />
                            <span>رفع</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleImageUpload(e.target.files?.[0], (url) =>
                                  setEngineDrafts((prev) => ({
                                    ...prev,
                                    [engine.id]: { ...draft, chatBackgroundUrl: url },
                                  }))
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSaveExistingEngine(engine.id)}
                      className="h-9 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#111827] text-xs font-bold cursor-pointer"
                    >
                      حفظ تغييرات {draft.name}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: PROMO CODE GENERATOR */}
        {tab === "promos" && (
          <div className="space-y-5">
            <form
              onSubmit={handleCreatePromo}
              className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-4"
            >
              <div className="flex items-center gap-2 text-[17px] font-bold text-white">
                <Ticket className="w-5 h-5 text-amber-400" />
                <span>مولّد أكواد الجواهر والهدايا</span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">
                    الكود (اتركه فارغاً للتوليد التلقائي مثل DARK-XXXX)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={promoCodeInput}
                    onChange={(e) => setPromoCodeInput(e.target.value.toUpperCase())}
                    placeholder="AUTO-GENERATED"
                    className="w-full h-11 rounded-2xl bg-[#0D0719] border border-purple-500/25 px-4 text-sm font-mono text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#C4B5FD] mb-1">كم جواهر في الكود؟</label>
                    <input
                      type="number"
                      min="1"
                      value={promoGemsInput}
                      onChange={(e) => setPromoGemsInput(e.target.value)}
                      className="w-full h-11 rounded-2xl bg-[#0D0719] border border-amber-400/40 px-4 text-sm text-amber-300 font-bold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#C4B5FD] mb-1">أقصى عدد استخدامات</label>
                    <input
                      type="number"
                      min="1"
                      value={promoMaxUsesInput}
                      onChange={(e) => setPromoMaxUsesInput(e.target.value)}
                      className="w-full h-11 rounded-2xl bg-[#0D0719] border border-purple-500/25 px-4 text-sm text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#7E22CE] hover:brightness-110 text-white font-extrabold text-sm cursor-pointer"
              >
                إنشاء الكود الآن
              </button>
            </form>

            <div className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-2.5">
              <div className="text-[15px] font-bold text-white">
                الأكواد المُنشأة ({promoCodes.length})
              </div>
              {promoCodes.length === 0 ? (
                <div className="text-center py-6 text-xs text-[#A1A1AA]">
                  لا توجد أكواد هدايا بعد.
                </div>
              ) : (
                promoCodes.map((p) => (
                  <div
                    key={p.code}
                    className="rounded-2xl bg-[#0D0719] border border-purple-500/20 p-3 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-mono text-sm font-bold text-amber-300" dir="ltr">
                        {p.code}
                      </div>
                      <div className="text-xs text-[#C4B5FD]">
                        {p.gems} 💎 · الاستخدامات: {p.usedCount} / {p.maxUses}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(p.code);
                          showToast(`تم نسخ الكود ${p.code}`);
                        }}
                        className="w-9 h-9 rounded-xl bg-purple-600/25 text-purple-200 flex items-center justify-center cursor-pointer"
                        aria-label="Copy"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePromo(p.code)}
                        className="w-9 h-9 rounded-xl bg-red-500/15 text-red-400 flex items-center justify-center cursor-pointer"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 5: SITE, MAINTENANCE, AUTH BACKGROUND & SOCIAL LINKS */}
        {tab === "site" && adminSettings && (
          <div className="space-y-5">
            {/* Auth Screen Background (Admin Exclusive) & Branding */}
            <div className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-4">
              <div className="text-[16px] font-bold text-white">
                خلفية قائمة تسجيل الدخول وإنشاء الحساب (حصري للإدارة)
              </div>

              <div>
                <label className="block text-xs text-[#C4B5FD] mb-1">
                  صورة خلفية شاشة تسجيل الدخول (تمزج مع النار البنفسجية)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={adminSettings.authBackgroundUrl || ""}
                    onChange={(e) =>
                      setAdminSettings({ ...adminSettings, authBackgroundUrl: e.target.value })
                    }
                    placeholder="اتركه فارغاً للنار السوداء والبنفسجية الصافية..."
                    className="flex-1 h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                  <label className="h-10 px-3 rounded-xl bg-purple-600/35 text-white text-xs flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>رفع</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setAdminSettings({ ...adminSettings, authBackgroundUrl: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#C4B5FD] mb-1">
                  صورة البروفايل في وسط قائمة إنشاء الحساب
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={adminSettings.authCenterAvatarUrl || ""}
                    onChange={(e) =>
                      setAdminSettings({ ...adminSettings, authCenterAvatarUrl: e.target.value })
                    }
                    className="flex-1 h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                  <label className="h-10 px-3 rounded-xl bg-purple-600/35 text-white text-xs flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>رفع</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setAdminSettings({ ...adminSettings, authCenterAvatarUrl: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-purple-500/15">
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">اسم العلامة التجارية</label>
                  <input
                    type="text"
                    value={adminSettings.storeName}
                    onChange={(e) =>
                      setAdminSettings({ ...adminSettings, storeName: e.target.value })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">اسم الصانع (من صنعك؟)</label>
                  <input
                    type="text"
                    value={adminSettings.creatorName}
                    onChange={(e) =>
                      setAdminSettings({ ...adminSettings, creatorName: e.target.value })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-amber-400/35 px-3 text-sm text-amber-300 font-bold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#C4B5FD] mb-1">عنوان المتجر الرئيسي</label>
                <input
                  type="text"
                  value={adminSettings.storeHeadline}
                  onChange={(e) =>
                    setAdminSettings({ ...adminSettings, storeHeadline: e.target.value })
                  }
                  className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">خلفية المتجر الكاملة</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      dir="ltr"
                      value={adminSettings.storeBackgroundUrl || ""}
                      onChange={(e) =>
                        setAdminSettings({ ...adminSettings, storeBackgroundUrl: e.target.value })
                      }
                      className="flex-1 h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                    />
                    <label className="h-10 px-3 rounded-xl bg-purple-600/35 text-white text-xs flex items-center gap-1 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>رفع</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) =>
                            setAdminSettings({ ...adminSettings, storeBackgroundUrl: url })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">خلفية بنر المتجر</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      dir="ltr"
                      value={adminSettings.storeBannerUrl || ""}
                      onChange={(e) =>
                        setAdminSettings({ ...adminSettings, storeBannerUrl: e.target.value })
                      }
                      className="flex-1 h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                    />
                    <label className="h-10 px-3 rounded-xl bg-purple-600/35 text-white text-xs flex items-center gap-1 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>رفع</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) =>
                            setAdminSettings({ ...adminSettings, storeBannerUrl: url })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Contact Social Links */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-purple-500/15">
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">رابط تيليغرام للشحن</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={adminSettings.telegramUrl}
                    onChange={(e) =>
                      setAdminSettings({ ...adminSettings, telegramUrl: e.target.value })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">رابط تيك توك للشحن</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={adminSettings.tiktokUrl}
                    onChange={(e) =>
                      setAdminSettings({ ...adminSettings, tiktokUrl: e.target.value })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">رابط واتساب (اختياري)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={adminSettings.whatsappUrl || ""}
                    onChange={(e) =>
                      setAdminSettings({ ...adminSettings, whatsappUrl: e.target.value })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                </div>
              </div>

              {/* Maintenance Copy */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-purple-500/15">
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">عنوان شاشة الصيانة</label>
                  <input
                    type="text"
                    value={adminSettings.maintenanceTitle}
                    onChange={(e) =>
                      setAdminSettings({ ...adminSettings, maintenanceTitle: e.target.value })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-1">رسالة الصيانة للزوار</label>
                  <input
                    type="text"
                    value={adminSettings.maintenanceMessage}
                    onChange={(e) =>
                      setAdminSettings({ ...adminSettings, maintenanceMessage: e.target.value })
                    }
                    className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-xs text-white outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => saveSettingsPatch(adminSettings, "تم حفظ جميع إعدادات الموقع والخلفيات")}
                className="w-full h-11 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#7E22CE] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>حفظ جميع إعدادات الموقع</span>
              </button>
            </div>

            {/* Live Notification Broadcast */}
            <form
              onSubmit={handleSendNotification}
              className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-3"
            >
              <div className="flex items-center gap-2 text-[16px] font-bold text-white">
                <Bell className="w-5 h-5 text-amber-400" />
                <span>إرسال إشعار فوري لجميع المستخدمين</span>
              </div>
              <input
                type="text"
                value={notifTitle}
                onChange={(e) => setNotifTitle(e.target.value)}
                placeholder="عنوان الإشعار..."
                className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
              />
              <select
                value={notifLevel}
                onChange={(e) => setNotifLevel(e.target.value as "info" | "warning" | "promo")}
                className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
              >
                <option value="info">معلومة</option>
                <option value="promo">عرض / هدية جواهر</option>
                <option value="warning">تنبيه مهم</option>
              </select>
              <textarea
                rows={2}
                value={notifMsg}
                onChange={(e) => setNotifMsg(e.target.value)}
                placeholder="اكتب نص الإشعار ليظهر للجميع..."
                className="w-full rounded-xl bg-[#0D0719] border border-purple-500/25 p-3 text-sm text-white outline-none"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 h-10 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#7E22CE] text-white text-xs font-bold cursor-pointer"
                >
                  إرسال للجميع الآن
                </button>
                {adminSettings.activeNotification && (
                  <button
                    type="button"
                    onClick={() => {
                      setNotifTitle("");
                      setNotifMsg("");
                      fetch("/api/admin/notifications", {
                        method: "POST",
                        headers: authHeaders,
                        body: JSON.stringify({ title: "", message: "" }),
                      }).then(() => {
                        onRefreshPlatform();
                        showToast("تم مسح الإشعار");
                      });
                    }}
                    className="h-10 px-4 rounded-xl bg-red-950/60 text-red-200 text-xs font-bold cursor-pointer"
                  >
                    إزالة الإشعار
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* TAB 6: API SETTINGS */}
        {tab === "api" && adminSettings && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveSettingsPatch(
                {
                  apiBaseUrl: adminSettings.apiBaseUrl,
                  apiKey: adminSettings.apiKey,
                  apiModel: adminSettings.apiModel,
                },
                "تم حفظ إعدادات الـ API بنجاح"
              );
            }}
            className="rounded-3xl bg-[#130C22] border border-purple-500/30 p-5 space-y-3"
          >
            <div className="text-[16px] font-bold text-white">إعدادات خادم ومفتاح NoTrack API</div>
            <div>
              <label className="block text-xs text-[#C4B5FD] mb-1">API Base URL</label>
              <input
                type="text"
                dir="ltr"
                value={adminSettings.apiBaseUrl}
                onChange={(e) =>
                  setAdminSettings({ ...adminSettings, apiBaseUrl: e.target.value })
                }
                className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-[#C4B5FD] mb-1">API Key</label>
              <input
                type="text"
                dir="ltr"
                value={adminSettings.apiKey}
                onChange={(e) =>
                  setAdminSettings({ ...adminSettings, apiKey: e.target.value })
                }
                className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-[#C4B5FD] mb-1">النموذج (Model)</label>
              <input
                type="text"
                dir="ltr"
                value={adminSettings.apiModel}
                onChange={(e) =>
                  setAdminSettings({ ...adminSettings, apiModel: e.target.value })
                }
                className="w-full h-10 rounded-xl bg-[#0D0719] border border-purple-500/25 px-3 text-sm text-white outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full h-11 rounded-2xl bg-amber-500 hover:bg-amber-400 text-[#111827] font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>حفظ إعدادات API</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

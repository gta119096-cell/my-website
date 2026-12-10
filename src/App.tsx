import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Gem, Megaphone, X } from "lucide-react";
import {
  AiEngineConfig,
  AiModelId,
  AppViewMode,
  Attachment,
  ChatMessage,
  ChatSession,
  GroundingSource,
  Language,
  PublicPlatformSettings,
  StoreCategory,
  StoreItem,
  UserProfileState,
  isAdminEmail,
} from "./types";
import { getTimeGreeting, TRANSLATIONS } from "./i18n";
import { getAiModel, getPlaceholderForAi } from "./aiModels";
import {
  DEFAULT_AI_ENGINES,
  DEFAULT_GEM_PACKAGES,
  DEFAULT_STORE_ITEMS,
} from "./storeCatalog";
import { ChatComposer } from "./components/ChatComposer";
import { MessageList } from "./components/MessageList";
import { Sidebar } from "./components/Sidebar";
import { AppInstallModal, BeforeInstallPromptEvent } from "./components/AppInstallModal";
import { AiHeader, EmptyWorkspace } from "./components/AiWorkspaceViews";
import { TopPlatformBar } from "./components/TopPlatformBar";
import { StoreView } from "./components/StoreView";
import { SettingsProfileView } from "./components/SettingsProfileView";
import { AdminPanelView } from "./components/AdminPanelView";
import { WallpaperBackdrop } from "./components/StoreArtwork";
import { AuthGateModal } from "./components/AuthGateModal";
import { GemsModal } from "./components/GemsModal";
import { MaintenanceView } from "./components/MaintenanceView";

const SESSIONS_STORAGE_KEY = "deepseek_sessions_v1";
const LANGUAGE_STORAGE_KEY = "deepseek_language_v1";
const SELECTED_AI_STORAGE_KEY = "deepseek_ai_id_v1";

const FALLBACK_USER: UserProfileState = {
  email: "guest@darkgpt.app",
  displayName: "User",
  plan: "Standard",
  gems: 50,
  infiniteGems: false,
  welcomeBonusClaimed: false,
  ownedItemIds: [
    "pf-gothic-thorns",
    "mf-crimson-dragon",
    "av-neon-oni",
    "wp-purple-wolf",
    "aip-beast-eyes",
  ],
  activeAvatarId: "av-neon-oni",
  activeProfileFrameId: "none",
  activeMessageFrameId: "none",
  activeWallpaperId: "auto",
  activeAiProfileId: "auto",
  autoWebSearch: false,
  soundEnabled: true,
  compactMessages: false,
};

const FALLBACK_SETTINGS: PublicPlatformSettings = {
  storeName: "Dark gpt",
  storeHeadline: "متجر Dark gpt الحصري",
  storeDescription:
    "اشترِ إطارات البروفايل، إطارات الرسائل، الخلفيات البنفسجية، وبروفايلات الشخص والذكاء وفعّلها من إعدادات المتجر.",
  creatorName: "Yacinyt ZwinYt",
  defaultStartingGems: 50,
  defaultMessageGemCost: 5,
  defaultImageGemCost: 15,
  apiModel: "notrack-uncensored",
  authCenterAvatarUrl: "/assets/aistudio/ef3f5f6a8f0d96c873d448afdbdc88cf_2995006a.jpg",
  telegramUrl: "https://t.me/+8ThQLFBfNFxkMDc0",
  tiktokUrl: "https://www.tiktok.com/@artthuroficial_100",
  maintenanceMode: false,
  maintenanceTitle: "الموقع قيد التطوير والصيانة الآن",
  maintenanceMessage: "نحن نقوم بتحديث المنصة الآن لتحسين السرعة وإضافة ميزات جديدة. سنعود خلال دقائق.",
  gemPackages: DEFAULT_GEM_PACKAGES,
};

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function loadSavedLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "fr" || saved === "ar" || saved === "en") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "fr";
}

function loadSavedAiId(): AiModelId {
  try {
    const saved = localStorage.getItem(SELECTED_AI_STORAGE_KEY);
    if (saved) return saved;
  } catch {
    // ignore
  }
  return "deepseek";
}

function loadSavedSessions(): ChatSession[] {
  try {
    const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSessionsSafely(sessions: ChatSession[]) {
  try {
    const lightweight = sessions.slice(0, 50).map((s) => ({
      ...s,
      messages: s.messages.map((m) => ({
        ...m,
        attachments: m.attachments?.map((a) => ({
          id: a.id,
          name: a.name,
          mimeType: a.mimeType,
          size: a.size,
        })),
      })),
    }));
    localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(lightweight));
  } catch {
    // ignore quota errors
  }
}

function readFileAsAttachment(file: File): Promise<Attachment> {
  return new Promise((resolve, reject) => {
    const id = createId();
    const isImage = file.type.startsWith("image/");
    const isPdf = file.type === "application/pdf";

    if (isImage || isPdf) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        const base64 = result.includes(",") ? result.split(",")[1] : result;
        resolve({
          id,
          name: file.name,
          mimeType: file.type || "application/octet-stream",
          size: file.size,
          data: base64,
          previewUrl: isImage ? result : undefined,
        });
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        const text = typeof reader.result === "string" ? reader.result.slice(0, 120000) : "";
        resolve({
          id,
          name: file.name,
          mimeType: file.type || "text/plain",
          size: file.size,
          textContent: text,
        });
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file);
    }
  });
}

export default function App() {
  const [language, setLanguage] = useState<Language>(loadSavedLanguage);
  const [selectedAiId, setSelectedAiId] = useState<AiModelId>(loadSavedAiId);
  const [viewMode, setViewMode] = useState<AppViewMode>("chat");

  const [storeItems, setStoreItems] = useState<StoreItem[]>(DEFAULT_STORE_ITEMS);
  const [aiEngines, setAiEngines] = useState<AiEngineConfig[]>(DEFAULT_AI_ENGINES);
  const [userProfileState, setUserProfileState] = useState<UserProfileState | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [gemsModalOpen, setGemsModalOpen] = useState(false);
  const [dismissedNotifId, setDismissedNotifId] = useState<string | null>(null);
  const [platformSettings, setPlatformSettings] = useState<PublicPlatformSettings>(FALLBACK_SETTINGS);

  const [sessions, setSessions] = useState<ChatSession[]>(loadSavedSessions);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [deepThink, setDeepThink] = useState(false);
  const [webSearch, setWebSearch] = useState(true);
  const [isStreaming, setIsStreaming] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const scrollAnchorRef = useRef<HTMLDivElement>(null);

  const userProfile = userProfileState ?? FALLBACK_USER;
  const t = TRANSLATIONS[language];
  const activeAi = useMemo(() => getAiModel(selectedAiId, aiEngines), [selectedAiId, aiEngines]);
  const greeting = useMemo(() => getTimeGreeting(language), [language]);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) ?? null,
    [sessions, activeSessionId]
  );

  const messages = activeSession?.messages ?? [];
  const hasMessages = messages.length > 0;

  // Resolve equipped cosmetics from storeItems
  const userAvatarItem = useMemo(
    () => storeItems.find((i) => i.id === userProfile.activeAvatarId),
    [storeItems, userProfile.activeAvatarId]
  );
  const userFrameItem = useMemo(
    () =>
      userProfile.activeProfileFrameId === "none"
        ? undefined
        : storeItems.find((i) => i.id === userProfile.activeProfileFrameId),
    [storeItems, userProfile.activeProfileFrameId]
  );
  const messageFrameItem = useMemo(
    () =>
      userProfile.activeMessageFrameId === "none"
        ? undefined
        : storeItems.find((i) => i.id === userProfile.activeMessageFrameId),
    [storeItems, userProfile.activeMessageFrameId]
  );
  const wallpaperItem = useMemo(
    () =>
      userProfile.activeWallpaperId === "auto"
        ? undefined
        : storeItems.find((i) => i.id === userProfile.activeWallpaperId),
    [storeItems, userProfile.activeWallpaperId]
  );
  const aiProfileItem = useMemo(
    () =>
      userProfile.activeAiProfileId === "auto"
        ? undefined
        : storeItems.find((i) => i.id === userProfile.activeAiProfileId),
    [storeItems, userProfile.activeAiProfileId]
  );

  const buildAuthHeaders = useCallback(
    (tokenOverride?: string | null, isJson = false): Record<string, string> => {
      const headers: Record<string, string> = {
        "X-Requested-With": "DarkGPT",
      };
      if (isJson) {
        headers["Content-Type"] = "application/json";
      }
      const token = tokenOverride !== undefined ? tokenOverride : authToken;
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      return headers;
    },
    [authToken]
  );

  const fetchPlatform = useCallback(
    async (tokenOverride?: string | null) => {
      try {
        const res = await fetch("/api/platform", {
          credentials: "include",
          headers: buildAuthHeaders(tokenOverride, false),
        });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.storeItems)) setStoreItems(data.storeItems);
        if (Array.isArray(data.aiEngines)) setAiEngines(data.aiEngines);
        if (data.settings) setPlatformSettings(data.settings);
        if (data.userProfile) {
          setUserProfileState(data.userProfile);
        } else {
          setUserProfileState(null);
        }
      } catch {
        // fallback safely to defaults
      } finally {
        setAuthChecked(true);
      }
    },
    [buildAuthHeaders]
  );

  useEffect(() => {
    fetchPlatform();
  }, [fetchPlatform]);

  // If user switches to a non-admin email while on admin view, bounce back cleanly
  useEffect(() => {
    if (viewMode === "admin" && !isAdminEmail(userProfileState?.email)) {
      setViewMode("chat");
    }
  }, [viewMode, userProfileState?.email]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // ignore
    }
  }, [language, t.dir]);

  useEffect(() => {
    try {
      localStorage.setItem(SELECTED_AI_STORAGE_KEY, selectedAiId);
    } catch {
      // ignore
    }
  }, [selectedAiId]);

  useEffect(() => {
    saveSessionsSafely(sessions);
  }, [sessions]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  useEffect(() => {
    if (hasMessages && viewMode === "chat") {
      scrollAnchorRef.current?.scrollIntoView({ behavior: isStreaming ? "auto" : "smooth" });
    }
  }, [messages.length, isStreaming, hasMessages, viewMode]);

  const handleStop = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsStreaming(false);
  }, []);

  const handleNewChat = useCallback(() => {
    handleStop();
    setActiveSessionId(null);
    setInput("");
    setAttachments([]);
    setViewMode("chat");
  }, [handleStop]);

  const handleSelectAi = useCallback(
    (aiId: AiModelId) => {
      setSelectedAiId(aiId);
      setViewMode("chat");
      if (activeSession && activeSession.aiId !== aiId) {
        handleStop();
        setActiveSessionId(null);
      }
    },
    [activeSession, handleStop]
  );

  const handleSaveAccount = async (patch: Partial<UserProfileState>) => {
    const res = await fetch("/api/account/save", {
      method: "POST",
      credentials: "include",
      headers: buildAuthHeaders(undefined, true),
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.userProfile) setUserProfileState(data.userProfile);
    }
  };

  const handleBuyItem = async (itemId: string) => {
    const res = await fetch("/api/store/buy", {
      method: "POST",
      credentials: "include",
      headers: buildAuthHeaders(undefined, true),
      body: JSON.stringify({ itemId }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || t.actionFailed);
    }
    if (data.userProfile) setUserProfileState(data.userProfile);
  };

  const handleEquipItem = async (category: StoreCategory, itemId: string) => {
    const res = await fetch("/api/store/equip", {
      method: "POST",
      credentials: "include",
      headers: buildAuthHeaders(undefined, true),
      body: JSON.stringify({ category, itemId }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || t.actionFailed);
    }
    if (data.userProfile) setUserProfileState(data.userProfile);
  };

  const handleRedeemCode = async (
    code: string
  ): Promise<{ ok: boolean; gemsAdded?: number; error?: string }> => {
    try {
      const res = await fetch("/api/promo/redeem", {
        method: "POST",
        credentials: "include",
        headers: buildAuthHeaders(undefined, true),
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error || t.codeRedeemError };
      }
      if (data.userProfile) setUserProfileState(data.userProfile);
      return { ok: true, gemsAdded: data.gemsAdded };
    } catch {
      return { ok: false, error: t.networkError };
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        headers: buildAuthHeaders(undefined, false),
      });
    } catch {
      // ignore network error on logout
    }
    handleStop();
    setAuthToken(null);
    setUserProfileState(null);
    setViewMode("chat");
    setGemsModalOpen(false);
    setAuthModalOpen(true);
  };

  const handleAddAttachments = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const list = Array.from(files).slice(0, 5);
    const parsed = await Promise.all(list.map(readFileAsAttachment));
    setAttachments((prev) => [...prev, ...parsed].slice(0, 5));
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const streamAssistantReply = async (
    sessionId: string,
    aiIdForSession: AiModelId,
    conversationHistory: ChatMessage[],
    assistantMessageId: string
  ) => {
    const controller = new AbortController();
    abortControllerRef.current = controller;
    setIsStreaming(true);

    const updateAssistantMessage = (
      updater: (prevMsg: ChatMessage) => ChatMessage
    ) => {
      setSessions((prev) =>
        prev.map((s) => {
          if (s.id !== sessionId) return s;
          return {
            ...s,
            updatedAt: Date.now(),
            messages: s.messages.map((m) =>
              m.id === assistantMessageId ? updater(m) : m
            ),
          };
        })
      );
    };

    try {
      const payloadMessages = conversationHistory.map((m) => ({
        role: m.role,
        text: m.text,
        attachments: m.attachments?.map((a) => ({
          name: a.name,
          mimeType: a.mimeType,
          data: a.data,
          textContent: a.textContent,
        })),
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        credentials: "include",
        headers: buildAuthHeaders(undefined, true),
        body: JSON.stringify({
          aiId: aiIdForSession,
          messages: payloadMessages,
          deepThink,
          webSearch,
        }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        let errText = t.networkError;
        try {
          const errJson = await response.json();
          if (errJson?.error) errText = errJson.error;
        } catch {
          // ignore
        }
        if (response.status === 401) {
          setUserProfileState(null);
          setAuthModalOpen(true);
        } else if (response.status === 402) {
          setGemsModalOpen(true);
        }
        updateAssistantMessage((m) => ({
          ...m,
          text: errText,
          isError: true,
        }));
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      const processEventBlock = (block: string) => {
        const lines = block.split("\n");
        let eventName = "message";
        const dataLines: string[] = [];

        for (const line of lines) {
          if (line.startsWith("event:")) {
            eventName = line.slice(6).trim();
          } else if (line.startsWith("data:")) {
            dataLines.push(line.slice(5).trim());
          }
        }

        if (dataLines.length === 0) return;
        const rawData = dataLines.join("\n");

        let parsed: Record<string, unknown> = {};
        try {
          parsed = JSON.parse(rawData);
        } catch {
          return;
        }

        if (eventName === "thought" && typeof parsed.text === "string") {
          const chunkText = parsed.text;
          updateAssistantMessage((m) => ({
            ...m,
            thought: (m.thought || "") + chunkText,
          }));
        } else if (eventName === "delta" && typeof parsed.text === "string") {
          const chunkText = parsed.text;
          updateAssistantMessage((m) => ({
            ...m,
            text: m.text + chunkText,
          }));
        } else if (eventName === "sources" && Array.isArray(parsed.sources)) {
          const incomingSources = parsed.sources as GroundingSource[];
          updateAssistantMessage((m) => ({
            ...m,
            sources: incomingSources,
          }));
        } else if (eventName === "done") {
          if (typeof parsed.remainingGems === "number") {
            const nextGems = parsed.remainingGems;
            setUserProfileState((prev) => (prev ? { ...prev, gems: nextGems } : prev));
          }
        } else if (eventName === "error" && typeof parsed.message === "string") {
          const errMessage = parsed.message;
          updateAssistantMessage((m) => ({
            ...m,
            text: errMessage,
            isError: true,
          }));
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const blocks = buffer.split("\n\n");
        buffer = blocks.pop() ?? "";
        for (const block of blocks) {
          if (block.trim().length > 0) {
            processEventBlock(block);
          }
        }
      }

      if (buffer.trim().length > 0) {
        processEventBlock(buffer);
      }
    } catch (err) {
      if ((err as Error)?.name !== "AbortError") {
        updateAssistantMessage((m) => ({
          ...m,
          text: m.text || t.networkError,
          isError: !m.text,
        }));
      }
    } finally {
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
  };

  const sendMessageText = async (overrideText?: string) => {
    const trimmed = (overrideText ?? input).trim();
    if ((!trimmed && attachments.length === 0) || isStreaming) return;

    const now = Date.now();
    const userMessage: ChatMessage = {
      id: createId(),
      role: "user",
      text: trimmed,
      attachments: attachments.length > 0 ? attachments : undefined,
      createdAt: now,
    };

    const assistantMessageId = createId();
    const assistantPlaceholder: ChatMessage = {
      id: assistantMessageId,
      role: "model",
      text: "",
      aiId: selectedAiId,
      createdAt: now + 1,
    };

    let targetSessionId = activeSessionId;
    let historyForApi: ChatMessage[] = [];

    if (!targetSessionId || !activeSession) {
      targetSessionId = createId();
      const rawTitle = trimmed || attachments[0]?.name || t.newChat;
      const title = rawTitle.length > 42 ? `${rawTitle.slice(0, 42)}…` : rawTitle;

      const newSession: ChatSession = {
        id: targetSessionId,
        title,
        aiId: selectedAiId,
        messages: [userMessage, assistantPlaceholder],
        createdAt: now,
        updatedAt: now,
      };
      setSessions((prev) => [newSession, ...prev]);
      setActiveSessionId(targetSessionId);
      historyForApi = [userMessage];
    } else {
      historyForApi = [...activeSession.messages, userMessage];
      setSessions((prev) =>
        prev.map((s) =>
          s.id === targetSessionId
            ? {
                ...s,
                updatedAt: now,
                messages: [...s.messages, userMessage, assistantPlaceholder],
              }
            : s
        )
      );
    }

    if (overrideText === undefined) {
      setInput("");
    }
    setAttachments([]);

    await streamAssistantReply(targetSessionId, selectedAiId, historyForApi, assistantMessageId);
  };

  const handleRegenerate = async (assistantMessageId: string) => {
    if (!activeSession || isStreaming) return;
    const msgIdx = activeSession.messages.findIndex((m) => m.id === assistantMessageId);
    if (msgIdx <= 0) return;

    const historyUpToUser = activeSession.messages.slice(0, msgIdx);
    const freshAssistantId = createId();
    const freshPlaceholder: ChatMessage = {
      id: freshAssistantId,
      role: "model",
      text: "",
      aiId: selectedAiId,
      createdAt: Date.now(),
    };

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              updatedAt: Date.now(),
              messages: [...historyUpToUser, freshPlaceholder],
            }
          : s
      )
    );

    await streamAssistantReply(activeSession.id, selectedAiId, historyUpToUser, freshAssistantId);
  };

  const handleDeleteSession = (id: string) => {
    if (id === activeSessionId) {
      handleStop();
      setActiveSessionId(null);
    }
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const currentPlaceholder = getPlaceholderForAi(activeAi, language);

  const composerElement = (
    <ChatComposer
      input={input}
      setInput={setInput}
      placeholder={currentPlaceholder}
      uiLayout={activeAi.uiLayout}
      accentColor={activeAi.accentColor}
      activeAiId={activeAi.id}
      activeAiName={activeAi.name}
      activeAiSubtitle={activeAi.subtitle}
      activeAiImage={activeAi.imageSrc}
      onOpenAiPicker={() => setSidebarOpen(true)}
      onOpenSettings={() => setViewMode("settings")}
      attachments={attachments}
      onAddAttachments={handleAddAttachments}
      onRemoveAttachment={handleRemoveAttachment}
      deepThink={deepThink}
      onToggleDeepThink={() => setDeepThink((prev) => !prev)}
      webSearch={webSearch}
      onToggleWebSearch={() => setWebSearch((prev) => !prev)}
      isStreaming={isStreaming}
      onSubmit={() => sendMessageText()}
      onStop={handleStop}
      t={t}
    />
  );

  const cycleLanguage = () => {
    setLanguage((prev) => (prev === "ar" ? "fr" : prev === "fr" ? "en" : "ar"));
  };

  const handleAuthSuccess = async (payload: {
    token: string;
    userProfile: UserProfileState;
  }) => {
    setAuthToken(payload.token);
    setUserProfileState(payload.userProfile);
    setAuthModalOpen(false);
    await fetchPlatform(payload.token);
  };

  if (!authChecked) {
    return (
      <div
        className="h-dvh w-full bg-[#06030C] flex items-center justify-center text-purple-200 text-sm"
        dir={t.dir}
      >
        {t.loadingText}
      </div>
    );
  }

  if (!userProfileState) {
    return (
      <AuthGateModal
        settings={platformSettings}
        language={language}
        onChangeLanguage={setLanguage}
        t={t}
        canClose={false}
        onAuthenticated={handleAuthSuccess}
      />
    );
  }

  if (platformSettings.maintenanceMode && !isAdminEmail(userProfileState.email)) {
    return (
      <>
        <MaintenanceView
          settings={platformSettings}
          language={language}
          onChangeLanguage={setLanguage}
          onOpenAuth={() => setAuthModalOpen(true)}
          t={t}
        />
        {authModalOpen && (
          <AuthGateModal
            settings={platformSettings}
            language={language}
            onChangeLanguage={setLanguage}
            t={t}
            canClose
            onClose={() => setAuthModalOpen(false)}
            onAuthenticated={handleAuthSuccess}
          />
        )}
      </>
    );
  }

  const chatCost = activeAi.gemCostPerMessage ?? platformSettings.defaultMessageGemCost ?? 5;
  const imageCost = platformSettings.defaultImageGemCost ?? 15;
  const hasImageAttachment = attachments.some((a) => a.mimeType.startsWith("image/"));
  const activeNotif =
    platformSettings.activeNotification &&
    platformSettings.activeNotification.id !== dismissedNotifId
      ? platformSettings.activeNotification
      : null;

  return (
    <div
      className={`h-dvh w-full relative ${activeAi.bgClass} text-[#F4F4F5] flex flex-col overflow-hidden transition-colors duration-300`}
      dir={t.dir}
    >
      {viewMode === "chat" && wallpaperItem ? (
        <WallpaperBackdrop item={wallpaperItem} />
      ) : viewMode === "chat" && activeAi.chatBackgroundUrl ? (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <img
            src={activeAi.chatBackgroundUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090514]/80 via-[#0B0617]/75 to-[#090514]/92" />
        </div>
      ) : null}

      {activeNotif && (
        <div className="relative z-40 px-3 py-2 bg-gradient-to-r from-[#3B0764] via-[#4C1D95] to-[#3B0764] border-b border-purple-400/35 text-white flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Megaphone className="w-4 h-4 text-amber-300 shrink-0" />
            <div className="truncate">
              <strong className="me-1.5 text-amber-200">{activeNotif.title}:</strong>
              <span className="text-purple-100">{activeNotif.message}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDismissedNotifId(activeNotif.id)}
            aria-label={t.close}
            className="p-1 rounded-lg hover:bg-white/10 text-purple-200 cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {viewMode === "chat" ? (
        <AiHeader
          activeAi={activeAi}
          deepThink={deepThink}
          onToggleDeepThink={() => setDeepThink((prev) => !prev)}
          onOpenSidebar={() => setSidebarOpen(true)}
          onOpenInstallModal={() => setInstallModalOpen(true)}
          onNewChat={handleNewChat}
          t={t}
        />
      ) : (
        <TopPlatformBar
          activeAi={activeAi}
          userProfile={userProfileState}
          language={language}
          viewMode={viewMode}
          onChangeView={setViewMode}
          onOpenSidebar={() => setSidebarOpen(true)}
          onCycleLanguage={cycleLanguage}
          onOpenGemsModal={() => setGemsModalOpen(true)}
          t={t}
        />
      )}

      {viewMode === "store" ? (
        <StoreView
          items={storeItems}
          userProfile={userProfileState}
          settings={platformSettings}
          language={language}
          onBuyItem={handleBuyItem}
          onEquipItem={handleEquipItem}
          onOpenGemsModal={() => setGemsModalOpen(true)}
          onOpenSettings={() => setViewMode("settings")}
          onGoToChat={() => setViewMode("chat")}
          onOpenSidebar={() => setSidebarOpen(true)}
          t={t}
        />
      ) : viewMode === "settings" ? (
        <SettingsProfileView
          userProfile={userProfileState}
          items={storeItems}
          aiEngines={aiEngines}
          selectedAiId={selectedAiId}
          language={language}
          onSelectAi={handleSelectAi}
          onSaveAccount={handleSaveAccount}
          onEquipItem={handleEquipItem}
          onOpenGemsModal={() => setGemsModalOpen(true)}
          onLogout={handleLogout}
          onOpenStore={() => setViewMode("store")}
          onGoToChat={() => setViewMode("chat")}
          t={t}
        />
      ) : viewMode === "admin" && isAdminEmail(userProfileState.email) ? (
        <AdminPanelView
          currentEmail={userProfileState.email}
          authToken={authToken}
          items={storeItems}
          aiEngines={aiEngines}
          onRefreshPlatform={() => fetchPlatform()}
          onGoToChat={() => setViewMode("chat")}
          t={t}
        />
      ) : !hasMessages ? (
        <EmptyWorkspace
          activeAi={activeAi}
          greeting={greeting}
          onQuickSend={(promptText) => sendMessageText(promptText)}
          composerNode={composerElement}
          t={t}
        />
      ) : (
        <>
          <main className="flex-1 overflow-y-auto px-4 pt-3 pb-4 relative z-10">
            <MessageList
              messages={messages}
              activeAiId={selectedAiId}
              activeAiImage={activeAi.imageSrc}
              isStreaming={isStreaming}
              deepThinkActive={deepThink}
              onRegenerate={handleRegenerate}
              userAvatarItem={userAvatarItem}
              userFrameItem={userFrameItem}
              aiProfileItem={aiProfileItem}
              messageFrameItem={messageFrameItem}
              compactMessages={userProfileState.compactMessages}
              t={t}
            />
            <div ref={scrollAnchorRef} />
          </main>

          <footer className="shrink-0 px-4 pt-1 pb-3 relative z-10">
            <div className="w-full max-w-[760px] mx-auto">
              {composerElement}
              <div className="text-[11px] text-[#71717A] text-center mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                <span>{t.disclaimer}</span>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => setGemsModalOpen(true)}
                  className="inline-flex items-center gap-1 text-amber-300/90 hover:text-amber-200 cursor-pointer"
                >
                  <Gem className="w-3 h-3 text-amber-400" />
                  <span>
                    {userProfileState.infiniteGems
                      ? "∞"
                      : `${userProfileState.gems} (${
                          hasImageAttachment ? imageCost : chatCost
                        } ${t.perMessageShort}${hasImageAttachment ? ` · ${t.imageGemNotice}` : ""})`}
                  </span>
                </button>
              </div>
            </div>
          </footer>
        </>
      )}

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelectSession={(id) => {
          handleStop();
          setActiveSessionId(id);
          setViewMode("chat");
          const found = sessions.find((s) => s.id === id);
          if (found?.aiId) {
            setSelectedAiId(found.aiId);
          }
        }}
        onNewChat={handleNewChat}
        onDeleteSession={handleDeleteSession}
        aiEngines={aiEngines}
        selectedAiId={selectedAiId}
        onSelectAi={handleSelectAi}
        userProfile={userProfileState}
        onOpenView={setViewMode}
        onOpenGemsModal={() => setGemsModalOpen(true)}
        onLogout={handleLogout}
        language={language}
        onChangeLanguage={setLanguage}
        t={t}
      />

      <GemsModal
        isOpen={gemsModalOpen}
        onClose={() => setGemsModalOpen(false)}
        userProfile={userProfileState}
        settings={platformSettings}
        language={language}
        onRedeemCode={handleRedeemCode}
        onOpenApiKeysStore={() => {
          setGemsModalOpen(false);
          setViewMode("store");
        }}
        t={t}
      />

      {authModalOpen && (
        <AuthGateModal
          settings={platformSettings}
          language={language}
          onChangeLanguage={setLanguage}
          t={t}
          canClose
          onClose={() => setAuthModalOpen(false)}
          onAuthenticated={handleAuthSuccess}
        />
      )}

      <AppInstallModal
        isOpen={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
        onClearPrompt={() => setDeferredPrompt(null)}
        t={t}
      />
    </div>
  );
}

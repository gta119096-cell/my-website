export type Language = "fr" | "ar" | "en";

export const ADMIN_EMAIL = "nailiyacine06082009@gmail.com";

export function isAdminEmail(email?: string | null): boolean {
  return (email || "").trim().toLowerCase() === ADMIN_EMAIL;
}

export type KnownAiModelId =
  | "darkgpt"
  | "deepseek"
  | "chatgpt"
  | "chatgpt-beast"
  | "gemini"
  | "claude"
  | "grok"
  | "perplexity"
  | "mistral"
  | "copilot";

export type AiModelId = KnownAiModelId | (string & {});

export type AppViewMode = "chat" | "store" | "settings" | "admin";

export type StoreCategory =
  | "profile_frame"
  | "message_frame"
  | "avatar"
  | "wallpaper"
  | "ai_profile"
  | "api_key";

export type RarityTier =
  | "free"
  | "special"
  | "exclusive"
  | "rare"
  | "legendary"
  | "vip"
  | "anime"
  | "bestseller";

export interface StoreItem {
  id: string;
  orderNumber: number;
  category: StoreCategory;
  title: string;
  description: string;
  price: number;
  rarity: RarityTier;
  artworkKey: string;
  customImageUrl?: string;
  apiValue?: string;
  gemsGrant?: number;
  enabled: boolean;
}

export interface AiEngineConfig {
  id: string;
  name: string;
  subtitle?: string;
  accentColor: string;
  bgClass: string;
  uiLayout: string;
  imageSrc?: string;
  chatBackgroundUrl?: string;
  systemPrompt?: string;
  gemCostPerMessage: number;
  enabled: boolean;
  isCustom?: boolean;
  placeholders: Record<Language, string>;
}

export interface GemPackage {
  id: string;
  title: string;
  gems: number;
  priceLabel: string;
  badge?: string;
  popular?: boolean;
}

export interface PromoCode {
  code: string;
  gems: number;
  maxUses: number;
  usedCount: number;
  usedBy: string[];
  createdAt: number;
  enabled: boolean;
}

export interface SiteNotification {
  id: string;
  title: string;
  message: string;
  level: "info" | "warning" | "promo";
  createdAt: number;
}

export interface UserProfileState {
  email: string;
  displayName: string;
  plan: "Standard" | "VIP" | "Admin";
  gems: number;
  infiniteGems: boolean;
  welcomeBonusClaimed: boolean;
  ownedItemIds: string[];
  activeAvatarId: string;
  activeProfileFrameId: string;
  activeMessageFrameId: string;
  activeWallpaperId: string;
  activeAiProfileId: string;
  autoWebSearch: boolean;
  soundEnabled: boolean;
  compactMessages: boolean;
  createdAt?: number;
}

export interface PublicPlatformSettings {
  storeName: string;
  storeHeadline: string;
  storeDescription: string;
  creatorName: string;
  defaultStartingGems: number;
  defaultMessageGemCost: number;
  defaultImageGemCost: number;
  apiModel: string;
  authBackgroundUrl?: string;
  authCenterAvatarUrl?: string;
  storeBackgroundUrl?: string;
  storeBannerUrl?: string;
  storeAvatarUrl?: string;
  telegramUrl: string;
  tiktokUrl: string;
  whatsappUrl?: string;
  maintenanceMode: boolean;
  maintenanceTitle: string;
  maintenanceMessage: string;
  gemPackages: GemPackage[];
  activeNotification?: SiteNotification | null;
}

export interface AdminPlatformSettings extends PublicPlatformSettings {
  apiBaseUrl: string;
  apiKey: string;
}

export interface Attachment {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  data?: string;
  previewUrl?: string;
  textContent?: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  thought?: string;
  sources?: GroundingSource[];
  attachments?: Attachment[];
  createdAt: number;
  isError?: boolean;
  aiId?: AiModelId;
}

export interface ChatSession {
  id: string;
  title: string;
  aiId: AiModelId;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

import { GemPackage, Language, RarityTier, StoreCategory, StoreItem } from "./types";

export interface Translations {
  dir: "ltr" | "rtl";
  getApp: string;
  viewOffers: string;
  newChat: string;
  greetingMorning: string;
  greetingEvening: string;
  placeholder: string;
  deepThinkLabel: string;
  deepThinkTooltip: string;
  webSearchLabel: string;
  webSearchTooltip: string;
  attachTooltip: string;
  sendTooltip: string;
  stopTooltip: string;
  micTooltip: string;
  thinkingTitle: string;
  thinkingInProgress: string;
  sourcesTitle: string;
  copyCode: string;
  copied: string;
  copyMessage: string;
  regenerate: string;
  speak: string;
  stopSpeaking: string;
  disclaimer: string;
  searchHistory: string;
  emptyHistory: string;
  today: string;
  yesterday: string;
  older: string;
  deleteChat: string;
  languageLabel: string;
  aiModelsLabel: string;
  suggestImageOrSticker: string;
  suggestWriteOrEdit: string;
  suggestImagePrompt: string;
  suggestWritePrompt: string;
  geminiHeadline: string;
  geminiSubtitle: string;
  geminiExplore: string;
  geminiDiscussion: string;
  geminiTask: string;
  geminiAuto: string;
  geminiPro: string;
  claudeGreeting: string;
  grokHeadline: string;
  perplexityHeadline: string;
  mistralHeadline: string;
  copilotHeadline: string;
  appModalTitle: string;
  appModalDesc: string;
  appInstallBtn: string;
  appCopyLink: string;
  appLinkCopied: string;
  appStepsTitle: string;
  appStep1: string;
  appStep2: string;
  close: string;
  networkError: string;
  storeTitle: string;
  settingsTitle: string;
  adminTitle: string;
  gemsLabel: string;
  freeLabel: string;
  buyBtn: string;
  activateBtn: string;
  activatedBtn: string;
  goToChat: string;
  profileAccountTitle: string;
  saveAccount: string;
  loginLabel: string;
  registerLabel: string;
  forgotPasswordLabel: string;
  logoutLabel: string;
  logoutShort: string;
  promoCodeLabel: string;
  redeemCodeBtn: string;
  imageGemNotice: string;
  loadingText: string;
  perMessageShort: string;

  // Store View
  storeSubtitle: string;
  storeSearchPlaceholder: string;
  storeSettingsCount: string;
  storeShopAll: string;
  storeRoyalBadge: string;
  storeDefaultHeadline: string;
  storeDefaultDesc: string;
  yourBalanceLabel: string;
  rechargeSlashCode: string;
  mainAllDesigns: string;
  mostFeaturedIn: string;
  activatedPrefix: string;
  purchasedPrefix: string;
  actionFailed: string;
  categoryLabels: Record<StoreCategory, string>;
  rarityLabels: Record<RarityTier, string>;

  // Settings View
  displayNameLabel: string;
  registeredEmailLabel: string;
  switchAccountBtn: string;
  profileAvatarHeading: string;
  profileAvatarSub: string;
  browseStoreFrames: string;
  purchasedFramesTitle: string;
  noFrameLabel: string;
  currentPlanLabel: string;
  savedAccountNotice: string;
  gemsApiStoreTitle: string;
  gemsApiStoreDesc: string;
  apiKeysStoreBtn: string;
  rechargeCodeBtn: string;
  aiEnginesSectionTitle: string;
  gemsPerMsgSuffix: string;
  autoWebSearchTitle: string;
  autoWebSearchDesc: string;
  soundTitle: string;
  soundDesc: string;
  compactTitle: string;
  compactDesc: string;
  aiProfileHeading: string;
  buyAiProfilesLink: string;
  autoPerEngineLabel: string;
  messageFramesHeading: string;
  buyNewFramesLink: string;
  noFrameDefaultLabel: string;
  framePreviewLabel: string;
  wallpapersHeading: string;
  autoPerAiInterface: string;
  welcomePreviewText: string;

  // Gems Modal
  gemsCodesTitle: string;
  aiChatRateLabel: string;
  imageRateLabel: string;
  currentGemsBalance: string;
  apiStoreAndItemsBtn: string;
  gemPackagesPricesTitle: string;
  rechargeContactHint: string;
  telegramRechargeBtn: string;
  tiktokRechargeBtn: string;
  whatsappRechargeBtn: string;
  redeemGiftCodeTitle: string;
  activatingCode: string;
  redeemCodeNowBtn: string;
  codeActivatedPrefix: string;
  codeActivatedSuffix: string;
  codeRedeemError: string;

  // Auth Gate & Maintenance
  authRegTitle: string;
  authLoginTitle: string;
  authResetTitle: string;
  authRegSubtitle: string;
  authLoginSubtitle: string;
  authResetSubtitle: string;
  authTabRegister: string;
  authTabLogin: string;
  authTabReset: string;
  authVerifyAdminNameLabel: string;
  authNameLabel: string;
  authNamePlaceholder: string;
  authEmailLabel: string;
  authPasswordLabel: string;
  authNewPasswordLabel: string;
  authNewPasswordPlaceholder: string;
  authWelcomeGiftLabel: string;
  authSubmitBusy: string;
  authSubmitRegister: string;
  authSubmitLogin: string;
  authSubmitReset: string;
  authForgotLoginLink: string;
  authResetSuccess: string;
  showHidePasswordLabel: string;
  maintenanceDefaultTitle: string;
  maintenanceDefaultDesc: string;
  maintenanceAdminBtn: string;

  // Admin Panel headers & tabs
  adminHeaderTitle: string;
  adminOpenSiteBtn: string;
  adminMaintBtn: string;
  adminMaintOnNotice: string;
  adminMaintOffNotice: string;
  adminBackToChat: string;
  adminTabUsers: string;
  adminTabStore: string;
  adminTabAis: string;
  adminTabPromos: string;
  adminTabSite: string;
  adminTabApi: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    dir: "ltr",
    getApp: "Obtenir l'application",
    viewOffers: "Voir les offres",
    newChat: "Nouvelle conversation",
    greetingMorning: "Bonjour, que puis-je faire pour vous ?",
    greetingEvening: "Bonsoir, que puis-je faire pour vous ?",
    placeholder: "Message à DeepSeek",
    deepThinkLabel: "Réflexion approfondie",
    deepThinkTooltip: "Activer la réflexion approfondie",
    webSearchLabel: "Recherche web",
    webSearchTooltip: "Activer la recherche sur le web",
    attachTooltip: "Joindre une image ou un fichier",
    sendTooltip: "Envoyer le message",
    stopTooltip: "Arrêter la génération",
    micTooltip: "Dictée vocale",
    thinkingTitle: "Processus de réflexion",
    thinkingInProgress: "Réflexion en cours...",
    sourcesTitle: "Sources web",
    copyCode: "Copier",
    copied: "Copié",
    copyMessage: "Copier la réponse",
    regenerate: "Régénérer",
    speak: "Écouter",
    stopSpeaking: "Arrêter",
    disclaimer: "Contenu généré par l'IA, vérifiez les informations importantes.",
    searchHistory: "Rechercher dans l'historique...",
    emptyHistory: "Aucune conversation enregistrée",
    today: "Aujourd'hui",
    yesterday: "Hier",
    older: "Plus ancien",
    deleteChat: "Supprimer",
    languageLabel: "Langue",
    aiModelsLabel: "Modèles IA",
    suggestImageOrSticker: "Créer une image ou un sticker",
    suggestWriteOrEdit: "Écrire ou modifier",
    suggestImagePrompt: "Décris-moi une idée visuelle créative et puissante pour un sticker ou une affiche.",
    suggestWritePrompt: "Écris-moi un texte percutant et puissant sur la force et la détermination.",
    geminiHeadline: "Découvrez Nano Banana 3",
    geminiSubtitle: "Nouveau look, nouveaux outils, nouveau modèle : donnez vie à vos idées les plus folles.",
    geminiExplore: "Explorer",
    geminiDiscussion: "Discussion",
    geminiTask: "Tâche",
    geminiAuto: "Auto",
    geminiPro: "Pro",
    claudeGreeting: "Comment puis-je vous aider ?",
    grokHeadline: "Demandez n'importe quoi.",
    perplexityHeadline: "Où commence la connaissance",
    mistralHeadline: "Le Chat · Mistral AI",
    copilotHeadline: "Votre compagnon du quotidien",
    appModalTitle: "Obtenir l'application",
    appModalDesc: "Accédez instantanément à votre assistant depuis votre écran d'accueil sur mobile ou ordinateur.",
    appInstallBtn: "Installer l'application",
    appCopyLink: "Copier le lien de l'app",
    appLinkCopied: "Lien copié",
    appStepsTitle: "Installation rapide sur mobile",
    appStep1: "Sur Safari (iOS) : appuyez sur Partager puis « Sur l'écran d'accueil ».",
    appStep2: "Sur Chrome (Android) : ouvrez le menu ⋮ puis « Ajouter à l'écran d'accueil ».",
    close: "Fermer",
    networkError: "Impossible de contacter le serveur. Veuillez réessayer.",
    storeTitle: "Boutique",
    settingsTitle: "Paramètres",
    adminTitle: "Admin",
    gemsLabel: "gemmes",
    freeLabel: "Gratuit",
    buyBtn: "Acheter",
    activateBtn: "Activer",
    activatedBtn: "Activé",
    goToChat: "Aller au chat IA",
    profileAccountTitle: "Profil & Compte",
    saveAccount: "Enregistrer",
    loginLabel: "Connexion",
    registerLabel: "Créer un compte",
    forgotPasswordLabel: "Mot de passe oublié ?",
    logoutLabel: "Déconnexion",
    logoutShort: "Sortir",
    promoCodeLabel: "Code cadeau",
    redeemCodeBtn: "Activer le code",
    imageGemNotice: "Image : 15 gemmes",
    loadingText: "Chargement...",
    perMessageShort: "/ msg",

    storeSubtitle: "Boutique d'avatars, cadres et thèmes",
    storeSearchPlaceholder: "Rechercher dans la boutique",
    storeSettingsCount: "Paramètres boutique",
    storeShopAll: "Explorer la boutique",
    storeRoyalBadge: "Thème Royal Violet",
    storeDefaultHeadline: "Boutique Exclusive Dark gpt",
    storeDefaultDesc: "Achetez des cadres de profil, cadres de messages, thèmes violets et profils IA, puis activez-les dans vos paramètres.",
    yourBalanceLabel: "Votre solde",
    rechargeSlashCode: "Recharger / Code",
    mainAllDesigns: "Accueil - Tous les designs",
    mostFeaturedIn: "Les plus populaires sur",
    activatedPrefix: "Activé :",
    purchasedPrefix: "Acheté et activé :",
    actionFailed: "Action impossible",
    categoryLabels: {
      profile_frame: "Cadres de profil",
      message_frame: "Cadres de message",
      avatar: "Avatars",
      wallpaper: "Fonds d'écran",
      ai_profile: "Profils IA",
      api_key: "Clés API",
    },
    rarityLabels: {
      free: "Gratuit",
      special: "Spécial",
      exclusive: "Exclusif",
      rare: "Rare",
      legendary: "Légendaire",
      vip: "VIP",
      anime: "Anime",
      bestseller: "Meilleure vente",
    },

    displayNameLabel: "Nom affiché",
    registeredEmailLabel: "E-mail enregistré",
    switchAccountBtn: "Déconnexion / Changer de compte",
    profileAvatarHeading: "Avatar du profil (choisissez votre icône)",
    profileAvatarSub: "Achetez d'autres avatars et cadres dans la boutique",
    browseStoreFrames: "Parcourir les cadres →",
    purchasedFramesTitle: "Cadres de profil achetés",
    noFrameLabel: "Sans cadre",
    currentPlanLabel: "Offre actuelle :",
    savedAccountNotice: "Informations du compte enregistrées",
    gemsApiStoreTitle: "Boutique Gemmes & Clés API",
    gemsApiStoreDesc: "Choisissez parmi les clés API officielles et achetez avec vos gemmes instantanément.",
    apiKeysStoreBtn: "Boutique Clés API",
    rechargeCodeBtn: "Recharger / Code",
    aiEnginesSectionTitle: "Moteurs et modèles d'IA",
    gemsPerMsgSuffix: "gemmes / msg",
    autoWebSearchTitle: "Activer la recherche web par défaut",
    autoWebSearchDesc: "Utiliser la recherche vérifiée en cas de besoin",
    soundTitle: "Sons et notifications",
    soundDesc: "Jouer une alerte douce à la fin de la réponse",
    compactTitle: "Affichage compact des messages",
    compactDesc: "Afficher plus de messages à l'écran",
    aiProfileHeading: "Profil de l'IA",
    buyAiProfilesLink: "Acheter des profils IA →",
    autoPerEngineLabel: "Auto selon le moteur",
    messageFramesHeading: "Cadres des bulles de discussion",
    buyNewFramesLink: "Acheter de nouveaux cadres →",
    noFrameDefaultLabel: "Sans cadre (par défaut)",
    framePreviewLabel: "Aperçu du cadre",
    wallpapersHeading: "Fonds d'écran du chat",
    autoPerAiInterface: "Auto selon l'interface IA",
    welcomePreviewText: "Bienvenue",

    gemsCodesTitle: "Gemmes & Codes Cadeaux",
    aiChatRateLabel: "Chat IA",
    imageRateLabel: "Envoi d'image",
    currentGemsBalance: "Solde actuel de gemmes",
    apiStoreAndItemsBtn: "Boutique Clés API & Articles",
    gemPackagesPricesTitle: "Tarifs des packs de gemmes",
    rechargeContactHint: "Pour recharger vos gemmes, contactez-nous :",
    telegramRechargeBtn: "Telegram Recharge",
    tiktokRechargeBtn: "TikTok @artthuroficial_100",
    whatsappRechargeBtn: "WhatsApp Direct",
    redeemGiftCodeTitle: "Activer un code cadeau",
    activatingCode: "Activation en cours...",
    redeemCodeNowBtn: "Valider le code",
    codeActivatedPrefix: "Code activé !",
    codeActivatedSuffix: "gemmes ajoutées à votre solde.",
    codeRedeemError: "Impossible d'activer ce code.",

    authRegTitle: "Créer un nouveau compte",
    authLoginTitle: "Connexion",
    authResetTitle: "Réinitialiser le mot de passe",
    authRegSubtitle: "gemmes offertes une seule fois à l'inscription",
    authLoginSubtitle: "Connectez-vous à votre compte",
    authResetSubtitle: "Créez un nouveau mot de passe pour votre compte",
    authTabRegister: "Inscription",
    authTabLogin: "Connexion",
    authTabReset: "Mot de passe oublié",
    authVerifyAdminNameLabel: "Nom Admin enregistré pour vérification",
    authNameLabel: "Nom",
    authNamePlaceholder: "Entrez votre nom...",
    authEmailLabel: "Adresse e-mail",
    authPasswordLabel: "Mot de passe",
    authNewPasswordLabel: "Nouveau mot de passe",
    authNewPasswordPlaceholder: "Nouveau mot de passe (6+ caractères)",
    authWelcomeGiftLabel: "Cadeau de bienvenue (1 seule fois) :",
    authSubmitBusy: "Traitement...",
    authSubmitRegister: "Créer le compte et entrer",
    authSubmitLogin: "Accéder à la plateforme",
    authSubmitReset: "Enregistrer le mot de passe",
    authForgotLoginLink: "Mot de passe oublié ? Créer un nouveau mot de passe",
    authResetSuccess: "Nouveau mot de passe enregistré et connexion réussie.",
    showHidePasswordLabel: "Afficher ou masquer le mot de passe",
    maintenanceDefaultTitle: "Site en maintenance",
    maintenanceDefaultDesc: "Nous mettons à jour la plateforme pour améliorer la vitesse et les fonctionnalités. De retour très vite.",
    maintenanceAdminBtn: "Accès Administration",

    adminHeaderTitle: "Panneau d'administration",
    adminOpenSiteBtn: "Ouvrir le site pour tous",
    adminMaintBtn: "Mode maintenance",
    adminMaintOnNotice: "Mode maintenance activé",
    adminMaintOffNotice: "Site rouvert à tous",
    adminBackToChat: "Retour au chat",
    adminTabUsers: "Utilisateurs & Gemmes",
    adminTabStore: "Boutique & Images",
    adminTabAis: "Tarifs, IA & Fonds",
    adminTabPromos: "Codes Cadeaux",
    adminTabSite: "Site, Maintenance & Fond",
    adminTabApi: "Paramètres API",
  },
  ar: {
    dir: "rtl",
    getApp: "الحصول على التطبيق",
    viewOffers: "عرض الباقات",
    newChat: "محادثة جديدة",
    greetingMorning: "صباح الخير، كيف يمكنني مساعدتك؟",
    greetingEvening: "مساء الخير، كيف يمكنني مساعدتك؟",
    placeholder: "أرسل رسالة إلى DeepSeek",
    deepThinkLabel: "التفكير العميق",
    deepThinkTooltip: "تفعيل وضع التفكير العميق",
    webSearchLabel: "البحث في الويب",
    webSearchTooltip: "تفعيل البحث المباشر في الويب",
    attachTooltip: "إرفاق صورة أو ملف",
    sendTooltip: "إرسال الرسالة",
    stopTooltip: "إيقاف التوليد",
    micTooltip: "إدخال صوتي",
    thinkingTitle: "مسار التفكير",
    thinkingInProgress: "جاري التفكير العميق...",
    sourcesTitle: "المصادر من الويب",
    copyCode: "نسخ",
    copied: "تم النسخ",
    copyMessage: "نسخ الرد",
    regenerate: "إعادة التوليد",
    speak: "استماع",
    stopSpeaking: "إيقاف الصوت",
    disclaimer: "قد يرتكب الذكاء الاصطناعي أخطاء، تحقق من المعلومات المهمة.",
    searchHistory: "البحث في السجل...",
    emptyHistory: "لا توجد محادثات محفوظة",
    today: "اليوم",
    yesterday: "أمس",
    older: "سابقاً",
    deleteChat: "حذف",
    languageLabel: "اللغة",
    aiModelsLabel: "اختر الذكاء الاصطناعي",
    suggestImageOrSticker: "إنشاء صورة أو ملصق",
    suggestWriteOrEdit: "كتابة أو تعديل نص",
    suggestImagePrompt: "صِف لي تصميماً قوياً ومبتكراً لملصق أو صورة احترافية.",
    suggestWritePrompt: "اكتب لي عبارات قوية ومهيبة تعبر عن القوة المطلقة.",
    geminiHeadline: "اكتشف Nano Banana 3",
    geminiSubtitle: "مظهر جديد وأدوات جديدة ونموذج متطور: حوّل أفكارك إلى واقع.",
    geminiExplore: "استكشاف",
    geminiDiscussion: "محادثة",
    geminiTask: "مهمة",
    geminiAuto: "تلقائي",
    geminiPro: "احترافي",
    claudeGreeting: "كيف يمكنني مساعدتك اليوم؟",
    grokHeadline: "اسأل عن أي شيء بلا حدود.",
    perplexityHeadline: "حيث تبدأ المعرفة الحقيقية",
    mistralHeadline: "Le Chat · Mistral AI",
    copilotHeadline: "مساعدك الذكي اليومي",
    appModalTitle: "الحصول على التطبيق",
    appModalDesc: "ثبّت المساعد على شاشتك الرئيسية للوصول الفوري من الهاتف أو الكمبيوتر.",
    appInstallBtn: "تثبيت التطبيق",
    appCopyLink: "نسخ رابط التطبيق",
    appLinkCopied: "تم نسخ الرابط",
    appStepsTitle: "التثبيت السريع على الهاتف",
    appStep1: "في متصفح Safari (iOS): اضغط على مشاركة ثم «إضافة إلى الشاشة الرئيسية».",
    appStep2: "في متصفح Chrome (Android): افتح القائمة ⋮ ثم اختر «تثبيت التطبيق».",
    close: "إغلاق",
    networkError: "تعذر الاتصال بالخادم. يرجى المحاولة مرة أخرى.",
    storeTitle: "المتجر",
    settingsTitle: "الإعدادات",
    adminTitle: "الإدارة",
    gemsLabel: "جوهرة",
    freeLabel: "مجاني",
    buyBtn: "شراء",
    activateBtn: "تفعيل",
    activatedBtn: "مفعّل",
    goToChat: "الذهاب لمحادثة الذكاء الاصطناعي",
    profileAccountTitle: "الملف الشخصي والحساب",
    saveAccount: "حفظ الحساب",
    loginLabel: "تسجيل الدخول",
    registerLabel: "إنشاء حساب",
    forgotPasswordLabel: "نسيت كلمة المرور؟",
    logoutLabel: "تسجيل الخروج",
    logoutShort: "خروج",
    promoCodeLabel: "كود الهدايا",
    redeemCodeBtn: "تفعيل الكود",
    imageGemNotice: "إرسال صورة: 15 جوهرة",
    loadingText: "جاري التحميل...",
    perMessageShort: "/ رسالة",

    storeSubtitle: "متجر البروفايلات والإطارات والخلفيات",
    storeSearchPlaceholder: "ابحث في المتجر",
    storeSettingsCount: "إعدادات المتجر",
    storeShopAll: "الشراء والمتجر",
    storeRoyalBadge: "الخلفية البنفسجية الملكية",
    storeDefaultHeadline: "متجر Dark gpt الحصري",
    storeDefaultDesc: "اشترِ إطارات البروفايل، إطارات الرسائل، الخلفيات البنفسجية، وبروفايلات الشخص والذكاء وفعّلها من إعدادات المتجر.",
    yourBalanceLabel: "رصيدك",
    rechargeSlashCode: "شحن / كود",
    mainAllDesigns: "الرئيسية - كل التصاميم",
    mostFeaturedIn: "الأكثر تميزاً في",
    activatedPrefix: "تم تفعيل",
    purchasedPrefix: "تم شراء وتفعيل",
    actionFailed: "تعذر تنفيذ العملية",
    categoryLabels: {
      profile_frame: "إطارات البروفايل",
      message_frame: "إطارات الرسائل",
      avatar: "البروفايلات",
      wallpaper: "الخلفيات",
      ai_profile: "بروفايلات الذكاء",
      api_key: "مفاتيح API",
    },
    rarityLabels: {
      free: "مجاني",
      special: "مميز",
      exclusive: "حصري",
      rare: "نادر",
      legendary: "أسطوري",
      vip: "VIP",
      anime: "أنمي",
      bestseller: "الأكثر مبيعاً",
    },

    displayNameLabel: "الاسم الظاهر",
    registeredEmailLabel: "البريد الإلكتروني المسجل",
    switchAccountBtn: "تسجيل الخروج / تبديل الحساب",
    profileAvatarHeading: "صورة البروفايل (اختر أيقونة لحسابك)",
    profileAvatarSub: "يمكنك شراء بروفايلات وإطارات إضافية من المتجر",
    browseStoreFrames: "← تصفح إطارات المتجر",
    purchasedFramesTitle: "إطارات البروفايل المشتراة",
    noFrameLabel: "بدون إطار",
    currentPlanLabel: "الخطة الحالية:",
    savedAccountNotice: "تم حفظ بيانات الحساب بنجاح",
    gemsApiStoreTitle: "متجر الجواهر ومفاتيح API",
    gemsApiStoreDesc: "اختر من بين مفاتيح API المتوفرة من الإدارة واشترِ بالجواهر الذهبية مع تسليم فوري.",
    apiKeysStoreBtn: "متجر مفاتيح API",
    rechargeCodeBtn: "شحن الجواهر / الكود",
    aiEnginesSectionTitle: "محركات ونماذج الذكاء الاصطناعي",
    gemsPerMsgSuffix: "جوهرة / رسالة",
    autoWebSearchTitle: "تفعيل البحث في الويب تلقائياً",
    autoWebSearchDesc: "استخدام البحث الموثق عند الحاجة",
    soundTitle: "الأصوات والتنبيهات",
    soundDesc: "تشغيل تنبيه لطيف عند اكتمال الرد",
    compactTitle: "العرض المضغوط للرسائل",
    compactDesc: "عرض رسائل أكثر داخل الشاشة",
    aiProfileHeading: "بروفايل الذكاء الاصطناعي",
    buyAiProfilesLink: "شراء بروفايلات من المتجر ←",
    autoPerEngineLabel: "تلقائي حسب المحرك",
    messageFramesHeading: "إطارات الرسائل داخل المحادثة",
    buyNewFramesLink: "شراء إطارات جديدة ←",
    noFrameDefaultLabel: "بدون إطار (الوضع الافتراضي)",
    framePreviewLabel: "معاينة الإطار",
    wallpapersHeading: "خلفيات الشاشة والمحادثة",
    autoPerAiInterface: "تلقائي حسب واجهة الذكاء",
    welcomePreviewText: "مرحباً بك",

    gemsCodesTitle: "الجواهر وأكواد الهدايا",
    aiChatRateLabel: "محادثة الذكاء",
    imageRateLabel: "إرسال صورة",
    currentGemsBalance: "رصيد الجواهر الحالي",
    apiStoreAndItemsBtn: "متجر مفاتيح API والعناصر",
    gemPackagesPricesTitle: "أسعار باقات شحن الجواهر",
    rechargeContactHint: "لشحن الجواهر تواصل معنا مباشرة عبر:",
    telegramRechargeBtn: "تيليغرام للشحن",
    tiktokRechargeBtn: "تيك توك @artthuroficial_100",
    whatsappRechargeBtn: "واتساب للشحن المباشر",
    redeemGiftCodeTitle: "تفعيل كود الجواهر والهدايا",
    activatingCode: "جاري التفعيل...",
    redeemCodeNowBtn: "تفعيل الكود الآن",
    codeActivatedPrefix: "تم تفعيل الكود وإضافة",
    codeActivatedSuffix: "جوهرة إلى رصيدك!",
    codeRedeemError: "تعذر تفعيل الكود.",

    authRegTitle: "إنشاء حساب جديد",
    authLoginTitle: "تسجيل الدخول",
    authResetTitle: "استعادة كلمة المرور",
    authRegSubtitle: "هدية جوهرة لمرة واحدة عند التسجيل",
    authLoginSubtitle: "ادخل إلى حسابك في",
    authResetSubtitle: "أنشئ كلمة مرور جديدة لحسابك",
    authTabRegister: "إنشاء حساب",
    authTabLogin: "تسجيل الدخول",
    authTabReset: "نسيت كلمة المرور",
    authVerifyAdminNameLabel: "الاسم المسجل في حساب الإدارة للتحقق",
    authNameLabel: "الاسم",
    authNamePlaceholder: "أدخل اسمك...",
    authEmailLabel: "البريد الإلكتروني",
    authPasswordLabel: "كلمة المرور",
    authNewPasswordLabel: "كلمة المرور الجديدة",
    authNewPasswordPlaceholder: "أدخل كلمة مرور جديدة (6 أحرف+)",
    authWelcomeGiftLabel: "هدية التسجيل (مرة واحدة فقط):",
    authSubmitBusy: "جاري التنفيذ...",
    authSubmitRegister: "إنشاء الحساب والدخول",
    authSubmitLogin: "دخول إلى المنصة",
    authSubmitReset: "تعيين كلمة المرور الجديدة",
    authForgotLoginLink: "نسيت كلمة المرور؟ أنشئ كلمة مرور جديدة",
    authResetSuccess: "تم إنشاء كلمة المرور الجديدة بنجاح وتم تسجيل دخولك.",
    showHidePasswordLabel: "إظهار أو إخفاء كلمة المرور",
    maintenanceDefaultTitle: "الموقع قيد التطوير والصيانة الآن",
    maintenanceDefaultDesc: "نحن نقوم بتحديث المنصة الآن لتحسين السرعة وإضافة ميزات جديدة. سنعود خلال دقائق.",
    maintenanceAdminBtn: "دخول الإدارة",

    adminHeaderTitle: "لوحة التحكم الإدارية",
    adminOpenSiteBtn: "فتح الموقع للجميع",
    adminMaintBtn: "إيقاف الموقع (صيانة)",
    adminMaintOnNotice: "تم تفعيل وضع الصيانة (الموقع مغلق لغير الإدارة)",
    adminMaintOffNotice: "تم فتح الموقع للجميع",
    adminBackToChat: "العودة للمحادثة",
    adminTabUsers: "المستخدمين والشحن",
    adminTabStore: "منتجات المتجر والصور",
    adminTabAis: "الأسعار والذكاء والخلفيات",
    adminTabPromos: "مولّد أكواد الهدايا",
    adminTabSite: "الموقع والصيانة والخلفية",
    adminTabApi: "إعدادات API",
  },
  en: {
    dir: "ltr",
    getApp: "Get App",
    viewOffers: "View Plans",
    newChat: "New chat",
    greetingMorning: "Good morning, how can I help you?",
    greetingEvening: "Good evening, how can I help you?",
    placeholder: "Message DeepSeek",
    deepThinkLabel: "DeepThink",
    deepThinkTooltip: "Toggle deep reasoning mode",
    webSearchLabel: "Search",
    webSearchTooltip: "Toggle web search grounding",
    attachTooltip: "Attach image or file",
    sendTooltip: "Send message",
    stopTooltip: "Stop generating",
    micTooltip: "Voice input",
    thinkingTitle: "Thought process",
    thinkingInProgress: "Thinking deeply...",
    sourcesTitle: "Web sources",
    copyCode: "Copy",
    copied: "Copied",
    copyMessage: "Copy response",
    regenerate: "Regenerate",
    speak: "Speak",
    stopSpeaking: "Stop",
    disclaimer: "AI-generated content. Please verify important information.",
    searchHistory: "Search conversations...",
    emptyHistory: "No saved conversations",
    today: "Today",
    yesterday: "Yesterday",
    older: "Older",
    deleteChat: "Delete",
    languageLabel: "Language",
    aiModelsLabel: "AI Models",
    suggestImageOrSticker: "Create an image or sticker",
    suggestWriteOrEdit: "Write or edit",
    suggestImagePrompt: "Design a powerful, bold concept for a dark emblem or sticker.",
    suggestWritePrompt: "Write powerful, commanding statements about raw strength and determination.",
    geminiHeadline: "Meet Nano Banana 3",
    geminiSubtitle: "New look, new tools, new model: bring your wildest ideas to life.",
    geminiExplore: "Explore",
    geminiDiscussion: "Chat",
    geminiTask: "Task",
    geminiAuto: "Auto",
    geminiPro: "Pro",
    claudeGreeting: "How can I help you today?",
    grokHeadline: "Ask anything.",
    perplexityHeadline: "Where knowledge begins",
    mistralHeadline: "Le Chat · Mistral AI",
    copilotHeadline: "Your everyday AI companion",
    appModalTitle: "Get the App",
    appModalDesc: "Launch directly from your home screen or desktop for faster access.",
    appInstallBtn: "Install App",
    appCopyLink: "Copy app link",
    appLinkCopied: "Link copied",
    appStepsTitle: "Quick mobile installation",
    appStep1: "On Safari (iOS): tap Share, then select \"Add to Home Screen\".",
    appStep2: "On Chrome (Android): open menu ⋮ and tap \"Install app\".",
    close: "Close",
    networkError: "Unable to reach the server. Please try again.",
    storeTitle: "Store",
    settingsTitle: "Settings",
    adminTitle: "Admin",
    gemsLabel: "gems",
    freeLabel: "Free",
    buyBtn: "Buy",
    activateBtn: "Activate",
    activatedBtn: "Active",
    goToChat: "Go to AI Chat",
    profileAccountTitle: "Profile & Account",
    saveAccount: "Save Account",
    loginLabel: "Sign In",
    registerLabel: "Create Account",
    forgotPasswordLabel: "Forgot Password?",
    logoutLabel: "Log Out",
    logoutShort: "Logout",
    promoCodeLabel: "Promo Code",
    redeemCodeBtn: "Redeem Code",
    imageGemNotice: "Image: 15 gems",
    loadingText: "Loading...",
    perMessageShort: "/ msg",

    storeSubtitle: "Avatars, frames & themes store",
    storeSearchPlaceholder: "Search store",
    storeSettingsCount: "Store settings",
    storeShopAll: "Shop & Browse",
    storeRoyalBadge: "Royal Purple Theme",
    storeDefaultHeadline: "Exclusive Dark gpt Store",
    storeDefaultDesc: "Buy profile frames, message frames, purple wallpapers, and AI avatars, then equip them in Settings.",
    yourBalanceLabel: "Balance",
    rechargeSlashCode: "Top Up / Code",
    mainAllDesigns: "Home - All Designs",
    mostFeaturedIn: "Featured in",
    activatedPrefix: "Equipped:",
    purchasedPrefix: "Purchased & equipped:",
    actionFailed: "Action failed",
    categoryLabels: {
      profile_frame: "Profile Frames",
      message_frame: "Message Frames",
      avatar: "Avatars",
      wallpaper: "Wallpapers",
      ai_profile: "AI Profiles",
      api_key: "API Keys",
    },
    rarityLabels: {
      free: "Free",
      special: "Special",
      exclusive: "Exclusive",
      rare: "Rare",
      legendary: "Legendary",
      vip: "VIP",
      anime: "Anime",
      bestseller: "Bestseller",
    },

    displayNameLabel: "Display Name",
    registeredEmailLabel: "Registered Email",
    switchAccountBtn: "Log Out / Switch Account",
    profileAvatarHeading: "Profile Avatar (choose your icon)",
    profileAvatarSub: "Buy extra avatars and frames from the store",
    browseStoreFrames: "Browse store frames →",
    purchasedFramesTitle: "Owned Profile Frames",
    noFrameLabel: "No Frame",
    currentPlanLabel: "Current Plan:",
    savedAccountNotice: "Account details saved successfully",
    gemsApiStoreTitle: "Gems & API Keys Store",
    gemsApiStoreDesc: "Pick from official Admin API keys and purchase with gems for instant delivery.",
    apiKeysStoreBtn: "API Keys Store",
    rechargeCodeBtn: "Top Up / Promo Code",
    aiEnginesSectionTitle: "AI Engines & Models",
    gemsPerMsgSuffix: "gems / msg",
    autoWebSearchTitle: "Auto-enable Web Search",
    autoWebSearchDesc: "Use verified web grounding when helpful",
    soundTitle: "Sounds & Alerts",
    soundDesc: "Play a subtle alert when a reply finishes",
    compactTitle: "Compact Message View",
    compactDesc: "Fit more messages on screen",
    aiProfileHeading: "AI Avatar Profile",
    buyAiProfilesLink: "Buy AI profiles →",
    autoPerEngineLabel: "Auto per AI Engine",
    messageFramesHeading: "Chat Message Frames",
    buyNewFramesLink: "Buy new frames →",
    noFrameDefaultLabel: "No Frame (Default)",
    framePreviewLabel: "Frame Preview",
    wallpapersHeading: "Chat & Screen Wallpapers",
    autoPerAiInterface: "Auto per AI interface",
    welcomePreviewText: "Welcome",

    gemsCodesTitle: "Gems & Gift Codes",
    aiChatRateLabel: "AI chat",
    imageRateLabel: "Image attachment",
    currentGemsBalance: "Current Gems Balance",
    apiStoreAndItemsBtn: "API Keys & Items Store",
    gemPackagesPricesTitle: "Gem Recharge Packages",
    rechargeContactHint: "Contact us directly to top up your gems:",
    telegramRechargeBtn: "Telegram Top-Up",
    tiktokRechargeBtn: "TikTok @artthuroficial_100",
    whatsappRechargeBtn: "WhatsApp Direct",
    redeemGiftCodeTitle: "Redeem Gems Promo Code",
    activatingCode: "Redeeming...",
    redeemCodeNowBtn: "Redeem Code Now",
    codeActivatedPrefix: "Code redeemed! Added",
    codeActivatedSuffix: "gems to your balance.",
    codeRedeemError: "Unable to redeem code.",

    authRegTitle: "Create New Account",
    authLoginTitle: "Sign In",
    authResetTitle: "Reset Password",
    authRegSubtitle: "gems gifted once on signup",
    authLoginSubtitle: "Sign in to your account on",
    authResetSubtitle: "Set a new password for your account",
    authTabRegister: "Sign Up",
    authTabLogin: "Sign In",
    authTabReset: "Forgot Password",
    authVerifyAdminNameLabel: "Registered Admin display name for verification",
    authNameLabel: "Name",
    authNamePlaceholder: "Enter your name...",
    authEmailLabel: "Email Address",
    authPasswordLabel: "Password",
    authNewPasswordLabel: "New Password",
    authNewPasswordPlaceholder: "Enter new password (6+ chars)",
    authWelcomeGiftLabel: "Signup Bonus (one-time only):",
    authSubmitBusy: "Please wait...",
    authSubmitRegister: "Create Account & Enter",
    authSubmitLogin: "Enter Platform",
    authSubmitReset: "Save New Password",
    authForgotLoginLink: "Forgot password? Create a new password",
    authResetSuccess: "New password saved and signed in.",
    showHidePasswordLabel: "Show or hide password",
    maintenanceDefaultTitle: "Under Development & Maintenance",
    maintenanceDefaultDesc: "We are upgrading the platform for faster performance and new features. Back shortly.",
    maintenanceAdminBtn: "Admin Login",

    adminHeaderTitle: "Admin Control Panel",
    adminOpenSiteBtn: "Open Site for Everyone",
    adminMaintBtn: "Pause Site (Maintenance)",
    adminMaintOnNotice: "Maintenance mode enabled (restricted to Admin)",
    adminMaintOffNotice: "Site reopened for all users",
    adminBackToChat: "Back to Chat",
    adminTabUsers: "Users & Gems",
    adminTabStore: "Store Items & Images",
    adminTabAis: "Rates, AI & Backgrounds",
    adminTabPromos: "Promo Codes",
    adminTabSite: "Site, Maintenance & BG",
    adminTabApi: "API Settings",
  },
};

export function getTimeGreeting(lang: Language): string {
  const hour = new Date().getHours();
  const isEvening = hour >= 17 || hour < 5;
  return isEvening ? TRANSLATIONS[lang].greetingEvening : TRANSLATIONS[lang].greetingMorning;
}

const STORE_ITEM_I18N: Record<
  string,
  Record<"fr" | "en", { title: string; description: string }>
> = {
  "pf-golden-dragon": {
    fr: {
      title: "Cadre Dragon d'Or Impérial",
      description: "Dragon doré légendaire enroulé autour d'un anneau d'or.",
    },
    en: {
      title: "Imperial Golden Dragon Frame",
      description: "Legendary golden dragon coiled around a gilded metallic ring.",
    },
  },
  "pf-official-crown": {
    fr: {
      title: "Cadre Royal Official",
      description: "Cadre doré luxueux avec badge Official, couronne royale et étoiles.",
    },
    en: {
      title: "Royal Official Crown Frame",
      description: "Luxury gold frame with Official crest, royal crown, and glowing stars.",
    },
  },
  "pf-fire-dragon": {
    fr: {
      title: "Cadre Dragon de Feu Rouge",
      description: "Flammes ardentes avec un dragon rouge enroulé sur un anneau argenté.",
    },
    en: {
      title: "Crimson Fire Dragon Frame",
      description: "Blazing flames with a crimson dragon coiled over a silver ring.",
    },
  },
  "pf-gothic-thorns": {
    fr: {
      title: "Cadre Épines Gothiques",
      description: "Anneau de fer sombre orné d'épines tranchantes et d'une aura obscure.",
    },
    en: {
      title: "Gothic Thorns Frame",
      description: "Dark iron ring spiked with sharp thorns and dark presence.",
    },
  },
  "pf-ice-fire-dragons": {
    fr: {
      title: "Cadre Dragons Feu & Glace",
      description: "Deux dragons mythiques entourés d'une aura de flammes bleues et orange.",
    },
    en: {
      title: "Twin Ice & Fire Dragons Frame",
      description: "Mythic twin dragons wreathed in blue frost and orange fire.",
    },
  },
  "pf-blue-oni-blades": {
    fr: {
      title: "Cadre Oni Bleu & Katanas",
      description: "Masque Oni bleu ardent accompagné de katanas et lames de combat.",
    },
    en: {
      title: "Blue Oni & Katanas Frame",
      description: "Blazing blue Oni mask framed by twin katanas.",
    },
  },
  "pf-royal-gold-lion": {
    fr: {
      title: "Cadre Lion Royal & Or",
      description: "Lion d'or majestueux serti de cristaux jaunes et ornements royaux.",
    },
    en: {
      title: "Royal Gold Lion Frame",
      description: "Majestic golden lion inlaid with amber crystals and royal filigree.",
    },
  },
  "mf-purple-crest": {
    fr: {
      title: "Cadre Crête Violette",
      description: "Plaque de message argentée ornée d'épines et d'une lueur violette.",
    },
    en: {
      title: "Purple Crest Message Frame",
      description: "Metallic silver chat frame etched with thorns and violet aura.",
    },
  },
  "mf-golden-eagle": {
    fr: {
      title: "Cadre Aigle d'Or & Éclairs",
      description: "Aigle doré déployant ses ailes avec des éclairs sur vos messages.",
    },
    en: {
      title: "Golden Eagle & Lightning Frame",
      description: "Spreading golden eagle with lightning bolts over your messages.",
    },
  },
  "mf-crimson-dragon": {
    fr: {
      title: "Cadre Dragon Pourpre",
      description: "Cadeau gratuit pour encadrer vos messages d'un style dragon pourpre.",
    },
    en: {
      title: "Crimson Dragon Frame",
      description: "Free gift wrapping your messages in a bold crimson dragon border.",
    },
  },
  "av-neon-oni": {
    fr: { title: "Oni Néon Bleu", description: "Masque Oni bleu brillant à l'esprit cybernétique." },
    en: { title: "Neon Blue Oni", description: "Glowing blue Oni mask forged for the digital beast." },
  },
  "av-guy-fawkes": {
    fr: { title: "Masque de l'Ombre", description: "Masque mystérieux emblématique au contraste sombre." },
    en: { title: "Shadow Mask", description: "Iconic high-contrast dark anonymous mask." },
  },
  "av-anonymous": {
    fr: { title: "Légion Anonyme", description: "Emblème noir et blanc net de la légion anonyme." },
    en: { title: "Anonymous Legion", description: "Sharp monochrome Anonymous legion emblem." },
  },
  "av-purple-wolf": {
    fr: { title: "Loup Violet Royal", description: "Loup violet légendaire aux yeux perçants." },
    en: { title: "Royal Purple Wolf", description: "Legendary glowing purple wolf with piercing eyes." },
  },
  "av-phantom-skull": {
    fr: { title: "Crâne Fantôme", description: "Combattant tactique sous éclairage rouge et violet." },
    en: { title: "Phantom Skull", description: "Tactical skull warrior bathed in crimson and violet light." },
  },
  "av-matrix-spartan": {
    fr: { title: "Spartiate Matrix", description: "Guerrier spartiate illuminé par le code vert Matrix." },
    en: { title: "Matrix Spartan", description: "Spartan warrior glowing with emerald Matrix code." },
  },
  "av-tactical-ghost": {
    fr: { title: "Fantôme Tactique", description: "Spectre de combat au crâne métallique et regard glacial." },
    en: { title: "Tactical Ghost", description: "Combat phantom with metallic skull and icy blue eyes." },
  },
  "av-eclipse-mask": {
    fr: { title: "Masque Éclipse", description: "Masque d'argent serti d'une lueur violette mystérieuse." },
    en: { title: "Eclipse Mask", description: "Silver eclipse mask accented with faint violet light." },
  },
  "av-fsociety": {
    fr: { title: "Ombre Pourpre", description: "Silhouette pourpre entourée d'une couronne de laurier rouge." },
    en: { title: "Crimson Shadow", description: "Mysterious crimson silhouette within a red laurel wreath." },
  },
  "av-crimson-ninja": {
    fr: { title: "Ninja des Ombres", description: "Ninja combattant entouré d'une aura de feu ardent." },
    en: { title: "Crimson Ninja", description: "Shadow ninja engulfed in a fierce combat aura." },
  },
  "av-golden-dragon-seal": {
    fr: { title: "Sceau Dragon d'Or", description: "Sceau impérial du dragon doré gravé sur métal noir." },
    en: { title: "Golden Dragon Seal", description: "Imperial golden dragon seal engraved on black steel." },
  },
  "av-horned-demon": {
    fr: { title: "Bête aux Cornes d'Argent", description: "Icône mythique aux cornes blanches et aura de feu." },
    en: { title: "Silver-Horned Beast", description: "Mythic white-horned beast surrounded by a blazing halo." },
  },
  "wp-purple-wolf": {
    fr: { title: "Fond Loup Violet", description: "Arrière-plan royal Loup Violet pour votre chat." },
    en: { title: "Purple Wolf Wallpaper", description: "Royal Purple Wolf backdrop for your chat workspace." },
  },
  "wp-anonymous-dark": {
    fr: { title: "Fond Nuit Profonde", description: "Arrière-plan noir pur centré sur le masque lumineux." },
    en: { title: "Abyssal Night Wallpaper", description: "Pure obsidian backdrop centered on a glowing mask." },
  },
  "wp-matrix-green": {
    fr: { title: "Fond Matrix Spartiate", description: "Arrière-plan néon vert du guerrier Matrix." },
    en: { title: "Matrix Spartan Wallpaper", description: "Neon emerald backdrop of the Matrix warrior." },
  },
  "aip-beast-eyes": {
    fr: { title: "Profil Bête Ardente", description: "Avatar bête aux yeux rouges sans limites pour l'IA." },
    en: { title: "Fiery Beast AI Profile", description: "Uncensored red-eyed beast avatar for AI replies." },
  },
  "aip-purple-wolf": {
    fr: { title: "Profil Loup Violet", description: "Donne à l'IA l'apparence du Loup Royal dans toutes ses réponses." },
    en: { title: "Purple Wolf AI Profile", description: "Gives your AI the Royal Wolf persona avatar in all replies." },
  },
  "api-notrack-vip": {
    fr: { title: "Clé VIP NoTrack Uncensored", description: "Priorité maximale NoTrack sans limites avec +500 gemmes." },
    en: { title: "NoTrack Uncensored VIP Key", description: "Top priority NoTrack server access plus +500 bonus gems." },
  },
};

const GEM_PACKAGE_I18N: Record<string, Record<"fr" | "en", { title: string; badge?: string }>> = {
  "pack-100": {
    fr: { title: "Pack Démarrage", badge: "Rapide" },
    en: { title: "Starter Pack", badge: "Fast" },
  },
  "pack-500": {
    fr: { title: "Pack Pro", badge: "Populaire" },
    en: { title: "Pro Pack", badge: "Most Popular" },
  },
  "pack-1500": {
    fr: { title: "Pack Bête", badge: "-25%" },
    en: { title: "Beast Pack", badge: "25% Off" },
  },
  "pack-5000": {
    fr: { title: "Pack Royal VIP", badge: "VIP" },
    en: { title: "VIP Royal Pack", badge: "VIP" },
  },
};

export function localizeStoreItem(item: StoreItem, lang: Language): StoreItem {
  if (lang === "ar") return item;
  const entry = STORE_ITEM_I18N[item.id]?.[lang];
  if (!entry) return item;
  return {
    ...item,
    title: entry.title,
    description: entry.description,
  };
}

export function localizeGemPackage(pkg: GemPackage, lang: Language): GemPackage {
  if (lang === "ar") return pkg;
  const entry = GEM_PACKAGE_I18N[pkg.id]?.[lang];
  if (!entry) return pkg;
  return {
    ...pkg,
    title: entry.title,
    badge: entry.badge || pkg.badge,
  };
}

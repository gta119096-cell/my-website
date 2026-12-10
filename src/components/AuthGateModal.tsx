import React, { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Flame, Gem, Globe, KeyRound, Lock, Mail, User, X } from "lucide-react";
import { ADMIN_EMAIL, Language, PublicPlatformSettings, UserProfileState } from "../types";
import { Translations } from "../i18n";

interface AuthGateModalProps {
  settings: PublicPlatformSettings;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  t: Translations;
  canClose?: boolean;
  onClose?: () => void;
  onAuthenticated: (payload: {
    token: string;
    userProfile: UserProfileState;
    bonusGranted?: boolean;
  }) => void;
}

type AuthMode = "register" | "login" | "reset";

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: number;
}

export function AuthGateModal({
  settings,
  language,
  onChangeLanguage,
  t,
  canClose = false,
  onClose,
  onAuthenticated,
}: AuthGateModalProps) {
  const [mode, setMode] = useState<AuthMode>("register");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Endless Black & Purple Fire Canvas Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const spawnParticle = (startY?: number): EmberParticle => ({
      x: Math.random() * width,
      y: startY !== undefined ? startY : height + Math.random() * 40,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -(1.1 + Math.random() * 2.4),
      radius: 2 + Math.random() * 6,
      alpha: 0.35 + Math.random() * 0.6,
      hue: 268 + Math.random() * 28,
    });

    const particles: EmberParticle[] = Array.from({ length: 65 }, () =>
      spawnParticle(Math.random() * height)
    );

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(p.y * 0.02 + i) * 0.35;
        p.y += p.vy;
        p.alpha -= 0.0022;

        if (p.y < -30 || p.alpha <= 0.02) {
          particles[i] = spawnParticle();
          continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.2);
        grad.addColorStop(0, `hsla(${p.hue}, 95%, 72%, ${p.alpha})`);
        grad.addColorStop(0.5, `hsla(${p.hue - 10}, 90%, 48%, ${p.alpha * 0.55})`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const centerAvatarUrl =
    settings.authCenterAvatarUrl ||
    "/assets/aistudio/ef3f5f6a8f0d96c873d448afdbdc88cf_2995006a.jpg";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setBusy(true);

    try {
      const endpoint =
        mode === "register"
          ? "/api/auth/register"
          : mode === "login"
          ? "/api/auth/login"
          : "/api/auth/reset-password";

      const payload =
        mode === "register"
          ? { displayName, email, password }
          : mode === "login"
          ? { email, password }
          : { email, displayName, newPassword };

      const res = await fetch(endpoint, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "DarkGPT",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || t.actionFailed);
        return;
      }

      if (mode === "reset") {
        setSuccessMsg(t.authResetSuccess);
      }

      onAuthenticated({
        token: data.token,
        userProfile: data.userProfile,
        bonusGranted: data.bonusGranted,
      });
    } catch {
      setErrorMsg(t.networkError);
    } finally {
      setBusy(false);
    }
  };

  const isResetAdmin =
    mode === "reset" && email.trim().toLowerCase() === ADMIN_EMAIL;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-[#030106]"
      dir={t.dir}
    >
      {/* Admin-configurable Auth Background Image */}
      {settings.authBackgroundUrl ? (
        <img
          src={settings.authBackgroundUrl}
          alt="Auth background"
          referrerPolicy="no-referrer"
          className="fixed inset-0 w-full h-full object-cover opacity-40 pointer-events-none select-none"
        />
      ) : null}

      {/* Endless Animated Black & Purple Fire Backdrop Layers */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 95%, rgba(147,51,234,0.42) 0%, rgba(59,7,100,0.28) 38%, rgba(4,2,8,0.94) 82%)",
          }}
        />
        <div
          className="animate-purple-fire-rise absolute -bottom-24 left-[-10%] right-[-10%] h-[58vh] blur-3xl rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 50% 80%, rgba(168,85,247,0.55), rgba(107,33,168,0.34) 48%, transparent 78%)",
          }}
        />
        <div
          className="animate-purple-flame-sweep absolute -bottom-16 left-[5%] right-[5%] h-[42vh] blur-2xl"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 100%, transparent 0deg, rgba(192,132,252,0.38) 45deg, rgba(126,34,206,0.52) 110deg, transparent 190deg)",
          }}
        />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      {/* Center Card */}
      <div className="relative z-10 w-full max-w-[420px] rounded-3xl bg-[#07030D]/90 border border-purple-500/40 shadow-[0_0_55px_rgba(147,51,234,0.42)] backdrop-blur-xl p-6 sm:p-7 my-auto">
        {canClose && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="absolute top-4 end-4 w-10 h-10 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-[#D4D4D8] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Language Quick Switcher */}
        <div className="flex items-center justify-center gap-1 mb-3">
          <Globe className="w-3.5 h-3.5 text-purple-300 me-1" />
          {(
            [
              { code: "fr", label: "FR" },
              { code: "ar", label: "العربية" },
              { code: "en", label: "EN" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => onChangeLanguage(opt.code)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                language === opt.code
                  ? "bg-purple-600 text-white"
                  : "bg-white/[0.06] text-purple-200/75 hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Centerpiece Profile Avatar inside Endless Purple Fire Halo */}
        <div className="flex flex-col items-center text-center mb-5">
          <div className="relative w-24 h-24 mb-3.5 flex items-center justify-center">
            <div
              className="animate-purple-fire-rise absolute -inset-2.5 rounded-full blur-md"
              style={{
                background:
                  "conic-gradient(from 0deg, #9333EA, #C084FC, #3B0764, #A855F7, #9333EA)",
              }}
            />
            <div className="relative w-24 h-24 rounded-full p-1 bg-gradient-to-b from-purple-400 via-purple-700 to-black shadow-[0_0_28px_rgba(168,85,247,0.75)]">
              <img
                src={centerAvatarUrl}
                alt={settings.storeName || "Dark gpt"}
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover bg-black"
              />
            </div>
          </div>

          <h1 className="text-[22px] font-extrabold text-white tracking-tight">
            {mode === "register"
              ? t.authRegTitle
              : mode === "login"
              ? t.authLoginTitle
              : t.authResetTitle}
          </h1>
          <p className="text-[12.5px] text-purple-200/80 mt-1 flex items-center justify-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-purple-400 shrink-0" />
            <span>
              {mode === "register"
                ? `${settings.defaultStartingGems} ${t.authRegSubtitle}`
                : mode === "login"
                ? `${t.authLoginSubtitle} ${settings.storeName || "Dark gpt"}`
                : t.authResetSubtitle}
            </span>
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#11071E] border border-purple-500/25 mb-5">
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setErrorMsg(null);
            }}
            className={`min-h-[42px] rounded-xl text-[12px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
              mode === "register"
                ? "bg-gradient-to-r from-[#9333EA] to-[#6B21A8] text-white shadow-md"
                : "text-purple-200/75 hover:text-white"
            }`}
          >
            {t.authTabRegister}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setErrorMsg(null);
            }}
            className={`min-h-[42px] rounded-xl text-[12px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
              mode === "login"
                ? "bg-gradient-to-r from-[#9333EA] to-[#6B21A8] text-white shadow-md"
                : "text-purple-200/75 hover:text-white"
            }`}
          >
            {t.authTabLogin}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("reset");
              setErrorMsg(null);
            }}
            className={`min-h-[42px] rounded-xl text-[12px] font-bold transition-colors whitespace-nowrap cursor-pointer px-1 truncate ${
              mode === "reset"
                ? "bg-gradient-to-r from-[#9333EA] to-[#6B21A8] text-white shadow-md"
                : "text-purple-200/75 hover:text-white"
            }`}
          >
            {t.authTabReset}
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-2xl bg-red-950/60 border border-red-500/45 px-3.5 py-2.5 text-[12.5px] text-red-200 text-center">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="mb-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/45 px-3.5 py-2.5 text-[12.5px] text-emerald-200 text-center">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {(mode === "register" || isResetAdmin) && (
            <div>
              <label className="block text-[12.5px] font-medium text-purple-200 mb-1.5">
                {isResetAdmin ? t.authVerifyAdminNameLabel : t.authNameLabel}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-purple-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={t.authNamePlaceholder}
                  className="w-full h-11 rounded-2xl bg-[#0B0414] border border-purple-500/35 ps-10 pe-4 text-[14px] text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[12.5px] font-medium text-purple-200 mb-1.5">
              {t.authEmailLabel}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-purple-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gmail.com"
                className="w-full h-11 rounded-2xl bg-[#0B0414] border border-purple-500/35 ps-10 pe-4 text-[14px] text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
              />
            </div>
          </div>

          {mode !== "reset" ? (
            <div>
              <label className="block text-[12.5px] font-medium text-purple-200 mb-1.5">
                {t.authPasswordLabel}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-purple-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPass ? "text" : "password"}
                  dir="ltr"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 rounded-2xl bg-[#0B0414] border border-purple-500/35 ps-10 pe-11 text-[14px] text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  aria-label={t.showHidePasswordLabel}
                  className="absolute end-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-purple-300 hover:text-white cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-[12.5px] font-medium text-purple-200 mb-1.5">
                {t.authNewPasswordLabel}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-purple-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPass ? "text" : "password"}
                  dir="ltr"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={t.authNewPasswordPlaceholder}
                  className="w-full h-11 rounded-2xl bg-[#0B0414] border border-purple-500/35 ps-10 pe-11 text-[14px] text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  aria-label={t.showHidePasswordLabel}
                  className="absolute end-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-purple-300 hover:text-white cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {mode === "register" && (
            <div className="rounded-2xl bg-[#130724] border border-amber-400/30 px-3.5 py-2.5 flex items-center justify-between text-[12.5px]">
              <span className="text-purple-100">{t.authWelcomeGiftLabel}</span>
              <span className="font-bold text-amber-300 inline-flex items-center gap-1 tabular-nums">
                +{settings.defaultStartingGems} <Gem className="w-3.5 h-3.5 text-amber-400" />
              </span>
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#9333EA] via-[#A855F7] to-[#7E22CE] hover:brightness-110 text-white font-extrabold text-[15px] shadow-[0_0_28px_rgba(168,85,247,0.55)] transition-all cursor-pointer disabled:opacity-60"
          >
            {busy
              ? t.authSubmitBusy
              : mode === "register"
              ? t.authSubmitRegister
              : mode === "login"
              ? t.authSubmitLogin
              : t.authSubmitReset}
          </button>

          {mode === "login" && (
            <button
              type="button"
              onClick={() => {
                setMode("reset");
                setErrorMsg(null);
              }}
              className="w-full py-2 text-[12.5px] text-purple-300 hover:text-white text-center cursor-pointer"
            >
              {t.authForgotLoginLink}
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

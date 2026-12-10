import React, { useEffect, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileText,
  Globe,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AiModelId, ChatMessage, StoreItem } from "../types";
import { Translations } from "../i18n";
import { AiModelAvatar, DeepThinkAtomIcon } from "./Icons";
import { MarkdownRenderer } from "./MarkdownRenderer";
import {
  AvatarVisual,
  MessageFrameBox,
  ProfileFrameRing,
} from "./StoreArtwork";

interface MessageListProps {
  messages: ChatMessage[];
  activeAiId: AiModelId;
  activeAiImage?: string;
  isStreaming: boolean;
  deepThinkActive: boolean;
  onRegenerate: (assistantMessageId: string) => void;
  userAvatarItem?: StoreItem;
  userFrameItem?: StoreItem;
  aiProfileItem?: StoreItem;
  messageFrameItem?: StoreItem;
  compactMessages?: boolean;
  t: Translations;
}

function stripMarkdownForSpeech(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[#*_~>\[\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function detectSpeechLang(text: string): string {
  if (/[\u0600-\u06FF]/.test(text)) return "ar-SA";
  if (/[àâäéèêëîïôöùûüç]/i.test(text)) return "fr-FR";
  return "en-US";
}

function ThoughtSection({
  thought,
  isThinkingLive,
  t,
}: {
  thought: string;
  isThinkingLive: boolean;
  t: Translations;
}) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="mb-3">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-xl bg-[#1E1E22] hover:bg-[#25252A] border border-white/[0.08] px-3 py-1.5 text-[12.5px] font-medium text-[#D4D4D8] transition-colors cursor-pointer"
      >
        <DeepThinkAtomIcon
          className={`w-3.5 h-3.5 text-[#6E8BFF] ${isThinkingLive ? "animate-spin" : ""}`}
        />
        <span>{isThinkingLive ? t.thinkingInProgress : t.thinkingTitle}</span>
        {expanded ? (
          <ChevronUp className="w-3.5 h-3.5 text-[#8E8E93]" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-[#8E8E93]" />
        )}
      </button>

      {expanded && thought && (
        <div className="mt-2 rounded-2xl bg-[#1A1A1E] border border-white/[0.06] px-4 py-3 text-[13.5px] leading-relaxed text-[#A1A1AA] whitespace-pre-wrap">
          {thought}
        </div>
      )}
    </div>
  );
}

export function MessageList({
  messages,
  activeAiId,
  activeAiImage,
  isStreaming,
  deepThinkActive,
  onRegenerate,
  userAvatarItem,
  userFrameItem,
  aiProfileItem,
  messageFrameItem,
  compactMessages,
  t,
}: MessageListProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard ignored
    }
  };

  const handleToggleSpeak = (id: string, text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;

    if (speakingId === id) {
      synth.cancel();
      setSpeakingId(null);
      return;
    }

    synth.cancel();
    const cleaned = stripMarkdownForSpeech(text);
    if (!cleaned) return;

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = detectSpeechLang(cleaned);
    utterance.rate = 1.05;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(id);
    synth.speak(utterance);
  };

  const hasCustomMessageFrame = Boolean(messageFrameItem);
  const hasCustomUserFrame = Boolean(userFrameItem);

  return (
    <div
      className={`w-full max-w-[760px] mx-auto pb-6 relative z-10 ${
        compactMessages ? "space-y-4" : "space-y-7"
      }`}
    >
      {messages.map((msg, idx) => {
        const isLast = idx === messages.length - 1;
        const isLiveAssistant = msg.role === "model" && isStreaming && isLast;
        const msgAiId = msg.aiId || activeAiId;

        if (msg.role === "user") {
          return (
            <div key={msg.id} className="flex items-start justify-end gap-2.5">
              <div className="max-w-[88%] sm:max-w-[76%] space-y-2">
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="flex flex-wrap justify-end gap-2">
                    {msg.attachments.map((att) =>
                      att.previewUrl ? (
                        <img
                          key={att.id}
                          src={att.previewUrl}
                          alt={att.name}
                          className="max-w-[200px] max-h-[200px] rounded-2xl object-cover border border-white/[0.08]"
                        />
                      ) : (
                        <div
                          key={att.id}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#222226] border border-white/[0.08] px-3 py-2 text-xs text-[#E4E4E7]"
                        >
                          <FileText className="w-4 h-4 text-[#8E8E93]" />
                          <span className="truncate max-w-[180px]">{att.name}</span>
                        </div>
                      )
                    )}
                  </div>
                )}

                {msg.text.trim().length > 0 &&
                  (hasCustomMessageFrame ? (
                    <MessageFrameBox
                      frameKey={messageFrameItem?.artworkKey}
                      customImageUrl={messageFrameItem?.customImageUrl}
                    >
                      <div className="text-[15.5px] leading-[1.6] text-white whitespace-pre-wrap break-words">
                        {msg.text}
                      </div>
                    </MessageFrameBox>
                  ) : (
                    <div className="rounded-[22px] bg-[#27272B] text-[#F4F4F5] px-4.5 py-3 text-[15.5px] leading-[1.6] whitespace-pre-wrap break-words">
                      {msg.text}
                    </div>
                  ))}
              </div>

              {hasCustomUserFrame && (
                <div className="shrink-0 mt-0.5">
                  <ProfileFrameRing
                    frameKey={userFrameItem?.artworkKey}
                    customImageUrl={userFrameItem?.customImageUrl}
                    sizeClass="w-10 h-10"
                  >
                    <AvatarVisual
                      artworkKey={userAvatarItem?.artworkKey || "neon-oni"}
                      customImageUrl={userAvatarItem?.customImageUrl}
                      className="w-full h-full"
                    />
                  </ProfileFrameRing>
                </div>
              )}
            </div>
          );
        }

        const showThinkingBlock =
          Boolean(msg.thought) || (isLiveAssistant && deepThinkActive && !msg.text);
        const isWaitingFirstChunk =
          isLiveAssistant && !msg.text && !msg.thought;

        const replyContent = (
          <>
            {showThinkingBlock && (
              <ThoughtSection
                thought={msg.thought || ""}
                isThinkingLive={isLiveAssistant && !msg.text}
                t={t}
              />
            )}

            {isWaitingFirstChunk && !deepThinkActive && (
              <div className="flex items-center gap-1.5 py-2.5">
                <span className="w-2 h-2 rounded-full bg-[#4D6BFE] animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 rounded-full bg-[#4D6BFE] animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 rounded-full bg-[#4D6BFE] animate-bounce" />
              </div>
            )}

            {msg.isError ? (
              <div className="rounded-2xl bg-red-500/10 border border-red-500/25 px-4 py-3 text-[14.5px] text-red-200 leading-relaxed">
                {msg.text}
              </div>
            ) : (
              msg.text && <MarkdownRenderer content={msg.text} t={t} />
            )}
          </>
        );

        return (
          <div key={msg.id} className="flex items-start gap-3.5">
            <div className="relative shrink-0 mt-0.5">
              {aiProfileItem && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex items-center gap-0.5 pointer-events-none z-20">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              )}
              <div className="w-8 h-8 rounded-full bg-[#1C1C20] border border-white/[0.08] flex items-center justify-center overflow-hidden">
                {aiProfileItem ? (
                  <AvatarVisual
                    artworkKey={aiProfileItem.artworkKey}
                    customImageUrl={aiProfileItem.customImageUrl}
                    className="w-full h-full"
                  />
                ) : (
                  <AiModelAvatar
                    aiId={msgAiId}
                    imageSrc={activeAiImage}
                    className="w-6 h-6"
                    preferPhoto={msgAiId === "chatgpt-beast"}
                  />
                )}
              </div>
            </div>

            <div className="min-w-0 flex-1 pt-0.5">
              {hasCustomMessageFrame && !msg.isError ? (
                <MessageFrameBox
                  frameKey={messageFrameItem?.artworkKey}
                  customImageUrl={messageFrameItem?.customImageUrl}
                >
                  {replyContent}
                </MessageFrameBox>
              ) : (
                replyContent
              )}

              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-4 pt-3 border-t border-white/[0.06]">
                  <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#8E8E93] mb-2">
                    <Globe className="w-3.5 h-3.5 text-[#6E8BFF]" />
                    <span>{t.sourcesTitle}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.map((src, sIdx) => {
                      let hostname = src.uri;
                      try {
                        hostname = new URL(src.uri).hostname.replace(/^www\./, "");
                      } catch {
                        // ignore invalid URL
                      }
                      return (
                        <a
                          key={`${src.uri}-${sIdx}`}
                          href={src.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E1E22] hover:bg-[#27272D] border border-white/[0.07] px-2.5 py-1.5 text-[12px] text-[#D4D4D8] hover:text-white transition-colors max-w-[260px]"
                        >
                          <span className="truncate">{src.title || hostname}</span>
                          <ExternalLink className="w-3 h-3 shrink-0 text-[#8E8E93]" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {!isLiveAssistant && msg.text && !msg.isError && (
                <div className="flex items-center gap-1 mt-2.5">
                  <button
                    type="button"
                    onClick={() => handleToggleSpeak(msg.id, msg.text)}
                    title={speakingId === msg.id ? t.stopSpeaking : t.speak}
                    aria-label={speakingId === msg.id ? t.stopSpeaking : t.speak}
                    className={`h-8 px-2.5 rounded-lg text-[12px] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      speakingId === msg.id
                        ? "text-[#C084FC] bg-purple-500/20"
                        : "text-[#8E8E93] hover:text-white hover:bg-white/[0.05]"
                    }`}
                  >
                    {speakingId === msg.id ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" />
                        <span>{t.stopSpeaking}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{t.speak}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(msg.id, msg.text)}
                    title={t.copyMessage}
                    aria-label={t.copyMessage}
                    className="h-8 px-2.5 rounded-lg text-[12px] text-[#8E8E93] hover:text-white hover:bg-white/[0.05] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedId === msg.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C084FC]" />
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.copyCode}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onRegenerate(msg.id)}
                    title={t.regenerate}
                    aria-label={t.regenerate}
                    className="h-8 px-2.5 rounded-lg text-[12px] text-[#8E8E93] hover:text-white hover:bg-white/[0.05] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.regenerate}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

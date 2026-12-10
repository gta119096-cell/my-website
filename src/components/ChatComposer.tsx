import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ChevronDown,
  FileText,
  Globe,
  Mic,
  MicOff,
  Paperclip,
  Plus,
  Search,
  SlidersHorizontal,
  Square,
  X,
} from "lucide-react";
import { Attachment } from "../types";
import { AiUiTheme } from "../aiModels";
import { Translations } from "../i18n";
import { AiModelAvatar, AudioWaveIcon, DeepThinkAtomIcon } from "./Icons";

interface ChatComposerProps {
  input: string;
  setInput: (value: string) => void;
  placeholder: string;
  uiLayout: AiUiTheme;
  accentColor: string;
  activeAiId?: string;
  activeAiName?: string;
  activeAiSubtitle?: string;
  activeAiImage?: string;
  onOpenAiPicker?: () => void;
  onOpenSettings?: () => void;
  attachments: Attachment[];
  onAddAttachments: (files: FileList | null) => void;
  onRemoveAttachment: (id: string) => void;
  deepThink: boolean;
  onToggleDeepThink: () => void;
  webSearch: boolean;
  onToggleWebSearch: () => void;
  isStreaming: boolean;
  onSubmit: () => void;
  onStop: () => void;
  t: Translations;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function ChatComposer({
  input,
  setInput,
  placeholder,
  uiLayout,
  accentColor,
  activeAiId = "darkgpt",
  activeAiName = "DarkGPT",
  activeAiSubtitle,
  activeAiImage,
  onOpenAiPicker,
  onOpenSettings,
  attachments,
  onAddAttachments,
  onRemoveAttachment,
  deepThink,
  onToggleDeepThink,
  webSearch,
  onToggleWebSearch,
  isStreaming,
  onSubmit,
  onStop,
  t,
}: ChatComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const [isListening, setIsListening] = useState(false);

  const isPillBar = uiLayout === "chatgpt" || uiLayout === "chatgpt-beast" || uiLayout === "gemini";

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const maxH = isPillBar ? 130 : 180;
    const minH = isPillBar ? 26 : 44;
    const nextHeight = Math.min(el.scrollHeight, maxH);
    el.style.height = `${Math.max(nextHeight, minH)}px`;
  }, [input, isPillBar]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const canSend = input.trim().length > 0 || attachments.length > 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isStreaming && canSend) {
        onSubmit();
      }
    }
  };

  const handleToggleMic = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      textareaRef.current?.focus();
      return;
    }

    const rec = new SpeechRec();
    rec.lang = t.dir === "rtl" ? "ar-SA" : "fr-FR";
    rec.interimResults = false;
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setInput(input ? `${input} ${transcript}` : transcript);
      }
    };
    rec.onend = () => setIsListening(false);
    rec.onerror = () => setIsListening(false);
    recognitionRef.current = rec;
    setIsListening(true);
    rec.start();
  };

  const attachmentsStrip = attachments.length > 0 && (
    <div className="flex flex-wrap gap-2 mb-2.5">
      {attachments.map((att) => (
        <div
          key={att.id}
          className="relative group flex items-center gap-2 rounded-xl bg-[#1D1D20] border border-white/[0.08] p-1.5 pe-2.5 max-w-[220px]"
        >
          {att.previewUrl ? (
            <img
              src={att.previewUrl}
              alt={att.name}
              className="w-9 h-9 rounded-lg object-cover shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-lg bg-[#2A2A2E] flex items-center justify-center shrink-0 text-[#A1A1AA]">
              <FileText className="w-4 h-4" />
            </div>
          )}
          <span className="text-xs text-[#E4E4E7] truncate">{att.name}</span>
          <button
            type="button"
            onClick={() => onRemoveAttachment(att.id)}
            aria-label="Remove attachment"
            className="w-5 h-5 rounded-full bg-[#2E2E34] hover:bg-[#3F3F46] text-[#D4D4D8] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      ))}
    </div>
  );

  // 1. Gemini pill bar (matching Screenshot_20261210-203351_5f4e32af.jpg)
  if (uiLayout === "gemini") {
    return (
      <div className="w-full rounded-[30px] bg-[#1E2028]/95 border border-white/[0.08] px-3 py-2 shadow-[0_10px_35px_rgba(0,0,0,0.45)] backdrop-blur-md">
        {attachmentsStrip && <div className="px-2 pt-1">{attachmentsStrip}</div>}
        <div className="flex items-end gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,.pdf,.txt,.md,.json,.csv,.js,.ts,.tsx,.jsx,.py,.html,.css"
            className="hidden"
            onChange={(e) => {
              onAddAttachments(e.target.files);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title={t.attachTooltip}
            aria-label={t.attachTooltip}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#E4E4E7] hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-5 h-5" strokeWidth={1.9} />
          </button>

          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={1}
            aria-label={placeholder}
            className="flex-1 bg-transparent text-[16px] text-[#F4F4F5] placeholder-[#9CA3AF] resize-none outline-none leading-[1.45] py-2 min-h-[26px] max-h-[130px]"
          />

          {isStreaming ? (
            <button
              type="button"
              onClick={onStop}
              title={t.stopTooltip}
              aria-label={t.stopTooltip}
              className="w-10 h-10 rounded-full bg-[#4285F4] text-white flex items-center justify-center cursor-pointer shrink-0"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : canSend ? (
            <button
              type="button"
              onClick={onSubmit}
              title={t.sendTooltip}
              aria-label={t.sendTooltip}
              className="w-10 h-10 rounded-full bg-[#4285F4] hover:bg-[#3B78E7] text-white flex items-center justify-center cursor-pointer shrink-0 transition-colors"
            >
              <ArrowUp className="w-[19px] h-[19px]" strokeWidth={2.2} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleToggleMic}
              title={t.micTooltip}
              aria-label={t.micTooltip}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                isListening
                  ? "bg-red-500/20 text-red-400"
                  : "text-[#E4E4E7] hover:bg-white/[0.08]"
              }`}
            >
              {isListening ? <MicOff className="w-[19px] h-[19px]" /> : <Mic className="w-[19px] h-[19px]" />}
            </button>
          )}
        </div>
      </div>
    );
  }

  // 2. ChatGPT & ChatGPT Beast pill bar (matching Screenshot_20261210-202516_590183fb.jpg)
  if (uiLayout === "chatgpt" || uiLayout === "chatgpt-beast") {
    const btnColor = uiLayout === "chatgpt-beast" ? "#DC2626" : "#3B82F6";
    return (
      <div
        className={`w-full rounded-[28px] px-2.5 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-colors border ${
          uiLayout === "chatgpt-beast"
            ? "bg-[#1A1214] border-red-500/25 focus-within:border-red-500/45"
            : "bg-[#262629] border-white/[0.06] focus-within:border-white/[0.12]"
        }`}
      >
        {attachmentsStrip && <div className="px-2 pt-1">{attachmentsStrip}</div>}

        <div className="flex items-end gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,.pdf,.txt,.md,.json,.csv,.js,.ts,.tsx,.jsx,.py,.html,.css"
            className="hidden"
            onChange={(e) => {
              onAddAttachments(e.target.files);
              e.target.value = "";
            }}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title={t.attachTooltip}
            aria-label={t.attachTooltip}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#D4D4D8] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-5 h-5" strokeWidth={2} />
          </button>

          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={1}
            aria-label={placeholder}
            className="flex-1 bg-transparent text-[16px] text-[#F4F4F5] placeholder-[#8E8E93] resize-none outline-none leading-[1.45] py-2 min-h-[26px] max-h-[130px]"
          />

          <button
            type="button"
            onClick={handleToggleMic}
            title={t.micTooltip}
            aria-label={t.micTooltip}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              isListening
                ? "bg-red-500/20 text-red-400"
                : "text-[#D4D4D8] hover:text-white hover:bg-white/[0.08]"
            }`}
          >
            {isListening ? <MicOff className="w-[19px] h-[19px]" /> : <Mic className="w-[19px] h-[19px]" />}
          </button>

          {isStreaming ? (
            <button
              type="button"
              onClick={onStop}
              title={t.stopTooltip}
              aria-label={t.stopTooltip}
              style={{ backgroundColor: btnColor }}
              className="w-10 h-10 rounded-full text-white flex items-center justify-center transition-opacity hover:opacity-90 cursor-pointer shrink-0"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : canSend ? (
            <button
              type="button"
              onClick={onSubmit}
              title={t.sendTooltip}
              aria-label={t.sendTooltip}
              style={{ backgroundColor: btnColor }}
              className="w-10 h-10 rounded-full text-white flex items-center justify-center transition-opacity hover:opacity-90 cursor-pointer shrink-0"
            >
              <ArrowUp className="w-[19px] h-[19px]" strokeWidth={2.3} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleToggleMic}
              title={t.micTooltip}
              aria-label={t.micTooltip}
              style={{ backgroundColor: btnColor }}
              className="w-10 h-10 rounded-full text-white flex items-center justify-center transition-opacity hover:opacity-90 cursor-pointer shrink-0"
            >
              <AudioWaveIcon className="w-[19px] h-[19px]" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // 3. DarkGPT Royal Purple Card (matching Screenshot_20261210-204504_82be4017.jpg)
  if (uiLayout === "darkgpt") {
    return (
      <div className="w-full rounded-[28px] bg-[#120B22]/95 border border-purple-500/35 px-4 pt-3.5 pb-3 shadow-[0_10px_35px_rgba(88,28,135,0.28)] backdrop-blur-md">
        {attachmentsStrip}

        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          aria-label={placeholder}
          className="w-full bg-transparent text-[16px] text-[#F4F4F5] placeholder-[#9CA3AF] resize-none outline-none leading-[1.5] min-h-[44px] max-h-[180px]"
        />

        <div className="flex items-center justify-between gap-2 mt-2.5 pt-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <button
              type="button"
              onClick={onOpenAiPicker}
              className="h-9 px-3 rounded-full bg-[#1C1233] hover:bg-[#271947] border border-purple-400/35 text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer max-w-[175px]"
            >
              <AiModelAvatar aiId={activeAiId} imageSrc={activeAiImage} className="w-4 h-4 shrink-0" preferPhoto />
              <span className="truncate">{activeAiSubtitle || activeAiName}</span>
              <ChevronDown className="w-3.5 h-3.5 text-purple-300 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={t.settingsTitle}
              className="w-9 h-9 rounded-full bg-[#19102C] hover:bg-[#241740] border border-purple-500/30 flex items-center justify-center text-[#D4D4D8] hover:text-white cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleWebSearch}
              title={t.webSearchTooltip}
              aria-label={t.webSearchTooltip}
              className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer shrink-0 transition-colors ${
                webSearch
                  ? "bg-purple-600/35 border-purple-400 text-purple-200"
                  : "bg-[#19102C] border-purple-500/30 text-[#A1A1AA] hover:text-white"
              }`}
            >
              <Globe className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.txt,.md,.json,.csv,.js,.ts,.tsx,.jsx,.py,.html,.css"
              className="hidden"
              onChange={(e) => {
                onAddAttachments(e.target.files);
                e.target.value = "";
              }}
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title={t.attachTooltip}
              aria-label={t.attachTooltip}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#D4D4D8] hover:text-white hover:bg-white/[0.08] cursor-pointer"
            >
              <Paperclip className="w-4 h-4 -rotate-45" />
            </button>

            <button
              type="button"
              onClick={handleToggleMic}
              title={t.micTooltip}
              aria-label={t.micTooltip}
              className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
                isListening
                  ? "bg-red-500/20 text-red-400"
                  : "text-[#D4D4D8] hover:text-white hover:bg-white/[0.08]"
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {isStreaming ? (
              <button
                type="button"
                onClick={onStop}
                title={t.stopTooltip}
                aria-label={t.stopTooltip}
                className="w-10 h-10 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center cursor-pointer shadow-[0_0_16px_rgba(225,29,72,0.45)]"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onSubmit}
                disabled={!canSend}
                title={t.sendTooltip}
                aria-label={t.sendTooltip}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  canSend
                    ? "bg-gradient-to-r from-[#A855F7] to-[#7E22CE] text-white cursor-pointer shadow-[0_0_16px_rgba(168,85,247,0.45)]"
                    : "bg-[#2C1C4A] text-purple-300/40 cursor-default"
                }`}
              >
                <ArrowUp className="w-[18px] h-[18px]" strokeWidth={2.3} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 4. Perplexity / Claude / Grok / Mistral / Copilot / DeepSeek distinct card themes
  const cardSurface =
    uiLayout === "claude"
      ? "rounded-[20px] bg-[#272421] border border-[#3E3934] focus-within:border-[#D97757]/60"
      : uiLayout === "grok"
      ? "rounded-[20px] bg-[#111113] border border-white/[0.14] focus-within:border-white/40"
      : uiLayout === "perplexity"
      ? "rounded-[22px] bg-[#1C2126] border border-[#2C343C] focus-within:border-[#22B8CF]/60"
      : uiLayout === "mistral"
      ? "rounded-[20px] bg-[#1F1C19] border border-[#383028] focus-within:border-[#F97316]/60"
      : uiLayout === "copilot"
      ? "rounded-[24px] bg-[#1E293B]/90 border border-[#334155] focus-within:border-[#38BDF8]/60"
      : "rounded-[26px] bg-[#262629] border border-white/[0.06] focus-within:border-white/[0.12]";

  const isLightOnDark = uiLayout === "grok";

  return (
    <div className={`w-full px-4 pt-3.5 pb-3 shadow-[0_8px_30px_rgba(0,0,0,0.28)] transition-colors ${cardSurface}`}>
      {attachmentsStrip}

      <textarea
        ref={textareaRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        aria-label={placeholder}
        className="w-full bg-transparent text-[16px] text-[#F4F4F5] placeholder-[#8E8E93] resize-none outline-none leading-[1.5] min-h-[44px] max-h-[180px]"
      />

      <div className="flex items-center justify-between mt-2.5 pt-0.5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleDeepThink}
            title={t.deepThinkTooltip}
            aria-label={t.deepThinkTooltip}
            aria-pressed={deepThink}
            style={
              deepThink
                ? {
                    borderColor: accentColor,
                    backgroundColor: `${accentColor}28`,
                    color: accentColor,
                  }
                : undefined
            }
            className={`w-[40px] h-[40px] rounded-full flex items-center justify-center border transition-all duration-150 cursor-pointer ${
              deepThink
                ? ""
                : "border-[#3E3E44] bg-transparent text-[#D4D4D8] hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <DeepThinkAtomIcon className="w-[19px] h-[19px]" />
          </button>

          <button
            type="button"
            onClick={onToggleWebSearch}
            title={t.webSearchTooltip}
            aria-label={t.webSearchTooltip}
            aria-pressed={webSearch}
            style={
              webSearch
                ? {
                    borderColor: accentColor,
                    backgroundColor: `${accentColor}28`,
                    color: accentColor,
                  }
                : undefined
            }
            className={`w-[40px] h-[40px] rounded-full flex items-center justify-center border transition-all duration-150 cursor-pointer ${
              webSearch
                ? ""
                : "border-[#3E3E44] bg-transparent text-[#D4D4D8] hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            {uiLayout === "perplexity" ? (
              <Search className="w-[18px] h-[18px]" strokeWidth={1.9} />
            ) : (
              <Globe className="w-[19px] h-[19px]" strokeWidth={1.8} />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,.pdf,.txt,.md,.json,.csv,.js,.ts,.tsx,.jsx,.py,.html,.css"
            className="hidden"
            onChange={(e) => {
              onAddAttachments(e.target.files);
              e.target.value = "";
            }}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title={t.attachTooltip}
            aria-label={t.attachTooltip}
            className="w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#D4D4D8] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <Paperclip className="w-[19px] h-[19px] -rotate-45" strokeWidth={1.9} />
          </button>

          {isStreaming ? (
            <button
              type="button"
              onClick={onStop}
              title={t.stopTooltip}
              aria-label={t.stopTooltip}
              style={{ backgroundColor: accentColor }}
              className={`w-[40px] h-[40px] rounded-full flex items-center justify-center transition-opacity hover:opacity-90 cursor-pointer ${
                isLightOnDark ? "text-black" : "text-white"
              }`}
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSubmit}
              disabled={!canSend}
              title={t.sendTooltip}
              aria-label={t.sendTooltip}
              style={canSend ? { backgroundColor: accentColor } : undefined}
              className={`w-[40px] h-[40px] rounded-full flex items-center justify-center transition-all duration-150 ${
                canSend
                  ? `${isLightOnDark ? "text-black" : "text-white"} cursor-pointer hover:opacity-90`
                  : "bg-[#3C4B73]/70 text-[#18181B] cursor-default"
              }`}
            >
              <ArrowUp className="w-[19px] h-[19px]" strokeWidth={2.3} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

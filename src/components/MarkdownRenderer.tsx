import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy } from "lucide-react";
import { Translations } from "../i18n";

interface MarkdownRendererProps {
  content: string;
  t: Translations;
}

function CodeBlock({
  className,
  children,
  t,
}: {
  className?: string;
  children?: React.ReactNode;
  t: Translations;
}) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || "");
  const language = match ? match[1] : "";
  const codeText = String(children ?? "").replace(/\n$/, "");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-white/[0.08] bg-[#1B1B1E]" dir="ltr">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#222226] border-b border-white/[0.06] text-xs text-[#A1A1AA]">
        <span className="font-mono lowercase select-none">{language || "code"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs text-[#D4D4D8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#6E8BFF]" />
              <span>{t.copied}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{t.copyCode}</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-[13.5px] leading-relaxed text-[#E4E4E7]">
        <code className={className}>{codeText}</code>
      </pre>
    </div>
  );
}

export function MarkdownRenderer({ content, t }: MarkdownRendererProps) {
  return (
    <div className="ai-markdown text-[15.5px] text-[#ECECF1] break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre({ children }) {
            return <>{children}</>;
          },
          code({ className, children, ...props }) {
            const raw = String(children ?? "");
            const isBlock = Boolean(className) || raw.includes("\n");
            if (isBlock) {
              return (
                <CodeBlock className={className} t={t}>
                  {children}
                </CodeBlock>
              );
            }
            return (
              <code
                className="px-1.5 py-0.5 mx-0.5 rounded-md bg-white/[0.08] text-[#E4E4E7] text-[0.88em] font-mono"
                dir="ltr"
                {...props}
              >
                {children}
              </code>
            );
          },
          a({ href, children }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6E8BFF] hover:text-[#93A8FF] underline underline-offset-3"
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

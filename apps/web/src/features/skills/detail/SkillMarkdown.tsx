import { createContext, useContext, useState } from "react";
import Markdown, { type Components } from "react-markdown";
import { type MessageKey, t } from "../../../i18n/index.js";
import { safeUrlTransform } from "./skill-md.js";

// True inside links, so images there never render a nested button.
const InsideLinkContext = createContext(false);

const markdownComponents: Components = {
  h1: ({ children }) => <h3>{children}</h3>,
  h2: ({ children }) => <h4>{children}</h4>,
  h3: ({ children }) => <h5>{children}</h5>,
  h4: ({ children }) => <h6>{children}</h6>,
  h5: ({ children }) => <h6>{children}</h6>,
  h6: ({ children }) => <h6>{children}</h6>,
  a: ({ href, title, children }) => {
    const safeHref = href ? safeUrlTransform(href) : "";
    if (!safeHref) {
      return (
        <span className="skill-detail-neutralized-link">
          <InsideLinkContext.Provider value={true}>
            {children}
          </InsideLinkContext.Provider>
        </span>
      );
    }
    const isExternal =
      safeHref.startsWith("http://") || safeHref.startsWith("https://");
    return (
      <a
        className="text-link"
        href={safeHref}
        title={title}
        target={isExternal ? "_blank" : undefined}
        rel="noopener noreferrer"
      >
        <InsideLinkContext.Provider value={true}>
          {children}
        </InsideLinkContext.Provider>
      </a>
    );
  },
  img: ({ src, alt, title }) => (
    <SkillMarkdownImage
      src={typeof src === "string" ? src : undefined}
      alt={alt}
      title={title}
    />
  ),
};

function formatImageMessage(
  key: MessageKey,
  values: { alt?: string; host?: string },
): string {
  return t(key).replace(
    /\{(alt|host)\}/g,
    (_, field: "alt" | "host") => values[field] ?? "",
  );
}

function remoteImageHost(src: string): string | null {
  if (!/^https?:\/\//i.test(src)) {
    return null;
  }
  try {
    return new URL(src).host || null;
  } catch {
    return null;
  }
}

interface SkillMarkdownImageProps {
  src: string | undefined;
  alt: string | undefined;
  title: string | undefined;
}

/**
 * Images in SKILL.md are never fetched automatically: a remote image could act
 * as a tracking pixel, and relative paths cannot be resolved because skill
 * files are not served to the browser. Remote images load only after the user
 * asks for them, without sending a referrer. Inside a link (for example a
 * badge) the placeholder is text only, so no button is nested in the link.
 */
function SkillMarkdownImage({ src, alt, title }: SkillMarkdownImageProps) {
  const [loaded, setLoaded] = useState(false);
  const insideLink = useContext(InsideLinkContext);
  const safeSrc = src ? safeUrlTransform(src) : "";
  const host = safeSrc ? remoteImageHost(safeSrc) : null;
  const label = alt?.trim() ?? "";

  if (!host) {
    return (
      <span className="skill-detail-image-placeholder">
        {label
          ? formatImageMessage("skillDetailImageUnavailableNamed", {
              alt: label,
            })
          : t("skillDetailImageUnavailable")}
      </span>
    );
  }

  if (loaded) {
    return (
      <img
        src={safeSrc}
        alt={label}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    );
  }

  const description = label
    ? formatImageMessage("skillDetailImageRemoteNamed", { alt: label, host })
    : formatImageMessage("skillDetailImageRemote", { host });

  if (insideLink) {
    return (
      <span className="skill-detail-image-placeholder">{description}</span>
    );
  }

  return (
    <span className="skill-detail-image-placeholder">
      <span>{description}</span>
      <button
        type="button"
        className="button"
        data-variant="secondary"
        aria-label={formatImageMessage("skillDetailImageLoadLabel", { host })}
        onClick={() => setLoaded(true)}
      >
        {t("skillDetailImageLoad")}
      </button>
    </span>
  );
}

export interface SkillMarkdownProps {
  body: string;
}

export function SkillMarkdown({ body }: SkillMarkdownProps) {
  if (body.trim().length === 0) {
    return (
      <p className="skill-detail-muted">{t("skillDetailMarkdownEmpty")}</p>
    );
  }

  return (
    <div className="skill-detail-markdown">
      <Markdown
        skipHtml
        urlTransform={safeUrlTransform}
        components={markdownComponents}
      >
        {body}
      </Markdown>
    </div>
  );
}

import type { ZudokuConfig } from "zudoku";
import { ExternalLink, Mail } from "zudoku/icons";

// Lucide has no WhatsApp glyph, so the brand mark is inlined here.
const WhatsApp = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24Zm-2.6 4.1c-.18 0-.47.07-.72.33-.25.26-.95.93-.95 2.26 0 1.33.97 2.62 1.1 2.8.14.18 1.9 2.9 4.6 3.96.64.25 1.14.4 1.53.5.64.21 1.23.18 1.69.11.52-.08 1.59-.65 1.81-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31-.26-.14-1.56-.77-1.8-.86-.25-.09-.43-.13-.6.13-.19.26-.7.86-.85 1.04-.16.18-.32.2-.58.07-.27-.13-1.12-.41-2.13-1.31-.79-.7-1.32-1.57-1.47-1.83-.16-.27-.02-.41.11-.54.12-.12.27-.32.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.6-1.44-.82-1.97-.21-.52-.43-.45-.59-.46h-.5Z" />
  </svg>
);
// Written by scripts/gen-help-nav.mjs before every dev and build (gitignored).
import helpNav from "./help-nav.generated.json";

/**
 * trakyo.io/docs: the Help Center (pages/help/) and the API docs (the rest of
 * pages/, plus the reference generated from the live API spec).
 *
 * The Help Center switches itself on. While pages/help/ holds no published
 * article (a `draft: true` article is left out of production builds), helpNav
 * is empty and the site is exactly the API docs, with the API overview at
 * /docs. Once one article is published, /docs becomes the landing page
 * (hub/home.mdx), the API overview moves to /docs/api-overview, the tab row
 * shows Help Center · API Docs · API Reference with "Contact support" and
 * "Open Trakyo" on its right, and every page gets an "Edit this page" link.
 * No other URL changes either way.
 *
 * Hover colour: accentForeground is the docs blue in both themes, so hovered
 * links and menu items turn blue (Zudoku styles them text-accent-foreground).
 *
 * @see https://zudoku.dev/docs/configuration/overview (config reference)
 * @see https://zudoku.dev/docs/configuration/navigation (tabs, custom paths)
 * @see https://zudoku.dev/docs/configuration/api-reference (apis: file mode)
 * @see https://zudoku.dev/docs/configuration/llms (llmsTxt / publishMarkdown)
 * @see https://zudoku.dev/docs/customization/colors-theme (theming)
 */
const helpCenterLive = helpNav.length > 0;

type Navigation = NonNullable<ZudokuConfig["navigation"]>;

// The API docs' navigation, unchanged from before the Help Center existed.
const apiNavigation = (overviewPath: string, withReference: boolean): Navigation => [
  {
    type: "category",
    label: "Getting started",
    icon: "rocket",
    items: [
      { type: "doc", file: "index", path: overviewPath, label: "Overview" },
      "quickstart",
      "sdk",
      "authentication",
      "scopes",
      "agency",
    ],
  },
  {
    type: "category",
    label: "Install",
    icon: "download",
    items: ["install", "install/agents"],
  },
  {
    type: "category",
    label: "Concepts",
    icon: "book-open",
    items: ["attribution", "pagination", "rate-limits", "idempotency", "money", "ids", "freshness"],
  },
  {
    type: "category",
    label: "Guides",
    icon: "book-marked",
    items: ["conversions", "identify", "funnel", "country-rules", "link-options", "smart-routing", "link-stats", "youtube-tools", "hot-lead-events", "funnel-watch", "money-progress", "linkedin-ads", "morning-report", "traky-fixes", "form-capture", "custom-events", "sandbox"],
  },
  // Once the Help Center is live the reference is its own tab (see navigation).
  ...(withReference ? [{ type: "link", to: "/api", label: "API Reference", icon: "code" } as const] : []),
  {
    type: "category",
    label: "Errors",
    icon: "triangle-alert",
    collapsed: true,
    items: [
      "errors",
      "errors/bad_request",
      "errors/unauthorized",
      "errors/forbidden",
      "errors/insufficient_scope",
      "errors/not_found",
      "errors/unknown_lead",
      "errors/unknown_content_item",
      "errors/conflict",
      "errors/qr_code_exists",
      "errors/unprocessable_entity",
      "errors/confirmation_required",
      "errors/invalid_cursor",
      "errors/invalid_date_range",
      "errors/invalid_attribution_mode",
      "errors/unsupported_currency",
      "errors/occurred_at_out_of_window",
      "errors/unknown_conversion",
      "errors/reversal_exceeds_original",
      "errors/currency_mismatch",
      "errors/blocked_identifier",
      "errors/identity_conflict",
      "errors/sandbox_closed",
      "errors/sandbox_limit_reached",
      "errors/claim_required",
      "errors/workspace_expired",
      "errors/developer_plan_link_limit",
      "errors/not_a_developer_workspace",
      "errors/already_claimed",
      "errors/invalid_slack_webhook",
      "errors/invalid_metrics",
      "errors/slack_not_connected",
      "errors/report_not_available",
      "errors/invalid_email",
      "errors/youtube_read_only",
      "errors/payload_too_large",
      "errors/rate_limit_exceeded",
      "errors/service_unavailable",
      "errors/internal_server_error",
    ],
  },
];

const config: ZudokuConfig = {
  basePath: "/docs",
  canonicalUrlOrigin: "https://trakyo.io",

  site: {
    showPoweredBy: false,
    // The SVGs are the full wordmark (mark + "trakyo"), so no title next to it.
    logo: {
      src: { light: "/logo.svg", dark: "/logo-white.svg" },
      alt: "Trakyo",
      width: "100px",
    },
    footer: {
      position: "center",
      // The logo href is ignored (rendered as a bare <img>), so the clickable
      // "Powered by Trakyo" is a column link instead. Unlike site.logo, the
      // footer logo src is NOT basePath-prefixed by Zudoku — full /docs/… paths.
      logo: {
        src: { light: "/docs/logo.svg", dark: "/docs/logo-white.svg" },
        alt: "Trakyo",
        width: "90px",
      },
      columns: [
        {
          position: "center",
          title: "",
          links: [{ label: "Powered by Trakyo", href: "https://trakyo.io" }],
        },
      ],
    },
  },

  metadata: helpCenterLive
    ? {
        title: "%s | Trakyo Docs",
        defaultTitle: "Trakyo Docs",
        description:
          "Trakyo help center and API docs: set up tracking, connect your tools, read your numbers, and build on the Trakyo API.",
        favicon: "/favicon.svg",
      }
    : {
        title: "Trakyo API",
        defaultTitle: "Trakyo API",
        description:
          "Trakyo API documentation — programmatic access to links, metrics, funnel, content, sources, leads, and transactions.",
        favicon: "/favicon.svg",
      },

  theme: {
    // Pictures in an article sit centred in the column, whatever their width.
    // Markdown has no way to say that, and a raw <img> tag breaks under /docs,
    // so it is one rule here rather than markup in every article.
    customCss: `
      .prose img { display: block; margin-inline: auto; }

      /* Embedded videos (the only iframes in the docs) are centred and kept
         inside the column: a 560px embed would otherwise overflow on a phone. */
      .prose iframe { display: block; margin-inline: auto; max-width: 100%; aspect-ratio: 16 / 9; height: auto; }

      /* A titled callout's body sits 1px proud of its box, which is enough for
         the browser to draw a scrollbar inside it. Let the callout grow instead. */
      [role="note"] .overflow-x-auto { overflow-y: hidden; }

      /* From 1024 to 1279px wide Zudoku adds its "On this page" button, which
         shows the heading being read, to the tab row right after the support
         links. The row spaces its items apart, so the links slid sideways
         whenever that heading changed length. Keep the links at the right end
         and the button just left of them, short enough to fit at 1024px. */
      .support-links { order: 1; }
      .support-links + [aria-label="Toggle table of contents"] { margin-inline: auto 1.5rem; max-width: 9rem; }
    `,

    // The dashboard's shadcn palette with the docs-blue accent. Two deliberate
    // deviations: primary/ring are the docs blue (the app is neutral), and
    // dark `card` is lifted to 5.5% (vs the app's 3.9%) so cards read as
    // elevated on the near-black background.
    light: {
      background: "hsl(0 0% 100%)",
      foreground: "hsl(0 0% 3.9%)",
      card: "hsl(0 0% 100%)",
      cardForeground: "hsl(0 0% 3.9%)",
      primary: "hsl(228 89% 63%)",
      primaryForeground: "hsl(0 0% 100%)",
      secondary: "hsl(0 0% 96.1%)",
      secondaryForeground: "hsl(0 0% 9%)",
      muted: "hsl(0 0% 96.1%)",
      mutedForeground: "hsl(0 0% 45.1%)",
      accent: "hsl(0 0% 96.1%)",
      accentForeground: "hsl(228 89% 63%)",
      border: "hsl(0 0% 89.8%)",
      ring: "hsl(228 89% 63%)",
    },
    dark: {
      background: "hsl(0 0% 3.9%)",
      foreground: "hsl(0 0% 98%)",
      card: "hsl(0 0% 5.5%)",
      cardForeground: "hsl(0 0% 98%)",
      primary: "hsl(228 89% 66%)",
      primaryForeground: "hsl(0 0% 100%)",
      secondary: "hsl(0 0% 14.9%)",
      secondaryForeground: "hsl(0 0% 98%)",
      muted: "hsl(0 0% 14.9%)",
      mutedForeground: "hsl(0 0% 63.9%)",
      accent: "hsl(0 0% 14.9%)",
      accentForeground: "hsl(228 89% 66%)",
      border: "hsl(0 0% 14.9%)",
      ring: "hsl(228 89% 66%)",
    },
  },

  navigation: helpCenterLive
    ? [
        { type: "doc", file: "home", path: "/", label: "Home", display: "hide" },
        { type: "category", label: "Help Center", icon: "life-buoy", items: helpNav as Navigation },
        { type: "category", label: "API Docs", icon: "book-open", items: apiNavigation("/api-overview", false) },
        { type: "link", to: "/api", label: "API Reference", icon: "code" },
      ]
    : apiNavigation("/", true),

  // Right-hand side of the tab row: where to go when the docs don't answer it.
  slots: helpCenterLive
    ? {
        "top-navigation-side": (
          <div className="support-links flex items-center gap-6 text-sm">
            <a href="mailto:support@trakyo.io" className="flex items-center gap-1.5 text-muted-foreground hover:text-accent-foreground">
              <Mail size={14} /> Email support
            </a>
            <a
              href="https://wa.me/16477627328"
              target="_blank"
              rel="noopener noreferrer"
              title="+1 647 762 7328"
              className="flex items-center gap-1.5 text-muted-foreground hover:text-accent-foreground"
            >
              <WhatsApp /> Message support
            </a>
            <a href="https://app.trakyo.io" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-muted-foreground hover:text-accent-foreground">
              Open Trakyo <ExternalLink size={14} />
            </a>
          </div>
        ),
      }
    : undefined,

  apis: {
    type: "file",
    input: "./apis/openapi.json",
    path: "/api",
    options: {
      examplesLanguage: "shell",
      expandAllTags: false,
    },
  },

  docs: {
    // The landing page lives outside pages/ so it is only built once the Help
    // Center is live (its route is "/home", shown at "/" by the nav item above).
    files: helpCenterLive ? ["/pages/**/*.{md,mdx}", "/hub/*.mdx"] : ["/pages/**/*.{md,mdx}"],
    // "Edit this page" opens the file on GitHub, where a writer switches to their
    // own branch before editing (main's editor could only start a new branch).
    ...(helpCenterLive
      ? { defaultOptions: { suggestEdit: { url: "https://github.com/Trakyo/docs/blob/main/{filePath}", text: "Edit this page" } } }
      : {}),
    llms: {
      llmsTxt: true,
      llmsTxtFull: true,
    },
  },

  search: {
    type: "pagefind",
  },
};

export default config;

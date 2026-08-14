import { defineConfig, presetMini } from 'unocss'

export default defineConfig({
  presets: [presetMini({ dark: 'class' })],

  theme: {
    colors: {
      background: 'var(--bg)',
      foreground: 'var(--fg)',
      card: 'var(--card)',
      'card-foreground': 'var(--card-fg)',
      border: 'var(--border)',
      muted: 'var(--muted)',
      'muted-foreground': 'var(--muted-fg)',
      accent: 'var(--accent)',
      'accent-foreground': 'var(--accent-fg)',
      success: 'var(--success)',
    },
  },

  shortcuts: {
    'body-base': 'bg-background text-foreground font-mono antialiased',
    'nav-bar': 'fixed top-0 left-0 right-0 z-100 bg-background border-b border-border',
    'nav-inner': 'max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4',
    'nav-link': 'text-sm text-muted-foreground hover:text-foreground transition-colors no-underline font-mono',
    'section-container': 'max-w-3xl mx-auto px-6 py-16',
    'section-heading': 'flex items-center gap-3 mb-8 font-mono text-accent',
    'section-heading-line': 'flex-1 h-px bg-border',
    'badge': 'inline-flex items-center px-2.5 py-1 rounded text-sm font-mono bg-card border border-border text-muted-foreground',
    'skill-card': 'p-4 rounded-lg border border-border bg-card',
    'card-base': 'rounded-lg border border-border bg-card p-6',
    'link': 'text-accent hover:underline underline-offset-4 decoration-accent/40',
  },

  preflights: [
    {
      getCSS: () => `
        :root {
          --bg: #f7f8f6;
          --fg: #1b1f24;
          --card: #ffffff;
          --card-fg: #1b1f24;
          --border: #d6dcda;
          --muted: #b6bfba;
          --muted-fg: #57635e;
          --accent: #d97706;
          --accent-fg: #ffffff;
          --success: #059669;
          color-scheme: light;
        }

        .dark {
          --bg: #0a0f14;
          --fg: #d7e3e0;
          --card: #0f151c;
          --card-fg: #d7e3e0;
          --border: #22303a;
          --muted: #3d4c57;
          --muted-fg: #8b9aa3;
          --accent: #d2991d;
          --accent-fg: #0d1117;
          --success: #3fb950;
          color-scheme: dark;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        html {
          scroll-behavior: smooth;
          -webkit-text-size-adjust: 100%;
        }

        body {
          font-size: 1.0625rem;
          -webkit-tap-highlight-color: transparent;
        }

        body, body * {
          transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
        }

        a, button {
          touch-action: manipulation;
        }

        section[id] {
          scroll-margin-top: 4.5rem;
        }

        :focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }

        .theme-btn:hover {
          background-color: color-mix(in srgb, var(--border) 50%, transparent);
        }
        .skill-item:hover {
          background-color: color-mix(in srgb, var(--border) 30%, transparent);
        }

        ::selection {
          background-color: var(--accent);
          color: var(--accent-fg);
        }

        /* ── Terminal chrome ─────────────────────────── */
        .skip-link {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
        .skip-link:focus {
          position: fixed;
          width: auto;
          height: auto;
          margin: 0;
          top: 0.75rem;
          left: 0.75rem;
          z-index: 300;
          padding: 0.5rem 0.75rem;
          clip: auto;
          overflow: visible;
          background: var(--card);
          color: var(--foreground);
          border: 1px solid var(--border);
          border-radius: 0.375rem;
          font-family: inherit;
          font-size: 0.875rem;
        }

        .window-dots {
          display: flex;
          align-items: center;
          gap: 0.375rem;
        }
        .window-dot {
          width: 0.75rem;
          height: 0.75rem;
          border-radius: 9999px;
          display: inline-block;
        }

        .cursor {
          display: inline-block;
          width: 0.55em;
          height: 1.05em;
          margin-left: 0.1em;
          vertical-align: -0.15em;
          background: var(--accent);
          animation: cursor-blink 1.1s steps(2, start) infinite;
        }

        @keyframes cursor-blink {
          to { visibility: hidden; }
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
        }

        html:not(.dark) .show-dark { display: none; }
        html.dark .show-light { display: none; }
        svg { color: inherit; }
      `,
    },
  ],
})

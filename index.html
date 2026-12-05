<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DodgyCheck</title>
  <style>
    /* ==========================================================================
       DodgyCheck — Simple, Clear Dark-Slate Theme
       ========================================================================== */
    :root {
      --bg: #12151a;
      --surface: #1a1f27;
      --surface-2: #222833;
      --border: #2e3644;
      --text: #e6ebf2;
      --text-muted: #9aa5b4;
      --accent: #3b82f6;
      --accent-hover: #2563eb;

      /* Category highlight colors */
      --cat-truth-bg: rgba(239, 68, 68, 0.24);
      --cat-truth-border: #f87171;
      --cat-truth-text: #fecaca;

      --cat-dist-bg: rgba(249, 115, 22, 0.24);
      --cat-dist-border: #fb923c;
      --cat-dist-text: #fed7aa;

      --cat-hedge-bg: rgba(234, 179, 8, 0.22);
      --cat-hedge-border: #facc15;
      --cat-hedge-text: #fef08a;

      --cat-deflect-bg: rgba(168, 85, 247, 0.24);
      --cat-deflect-border: #c084fc;
      --cat-deflect-text: #e9d5ff;

      --cat-struct-bg: rgba(59, 130, 246, 0.22);
      --cat-struct-border: #60a5fa;
      --cat-struct-text: #bfdbfe;

      /* Verdict colors */
      --sig-low: #22c55e;
      --sig-mild: #eab308;
      --sig-dodgy: #f97316;
      --sig-high: #ef4444;
    }

    * {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      background-color: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 16px;
      line-height: 1.5;
      -webkit-text-size-adjust: 100%;
    }

    body {
      padding: 16px 14px 120px;
    }

    .container {
      width: 100%;
      max-width: 760px;
      margin: 0 auto;
    }

    /* Header */
    header {
      margin-bottom: 16px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 12px;
    }

    h1 {
      margin: 0 0 4px 0;
      font-size: 1.55rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #f8fafc;
    }

    .subtitle {
      margin: 0;
      font-size: 0.96rem;
      color: var(--text-muted);
    }

    /* Step Sections */
    .step-block {
      margin-bottom: 14px;
    }

    .step-label {
      display: block;
      font-size: 0.94rem;
      font-weight: 700;
      color: #f1f5f9;
      margin-bottom: 6px;
    }

    .step-help {
      margin: 0 0 8px 0;
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    /* Screenshot Uploader */
    .upload-box {
      background-color: var(--surface);
      border: 1.5px dashed var(--border);
      border-radius: 10px;
      padding: 12px;
      transition: border-color 0.15s ease, background-color 0.15s ease;
    }

    .upload-box.drag-over {
      border-color: var(--accent);
      background-color: #1e2636;
    }

    .upload-top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .upload-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background-color: var(--surface-2);
      border: 1px solid #3b4658;
      color: #f8fafc;
      font-weight: 600;
      font-size: 0.94rem;
      padding: 11px 16px;
      min-height: 46px;
      border-radius: 8px;
      cursor: pointer;
      touch-action: manipulation;
    }

    .upload-btn:hover {
      background-color: #2c3545;
    }

    .upload-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .upload-count {
      font-size: 0.88rem;
      color: var(--text-muted);
      font-weight: 600;
    }

    .upload-note {
      margin: 8px 0 0;
      font-size: 0.84rem;
      color: #fbbf24;
      display: none;
    }

    .upload-note.visible {
      display: block;
    }

    /* Screenshot Thumbnail Strip */
    .thumbs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
      gap: 10px;
      margin-top: 12px;
    }

    .thumbs-grid:empty {
      display: none;
    }

    .thumb-card {
      background-color: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .thumb-img-wrap {
      position: relative;
      width: 100%;
      aspect-ratio: 3 / 4;
      background-color: #0b0d11;
      overflow: hidden;
    }

    .thumb-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .thumb-badge {
      position: absolute;
      top: 6px;
      left: 6px;
      background-color: rgba(18, 21, 26, 0.88);
      border: 1px solid var(--accent);
      color: #ffffff;
      font-size: 0.78rem;
      font-weight: 700;
      min-width: 24px;
      height: 24px;
      padding: 0 6px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .thumb-remove {
      position: absolute;
      top: 5px;
      right: 5px;
      width: 28px;
      height: 28px;
      min-height: 28px;
      padding: 0;
      border-radius: 999px;
      background-color: rgba(18, 21, 26, 0.9);
      border: 1px solid #ef4444;
      color: #fecaca;
      font-size: 0.95rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .thumb-controls {
      display: flex;
      border-top: 1px solid var(--border);
    }

    .thumb-move {
      flex: 1;
      min-height: 34px;
      padding: 4px;
      border: none;
      border-radius: 0;
      background-color: var(--surface-2);
      color: var(--text);
      font-size: 0.9rem;
      font-weight: 700;
      cursor: pointer;
    }

    .thumb-move:first-child {
      border-right: 1px solid var(--border);
    }

    .thumb-move:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    /* Textarea with Extra-Large Bottom-Right Drag Handle (3x+ size) */
    .textarea-wrap {
      position: relative;
      width: 100%;
    }

    textarea {
      width: 100%;
      background-color: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 14px 56px 14px;
      font-family: inherit;
      font-size: 1rem;
      line-height: 1.5;
      resize: none; /* Replaced by custom large thumb handle */
      display: block;
    }

    textarea:focus {
      outline: 2px solid var(--accent);
      outline-offset: -1px;
      border-color: var(--accent);
    }

    textarea::placeholder {
      color: #6b7687;
    }

    #mainInput {
      height: 165px;
      min-height: 120px;
      max-height: 820px;
    }

    /* 54x54px corner grab handle — over 3x bigger than default browser grip */
    .resize-handle {
      position: absolute;
      right: 2px;
      bottom: 2px;
      width: 54px;
      height: 54px;
      border-radius: 12px 0 8px 0;
      background-color: #2a3342;
      border-top: 2px solid #4b5a73;
      border-left: 2px solid #4b5a73;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: ns-resize;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      z-index: 5;
      transition: background-color 0.12s ease, border-color 0.12s ease;
    }

    .resize-handle:hover,
    .resize-handle.dragging {
      background-color: var(--accent);
      border-color: #93c5fd;
    }

    .resize-handle svg {
      width: 30px;
      height: 30px;
      pointer-events: none;
    }

    /* Mode Choice (shown when screenshots are uploaded) */
    .mode-bar {
      display: none;
      gap: 8px;
      margin-bottom: 12px;
      flex-wrap: wrap;
    }

    .mode-bar.visible {
      display: flex;
    }

    .mode-option {
      flex: 1 1 180px;
      display: flex;
      align-items: center;
      gap: 8px;
      background-color: var(--surface);
      border: 1.5px solid var(--border);
      border-radius: 8px;
      padding: 10px 12px;
      min-height: 46px;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--text-muted);
      user-select: none;
    }

    .mode-option input {
      margin: 0;
      width: 18px;
      height: 18px;
      accent-color: var(--accent);
      cursor: pointer;
      flex-shrink: 0;
    }

    .mode-option.selected {
      border-color: var(--accent);
      background-color: #1c2638;
      color: #ffffff;
    }

    /* Action Bar */
    .action-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 12px;
    }

    button {
      font-family: inherit;
      font-size: 0.98rem;
      font-weight: 600;
      border-radius: 8px;
      padding: 12px 18px;
      min-height: 48px;
      cursor: pointer;
      border: 1px solid var(--border);
      background-color: var(--surface-2);
      color: var(--text);
      touch-action: manipulation;
    }

    button:active {
      opacity: 0.85;
    }

    button.primary {
      background-color: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
      flex: 1 1 180px;
    }

    button.primary:hover {
      background-color: var(--accent-hover);
    }

    button.primary:disabled {
      opacity: 0.55;
      cursor: wait;
    }

    button.secondary {
      flex: 0 1 auto;
    }

    button.secondary:hover {
      background-color: #2b3341;
    }

    /* Progress Bar for Screenshot Reading */
    .progress-box {
      display: none;
      margin-top: 14px;
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px 14px;
    }

    .progress-box.visible {
      display: block;
    }

    .progress-text {
      margin: 0 0 8px 0;
      font-size: 0.92rem;
      font-weight: 600;
      color: #f1f5f9;
    }

    .progress-track {
      width: 100%;
      height: 10px;
      background-color: var(--bg);
      border-radius: 999px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      width: 0%;
      background-color: var(--accent);
      transition: width 0.15s ease;
    }

    .status-error {
      display: none;
      margin-top: 12px;
      background-color: rgba(239, 68, 68, 0.16);
      border: 1px solid #f87171;
      color: #fecaca;
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 0.9rem;
    }

    .status-error.visible {
      display: block;
    }

    /* Output Section */
    #resultsSection {
      margin-top: 22px;
      display: none;
    }

    #resultsSection.visible {
      display: block;
    }

    /* Verdict Summary Bar */
    .summary-bar {
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 16px;
      margin-bottom: 12px;
    }

    .summary-top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }

    .signal-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1.2rem;
      color: #ffffff;
    }

    .signal-dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      display: inline-block;
      flex-shrink: 0;
    }

    .summary-counts {
      font-size: 0.9rem;
      color: #cbd5e1;
      font-weight: 600;
    }

    .summary-verdict-line {
      margin: 0 0 6px 0;
      font-size: 0.96rem;
      color: #e6ebf2;
    }

    .summary-note {
      margin: 0;
      font-size: 0.84rem;
      color: var(--text-muted);
    }

    /* Legend & Filter Pills */
    .legend-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 14px;
    }

    .filter-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      min-height: 38px;
      border-radius: 6px;
      font-size: 0.84rem;
      font-weight: 600;
      border: 1px solid var(--border);
      background-color: var(--surface);
      color: var(--text);
      cursor: pointer;
      user-select: none;
    }

    .filter-pill input {
      margin: 0;
      accent-color: var(--accent);
      cursor: pointer;
    }

    .filter-pill.off {
      opacity: 0.45;
    }

    .swatch {
      width: 10px;
      height: 10px;
      border-radius: 3px;
      display: inline-block;
    }

    .swatch-truth { background-color: var(--cat-truth-border); }
    .swatch-dist { background-color: var(--cat-dist-border); }
    .swatch-hedge { background-color: var(--cat-hedge-border); }
    .swatch-deflect { background-color: var(--cat-deflect-border); }
    .swatch-struct { background-color: var(--cat-struct-border); }

    /* Rendered Messages */
    .messages-container {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .msg-card {
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px 14px;
    }

    .msg-card.focus-card {
      border-color: var(--accent);
      border-width: 1.5px;
    }

    .msg-header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 6px;
      margin-bottom: 6px;
      font-size: 0.84rem;
      color: var(--text-muted);
    }

    .msg-sender {
      font-weight: 700;
      color: #cbd5e1;
    }

    .msg-time {
      font-size: 0.78rem;
      color: #7c8798;
    }

    .msg-body {
      font-size: 1rem;
      line-height: 1.65;
      white-space: pre-wrap;
      word-wrap: break-word;
    }

    /* Inline Phrase Marks */
    mark.flag {
      color: inherit;
      border-radius: 4px;
      padding: 1px 4px;
      margin: 0 1px;
      cursor: pointer;
      border-bottom: 2px solid transparent;
      display: inline;
    }

    mark.flag.cat-truth {
      background-color: var(--cat-truth-bg);
      border-bottom-color: var(--cat-truth-border);
      color: var(--cat-truth-text);
    }

    mark.flag.cat-dist {
      background-color: var(--cat-dist-bg);
      border-bottom-color: var(--cat-dist-border);
      color: var(--cat-dist-text);
    }

    mark.flag.cat-hedge {
      background-color: var(--cat-hedge-bg);
      border-bottom-color: var(--cat-hedge-border);
      color: var(--cat-hedge-text);
    }

    mark.flag.cat-deflect {
      background-color: var(--cat-deflect-bg);
      border-bottom-color: var(--cat-deflect-border);
      color: var(--cat-deflect-text);
    }

    mark.flag.active-flag {
      outline: 2px solid #ffffff;
      outline-offset: 1px;
    }

    mark.flag.filtered-out {
      background-color: transparent !important;
      border-bottom-color: transparent !important;
      color: inherit !important;
      padding: 0;
      margin: 0;
      cursor: text;
      pointer-events: none;
    }

    /* Style Change Badges */
    .struct-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px dashed var(--border);
    }

    .struct-badges.filtered-out {
      display: none;
    }

    .struct-pill {
      display: inline-flex;
      align-items: center;
      background-color: var(--cat-struct-bg);
      border: 1px solid var(--cat-struct-border);
      color: var(--cat-struct-text);
      font-size: 0.8rem;
      font-weight: 600;
      padding: 5px 10px;
      min-height: 32px;
      border-radius: 999px;
      cursor: pointer;
    }

    .struct-pill.active-flag {
      outline: 2px solid #ffffff;
      outline-offset: 1px;
    }

    /* Breakdown List */
    .breakdown-section {
      margin-top: 18px;
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px;
    }

    .breakdown-title {
      margin: 0 0 10px 0;
      font-size: 1rem;
      font-weight: 700;
      color: #f1f5f9;
    }

    .breakdown-empty {
      margin: 0;
      font-size: 0.94rem;
      color: var(--text-muted);
    }

    .breakdown-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .breakdown-item {
      background-color: var(--bg);
      border: 1px solid var(--border);
      border-left: 4px solid var(--border);
      border-radius: 6px;
      padding: 10px 12px;
      font-size: 0.92rem;
      cursor: pointer;
    }

    .breakdown-item.cat-truth { border-left-color: var(--cat-truth-border); }
    .breakdown-item.cat-dist { border-left-color: var(--cat-dist-border); }
    .breakdown-item.cat-hedge { border-left-color: var(--cat-hedge-border); }
    .breakdown-item.cat-deflect { border-left-color: var(--cat-deflect-border); }
    .breakdown-item.cat-struct { border-left-color: var(--cat-struct-border); }

    .breakdown-item-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 4px;
    }

    .breakdown-phrase {
      font-weight: 700;
      color: #f8fafc;
    }

    .breakdown-cat {
      font-size: 0.78rem;
      color: var(--text-muted);
      font-weight: 600;
    }

    .breakdown-reason {
      margin: 0;
      color: #d6dde8;
      font-size: 0.9rem;
      line-height: 1.45;
    }

    /* Sticky Bottom Inspector Panel */
    #inspectorPanel {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #1f2631;
      border-top: 2px solid var(--accent);
      padding: 12px 16px;
      display: none;
      z-index: 100;
      box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.55);
    }

    #inspectorPanel.visible {
      display: block;
    }

    .inspector-inner {
      max-width: 760px;
      margin: 0 auto;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }

    .inspector-content {
      flex: 1;
    }

    .inspector-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }

    .inspector-phrase {
      font-weight: 700;
      font-size: 1rem;
      color: #ffffff;
    }

    .inspector-cat {
      font-size: 0.78rem;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 4px;
    }

    .inspector-cat.cat-truth { background: var(--cat-truth-bg); color: var(--cat-truth-text); }
    .inspector-cat.cat-dist { background: var(--cat-dist-bg); color: var(--cat-dist-text); }
    .inspector-cat.cat-hedge { background: var(--cat-hedge-bg); color: var(--cat-hedge-text); }
    .inspector-cat.cat-deflect { background: var(--cat-deflect-bg); color: var(--cat-deflect-text); }
    .inspector-cat.cat-struct { background: var(--cat-struct-bg); color: var(--cat-struct-text); }

    .inspector-reason {
      margin: 0;
      font-size: 0.92rem;
      color: #e2e8f0;
      line-height: 1.45;
    }

    .inspector-close {
      background-color: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 6px;
      padding: 8px 14px;
      min-height: 40px;
      font-size: 0.88rem;
      flex-shrink: 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>DodgyCheck</h1>
      <p class="subtitle">Check if someone is lying to you.</p>
    </header>

    <main>
      <!-- Step 1: Screenshots (Up to 5, in order) -->
      <div class="step-block">
        <label class="step-label">1. Add screenshots of the chat (up to 5)</label>
        <p class="step-help">Optional. Put them in order using the arrows.</p>

        <div class="upload-box" id="uploadBox">
          <div class="upload-top">
            <button type="button" class="upload-btn" id="addShotsBtn">+ Add Screenshots</button>
            <span class="upload-count" id="shotCount">0 / 5 added</span>
          </div>
          <input
            type="file"
            id="shotInput"
            accept="image/*"
            multiple
            hidden
          >
          <p class="upload-note" id="uploadNote"></p>
          <div class="thumbs-grid" id="thumbsGrid"></div>
        </div>
      </div>

      <!-- Step 2: Exact Dodgy Message Box with Big Thumb Handle -->
      <div class="step-block">
        <label class="step-label" for="mainInput">2. Exact message you think is a lie</label>
        <p class="step-help">Paste or type the dodgy message here. Pull the big corner tab down to make this box bigger. Leave empty to check all screenshots.</p>

        <div class="textarea-wrap">
          <textarea
            id="mainInput"
            aria-label="Exact message you think is a lie"
            placeholder="Paste or type the message you want to check..."
          ></textarea>

          <!-- Extra-large 54x54px drag handle for easy thumb pulling -->
          <div
            class="resize-handle"
            id="resizeHandle"
            role="separator"
            aria-orientation="horizontal"
            aria-label="Drag down to make text box bigger"
            title="Drag down to make box bigger"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="#e6ebf2" stroke-width="2.5" stroke-linecap="round">
              <line x1="6" y1="20" x2="20" y2="6"></line>
              <line x1="12" y1="20" x2="20" y2="12"></line>
              <line x1="18" y1="20" x2="20" y2="18"></line>
            </svg>
          </div>
        </div>
      </div>

      <!-- Choice when screenshots are added -->
      <div class="mode-bar" id="modeBar">
        <label class="mode-option selected" id="modeExactLabel">
          <input type="radio" name="scanMode" value="exact" checked>
          <span>Check the exact message above</span>
        </label>
        <label class="mode-option" id="modeAllLabel">
          <input type="radio" name="scanMode" value="all">
          <span>Check all screenshots</span>
        </label>
      </div>

      <!-- Buttons -->
      <div class="action-bar">
        <button type="button" class="primary" id="scanBtn">Check for Lies</button>
        <button type="button" class="secondary" id="clearBtn">Clear</button>
      </div>

      <!-- OCR Progress -->
      <div class="progress-box" id="progressBox">
        <p class="progress-text" id="progressText">Reading screenshots...</p>
        <div class="progress-track">
          <div class="progress-fill" id="progressFill"></div>
        </div>
      </div>

      <!-- Error / Warning Box -->
      <div class="status-error" id="statusError"></div>

      <!-- Results -->
      <section id="resultsSection" aria-live="polite">
        <div class="summary-bar">
          <div class="summary-top">
            <div class="signal-badge">
              <span class="signal-dot" id="signalDot"></span>
              <span id="signalLabel">Looks Honest</span>
            </div>
            <div class="summary-counts" id="summaryCounts">0 warning signs found</div>
          </div>
          <p class="summary-verdict-line" id="summaryVerdictLine"></p>
          <p class="summary-note">These are warning signs of a lie, not 100% proof. Tap any colored word to see why.</p>
        </div>

        <!-- Simple Legend & Filters -->
        <div class="legend-bar" id="legendBar">
          <label class="filter-pill">
            <input type="checkbox" data-cat="truth" checked>
            <span class="swatch swatch-truth"></span>
            Swearing It's True
          </label>
          <label class="filter-pill">
            <input type="checkbox" data-cat="dist" checked>
            <span class="swatch swatch-dist"></span>
            Cold / Stiff Words
          </label>
          <label class="filter-pill">
            <input type="checkbox" data-cat="hedge" checked>
            <span class="swatch swatch-hedge"></span>
            Unclear Words
          </label>
          <label class="filter-pill">
            <input type="checkbox" data-cat="deflect" checked>
            <span class="swatch swatch-deflect"></span>
            Excuses / Blame
          </label>
          <label class="filter-pill">
            <input type="checkbox" data-cat="struct" checked>
            <span class="swatch swatch-struct"></span>
            Weird Changes
          </label>
        </div>

        <!-- Highlighted Messages -->
        <div class="messages-container" id="messagesContainer"></div>

        <!-- Plain-English Breakdown -->
        <div class="breakdown-section">
          <h2 class="breakdown-title">Why It Looks Dodgy</h2>
          <div id="breakdownContainer"></div>
        </div>
      </section>
    </main>
  </div>

  <!-- Sticky Bottom Tap-to-Inspect Panel -->
  <div id="inspectorPanel" role="dialog" aria-label="Warning details">
    <div class="inspector-inner">
      <div class="inspector-content">
        <div class="inspector-meta">
          <span class="inspector-phrase" id="inspectorPhrase"></span>
          <span class="inspector-cat" id="inspectorCat"></span>
        </div>
        <p class="inspector-reason" id="inspectorReason"></p>
      </div>
      <button type="button" class="inspector-close" id="inspectorClose">Close</button>
    </div>
  </div>

  <script>
    (function () {
      "use strict";

      /* ======================================================================
         1. SIMPLE CATEGORIES & WORD LISTS
         ====================================================================== */
      const CATEGORIES = {
        truth: {
          label: "Swearing It's True",
          severity: 4,
          reason: "People who tell the truth do not usually need to say this. Liars say this to make you believe them."
        },
        deflect: {
          label: "Excuses / Blame",
          severity: 3,
          reason: "They are making an excuse, changing the topic, or trying to make you feel bad for asking."
        },
        dist: {
          label: "Cold / Stiff Words",
          severity: 2,
          reason: "This sounds cold, stiff, or rehearsed. People often talk like this when hiding what they did."
        },
        hedge: {
          label: "Unclear Words",
          severity: 1,
          reason: "This is not a clear answer. It lets them change their story later."
        },
        struct: {
          label: "Weird Changes",
          severity: 2,
          reason: "The way they wrote this message changed in a suspicious way."
        }
      };

      const PHRASE_GROUPS = [
        {
          cat: "truth",
          phrases: [
            "i'm being completely honest",
            "to tell you the truth",
            "why would i lie",
            "hand on heart",
            "swear to god",
            "to be honest",
            "believe me",
            "straight up",
            "on my life",
            "i promise",
            "trust me",
            "truth is",
            "for real",
            "honestly",
            "literally",
            "i swear",
            "no lie",
            "on god",
            "100%",
            "tbh"
          ]
        },
        {
          cat: "dist",
          phrases: [
            "ended up happening",
            "mistakes were made",
            "nothing happened",
            "happened to be",
            "the whole thing",
            "it was broken",
            "the situation",
            "got cancelled",
            "went missing",
            "got deleted",
            "that person",
            "i would not",
            "that is not",
            "that woman",
            "i have not",
            "that bloke",
            "i did not",
            "i was not",
            "that girl",
            "it is not",
            "that guy",
            "got lost",
            "i do not",
            "i cannot",
            "was left",
            "someone"
          ]
        },
        {
          cat: "hedge",
          phrases: [
            "if i remember correctly",
            "as far as i know",
            "to my knowledge",
            "something like",
            "more or less",
            "pretty much",
            "pretty sure",
            "might have",
            "could have",
            "not really",
            "technically",
            "supposedly",
            "apparently",
            "i suppose",
            "basically",
            "probably",
            "kind of",
            "sort of",
            "i think",
            "i guess",
            "roughly",
            "mostly",
            "around",
            "kinda",
            "sorta"
          ]
        },
        {
          cat: "deflect",
          phrases: [
            "believe what you want",
            "didn't see your message",
            "you're being paranoid",
            "didn't get your text",
            "you're overreacting",
            "it's not a big deal",
            "why does it matter",
            "why are you asking",
            "stop accusing me",
            "here we go again",
            "why do you care",
            "can't remember",
            "don't remember",
            "you're crazy",
            "don't recall",
            "battery died",
            "blanked out",
            "phone died",
            "you always",
            "no signal",
            "calm down",
            "chill out",
            "you never",
            "whatever",
            "anyway",
            "relax"
          ]
        }
      ];

      function escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }

      const COMPILED_RULES = [];
      PHRASE_GROUPS.forEach(function (group) {
        group.phrases.forEach(function (phrase) {
          const flexible = escapeRegExp(phrase).replace(/'/g, "['’]");
          const endsWithWord = /\w$/.test(phrase);
          const startsWithWord = /^\w/.test(phrase);
          const pattern =
            (startsWithWord ? "\\b" : "") +
            flexible +
            (endsWithWord ? "\\b" : "");
          COMPILED_RULES.push({
            cat: group.cat,
            severity: CATEGORIES[group.cat].severity,
            length: phrase.length,
            phrase: phrase,
            regex: new RegExp(pattern, "gi")
          });
        });
      });

      /* ======================================================================
         2. HELPERS & SAFE HTML
         ====================================================================== */
      function escapeHTML(str) {
        return str
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      /* ======================================================================
         3. EXTRA-LARGE THUMB RESIZE HANDLE FOR TEXTAREA
         ====================================================================== */
      const mainInput = document.getElementById("mainInput");
      const resizeHandle = document.getElementById("resizeHandle");

      let isDraggingResize = false;
      let dragStartY = 0;
      let dragStartHeight = 0;

      resizeHandle.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        isDraggingResize = true;
        dragStartY = e.clientY;
        dragStartHeight = mainInput.getBoundingClientRect().height;
        resizeHandle.classList.add("dragging");
        if (resizeHandle.setPointerCapture) {
          resizeHandle.setPointerCapture(e.pointerId);
        }
      });

      resizeHandle.addEventListener("pointermove", function (e) {
        if (!isDraggingResize) return;
        e.preventDefault();
        const deltaY = e.clientY - dragStartY;
        const nextHeight = Math.max(120, Math.min(820, dragStartHeight + deltaY));
        mainInput.style.height = nextHeight + "px";
      });

      function stopResize(e) {
        if (!isDraggingResize) return;
        isDraggingResize = false;
        resizeHandle.classList.remove("dragging");
        if (resizeHandle.releasePointerCapture && e && e.pointerId !== undefined) {
          try { resizeHandle.releasePointerCapture(e.pointerId); } catch (_) {}
        }
      }

      resizeHandle.addEventListener("pointerup", stopResize);
      resizeHandle.addEventListener("pointercancel", stopResize);

      /* ======================================================================
         4. SCREENSHOT MANAGER (UP TO 5, ORDERED) + LAZY OCR
         ====================================================================== */
      const MAX_SHOTS = 5;
      let screenshots = []; // { id, file, url, ocrText: null }
      let nextShotId = 1;
      let tesseractLoadPromise = null;

      const uploadBox = document.getElementById("uploadBox");
      const addShotsBtn = document.getElementById("addShotsBtn");
      const shotInput = document.getElementById("shotInput");
      const shotCount = document.getElementById("shotCount");
      const uploadNote = document.getElementById("uploadNote");
      const thumbsGrid = document.getElementById("thumbsGrid");

      const modeBar = document.getElementById("modeBar");
      const modeExactLabel = document.getElementById("modeExactLabel");
      const modeAllLabel = document.getElementById("modeAllLabel");
      const modeRadios = document.querySelectorAll('input[name="scanMode"]');

      const progressBox = document.getElementById("progressBox");
      const progressText = document.getElementById("progressText");
      const progressFill = document.getElementById("progressFill");
      const statusError = document.getElementById("statusError");

      function showUploadNote(msg) {
        if (!msg) {
          uploadNote.textContent = "";
          uploadNote.classList.remove("visible");
        } else {
          uploadNote.textContent = msg;
          uploadNote.classList.add("visible");
        }
      }

      function showError(msg) {
        if (!msg) {
          statusError.textContent = "";
          statusError.classList.remove("visible");
        } else {
          statusError.textContent = msg;
          statusError.classList.add("visible");
        }
      }

      function getSelectedMode() {
        const checked = document.querySelector('input[name="scanMode"]:checked');
        return checked ? checked.value : "exact";
      }

      function setSelectedMode(val) {
        modeRadios.forEach(function (r) {
          r.checked = r.value === val;
        });
        syncModeUI();
      }

      function syncModeUI() {
        const hasShots = screenshots.length > 0;
        modeBar.classList.toggle("visible", hasShots);
        const mode = getSelectedMode();
        modeExactLabel.classList.toggle("selected", mode === "exact");
        modeAllLabel.classList.toggle("selected", mode === "all");
      }

      modeRadios.forEach(function (r) {
        r.addEventListener("change", syncModeUI);
      });

      // Auto-select "exact" when user types a message while screenshots are loaded
      mainInput.addEventListener("input", function () {
        if (screenshots.length > 0 && mainInput.value.trim().length > 0) {
          setSelectedMode("exact");
        }
      });

      function renderScreenshots() {
        shotCount.textContent = screenshots.length + " / " + MAX_SHOTS + " added";
        addShotsBtn.disabled = screenshots.length >= MAX_SHOTS;
        thumbsGrid.innerHTML = "";

        screenshots.forEach(function (shot, idx) {
          const card = document.createElement("div");
          card.className = "thumb-card";

          const imgWrap = document.createElement("div");
          imgWrap.className = "thumb-img-wrap";

          const img = document.createElement("img");
          img.src = shot.url;
          img.alt = "Screenshot " + (idx + 1);

          const badge = document.createElement("span");
          badge.className = "thumb-badge";
          badge.textContent = String(idx + 1);

          const removeBtn = document.createElement("button");
          removeBtn.type = "button";
          removeBtn.className = "thumb-remove";
          removeBtn.setAttribute("aria-label", "Remove screenshot " + (idx + 1));
          removeBtn.textContent = "✕";
          removeBtn.addEventListener("click", function () {
            URL.revokeObjectURL(shot.url);
            screenshots.splice(idx, 1);
            showUploadNote("");
            renderScreenshots();
          });

          imgWrap.appendChild(img);
          imgWrap.appendChild(badge);
          imgWrap.appendChild(removeBtn);

          const controls = document.createElement("div");
          controls.className = "thumb-controls";

          const leftBtn = document.createElement("button");
          leftBtn.type = "button";
          leftBtn.className = "thumb-move";
          leftBtn.textContent = "←";
          leftBtn.disabled = idx === 0;
          leftBtn.setAttribute("aria-label", "Move left");
          leftBtn.addEventListener("click", function () {
            if (idx > 0) {
              const temp = screenshots[idx - 1];
              screenshots[idx - 1] = screenshots[idx];
              screenshots[idx] = temp;
              renderScreenshots();
            }
          });

          const rightBtn = document.createElement("button");
          rightBtn.type = "button";
          rightBtn.className = "thumb-move";
          rightBtn.textContent = "→";
          rightBtn.disabled = idx === screenshots.length - 1;
          rightBtn.setAttribute("aria-label", "Move right");
          rightBtn.addEventListener("click", function () {
            if (idx < screenshots.length - 1) {
              const temp = screenshots[idx + 1];
              screenshots[idx + 1] = screenshots[idx];
              screenshots[idx] = temp;
              renderScreenshots();
            }
          });

          controls.appendChild(leftBtn);
          controls.appendChild(rightBtn);

          card.appendChild(imgWrap);
          card.appendChild(controls);
          thumbsGrid.appendChild(card);
        });

        if (screenshots.length > 0 && !mainInput.value.trim()) {
          setSelectedMode("all");
        } else {
          syncModeUI();
        }
      }

      function addFiles(fileList) {
        showError("");
        showUploadNote("");

        const files = Array.from(fileList || []);
        let skippedNonImage = false;
        let hitLimit = false;

        for (let i = 0; i < files.length; i++) {
          const f = files[i];
          if (!f.type || !f.type.startsWith("image/")) {
            skippedNonImage = true;
            continue;
          }
          if (screenshots.length >= MAX_SHOTS) {
            hitLimit = true;
            break;
          }
          screenshots.push({
            id: nextShotId++,
            file: f,
            url: URL.createObjectURL(f),
            ocrText: null
          });
        }

        if (hitLimit) {
          showUploadNote("Maximum 5 screenshots allowed. Extra images were not added.");
        } else if (skippedNonImage) {
          showUploadNote("Please only add screenshot images (not videos).");
        }

        renderScreenshots();
      }

      addShotsBtn.addEventListener("click", function () {
        shotInput.value = "";
        shotInput.click();
      });

      shotInput.addEventListener("change", function () {
        addFiles(shotInput.files);
      });

      uploadBox.addEventListener("dragover", function (e) {
        e.preventDefault();
        uploadBox.classList.add("drag-over");
      });

      uploadBox.addEventListener("dragleave", function () {
        uploadBox.classList.remove("drag-over");
      });

      uploadBox.addEventListener("drop", function (e) {
        e.preventDefault();
        uploadBox.classList.remove("drag-over");
        if (e.dataTransfer && e.dataTransfer.files) {
          addFiles(e.dataTransfer.files);
        }
      });

      function loadTesseract() {
        if (window.Tesseract) return Promise.resolve(window.Tesseract);
        if (tesseractLoadPromise) return tesseractLoadPromise;

        tesseractLoadPromise = new Promise(function (resolve, reject) {
          const script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
          script.async = true;
          script.onload = function () {
            if (window.Tesseract) {
              resolve(window.Tesseract);
            } else {
              tesseractLoadPromise = null;
              reject(new Error("OCR tool failed to start."));
            }
          };
          script.onerror = function () {
            tesseractLoadPromise = null;
            reject(new Error("Could not load screenshot reader. You may be offline."));
          };
          document.head.appendChild(script);
        });

        return tesseractLoadPromise;
      }

      function cleanOCRText(raw) {
        if (!raw) return "";
        const lines = raw
          .replace(/\r/g, "")
          .split("\n")
          .map(function (line) { return line.trim(); })
          .filter(function (line, idx) {
            if (!line) return false;
            // Ignore tiny stray icon junk like "|" or "•"
            if (line.length <= 2 && /^[^a-zA-Z0-9]+$/.test(line)) return false;
            // Ignore lone phone clock on the very top status bar line
            if (idx === 0 && /^\d{1,2}:\d{2}(\s?[APap][Mm])?$/.test(line)) return false;
            return true;
          });
        return lines.join("\n");
      }

      async function readAllScreenshots() {
        const unreadCount = screenshots.filter(function (s) { return s.ocrText === null; }).length;
        if (unreadCount === 0) return true;

        progressBox.classList.add("visible");
        progressFill.style.width = "5%";
        progressText.textContent = "Getting screenshot reader ready...";

        let TesseractLib;
        try {
          TesseractLib = await loadTesseract();
        } catch (err) {
          progressBox.classList.remove("visible");
          showError("Could not read screenshots (check your internet). You can still type or paste the message in the box.");
          return false;
        }

        const total = screenshots.length;
        try {
          for (let i = 0; i < total; i++) {
            const shot = screenshots[i];
            if (shot.ocrText !== null) continue;

            progressText.textContent = "Reading screenshot " + (i + 1) + " of " + total + "...";
            const result = await TesseractLib.recognize(shot.file, "eng", {
              logger: function (m) {
                if (m.status === "recognizing text" && typeof m.progress === "number") {
                  const overall = ((i + m.progress) / total) * 100;
                  progressFill.style.width = Math.max(8, Math.round(overall)) + "%";
                }
              }
            });
            shot.ocrText = cleanOCRText(result && result.data ? result.data.text : "");
          }
          progressFill.style.width = "100%";
          progressBox.classList.remove("visible");
          return true;
        } catch (err) {
          progressBox.classList.remove("visible");
          showError("Could not read one of the screenshots. Try a clearer picture, or type the message into the box.");
          return false;
        }
      }

      /* ======================================================================
         5. MESSAGE PARSER
         ====================================================================== */
      function parseMessages(rawText, defaultSender) {
        const trimmed = (rawText || "").trim();
        if (!trimmed) return [];

        const lines = trimmed.split(/\r?\n/);

        const waBracketRe = /^\[(\d{1,2}\/\d{1,2}\/\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s?[APap][Mm])?)\]\s+([^:]{1,40}):\s*(.*)$/;
        const waDashRe = /^(\d{1,2}\/\d{1,2}\/\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s?[APap][Mm])?)\s+-\s+([^:]{1,40}):\s*(.*)$/;
        const simpleNameRe = /^([A-Za-z][A-Za-z0-9 _.-]{0,28}):\s+(.*)$/;

        let structuredHits = 0;
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i].trim();
          if (waBracketRe.test(line) || waDashRe.test(line) || simpleNameRe.test(line)) {
            structuredHits++;
          }
        }

        const messages = [];

        if (structuredHits >= 2 || (structuredHits === 1 && lines.length === 1)) {
          let current = null;
          for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const tLine = line.trim();
            if (!tLine) continue;

            let m = tLine.match(waBracketRe) || tLine.match(waDashRe);
            if (m) {
              if (current) messages.push(current);
              current = { time: m[1], sender: m[2].trim(), text: m[3] };
              continue;
            }

            m = tLine.match(simpleNameRe);
            if (m) {
              if (current) messages.push(current);
              current = { time: "", sender: m[1].trim(), text: m[2] };
              continue;
            }

            if (current) {
              current.text += "\n" + line;
            } else {
              current = { time: "", sender: defaultSender || "", text: line };
            }
          }
          if (current) messages.push(current);
          return messages;
        }

        const blocks = trimmed.split(/\n\s*\n+/).map(function (b) { return b.trim(); }).filter(Boolean);
        if (blocks.length > 1) {
          return blocks.map(function (b) {
            return { time: "", sender: defaultSender || "", text: b };
          });
        }

        return [{ time: "", sender: defaultSender || "", text: trimmed }];
      }

      /* ======================================================================
         6. PHRASE MATCHING & SIMPLE STYLE CHECKS
         ====================================================================== */
      function findPhraseMatches(text) {
        const candidates = [];

        for (let i = 0; i < COMPILED_RULES.length; i++) {
          const rule = COMPILED_RULES[i];
          rule.regex.lastIndex = 0;
          let match;
          while ((match = rule.regex.exec(text)) !== null) {
            candidates.push({
              start: match.index,
              end: match.index + match[0].length,
              matchedText: match[0],
              cat: rule.cat,
              severity: rule.severity,
              length: match[0].length
            });
          }
        }

        candidates.sort(function (a, b) {
          if (b.length !== a.length) return b.length - a.length;
          if (b.severity !== a.severity) return b.severity - a.severity;
          return a.start - b.start;
        });

        const selected = [];
        for (let i = 0; i < candidates.length; i++) {
          const c = candidates[i];
          let overlaps = false;
          for (let j = 0; j < selected.length; j++) {
            const s = selected[j];
            if (c.start < s.end && c.end > s.start) {
              overlaps = true;
              break;
            }
          }
          if (!overlaps) selected.push(c);
        }

        selected.sort(function (a, b) { return a.start - b.start; });
        return selected;
      }

      const FIRST_PERSON_RE = /\b(i|me|my|mine|myself|i['’]m|i['’]ve|i['’]d|i['’]ll)\b/gi;
      const CONTRACTION_RE = /\b(i['’]m|i['’]ve|i['’]d|i['’]ll|don['’]t|didn['’]t|wasn['’]t|weren['’]t|haven['’]t|hasn['’]t|wouldn['’]t|couldn['’]t|can['’]t|won['’]t|isn['’]t|aren['’]t|that['’]s|it['’]s|you['’]re|we['’]re|they['’]re)\b/gi;
      const FORMAL_NEG_RE = /\b(i did not|i have not|i was not|i would not|i do not|i cannot|that is not|it is not)\b/gi;
      const JUSTIFICATION_RE = /\b(because|cos|cuz|so then|and then|which meant|so basically|after that)\b/gi;
      const DIRECT_PAST_Q_RE = /\b(did you|were you|where were you|who were you|why did you|have you|when did you)\b/i;
      const DIRECT_YES_NO_RE = /^\s*(yes|yeah|yep|yup|no|nah|nope)\b/i;
      const PRESENT_GEN_RE = /\b(always|never|usually|normally|everyone|nobody|people)\b/i;

      function measureTextStats(text) {
        const words = text.trim().split(/\s+/).filter(Boolean);
        const wordCount = words.length;
        const firstPersonMatches = text.match(FIRST_PERSON_RE) || [];
        const contractionMatches = text.match(CONTRACTION_RE) || [];
        const formalNegMatches = text.match(FORMAL_NEG_RE) || [];
        const justificationMatches = text.match(JUSTIFICATION_RE) || [];

        let tidiness = 0;
        if (wordCount > 0) {
          const startsCap = /^[A-Z]/.test(text.trim()) ? 0.35 : 0;
          const endsPunct = /[.!?]$/.test(text.trim()) ? 0.35 : 0;
          const internalPunct = (text.match(/[,;:]/g) || []).length > 0 ? 0.3 : 0;
          tidiness = startsCap + endsPunct + internalPunct;
        }

        return {
          wordCount: wordCount,
          firstPersonCount: firstPersonMatches.length,
          firstPersonRate: wordCount > 0 ? firstPersonMatches.length / wordCount : 0,
          contractionCount: contractionMatches.length,
          formalNegCount: formalNegMatches.length,
          justificationCount: justificationMatches.length,
          tidiness: tidiness
        };
      }

      function computeBaselineFromMessages(messages) {
        if (!messages || messages.length < 2) return null;
        const statsList = messages.map(function (m) { return measureTextStats(m.text); });
        const n = statsList.length;

        const avgWords = statsList.reduce(function (a, s) { return a + s.wordCount; }, 0) / n;
        const avgTidiness = statsList.reduce(function (a, s) { return a + s.tidiness; }, 0) / n;
        const avgFirstPersonRate = statsList.reduce(function (a, s) { return a + s.firstPersonRate; }, 0) / n;
        const usesContractions = statsList.some(function (s) { return s.contractionCount > 0; });

        return {
          avgWords: avgWords,
          avgTidiness: avgTidiness,
          avgFirstPersonRate: avgFirstPersonRate,
          usesContractions: usesContractions
        };
      }

      function detectStructuralShifts(msg, prevMsg, matches, baseline) {
        const shifts = [];
        const stats = measureTextStats(msg.text);

        // 1. Sounds planned / too careful
        const rehearsalNotes = [];
        if (baseline) {
          if (stats.wordCount >= 18 && baseline.avgWords > 0 && stats.wordCount >= baseline.avgWords * 1.75) {
            rehearsalNotes.push("much longer than their usual texts (" + stats.wordCount + " words vs about " + Math.round(baseline.avgWords) + ")");
          }
          if (stats.tidiness >= 0.7 && baseline.avgTidiness <= 0.35 && stats.wordCount >= 8) {
            rehearsalNotes.push("much neater grammar and punctuation than normal");
          }
          if (stats.formalNegCount > 0 && baseline.usesContractions) {
            rehearsalNotes.push("uses stiff words like 'I did not' instead of 'I didn't'");
          }
        } else if (stats.formalNegCount > 0 && stats.contractionCount > 0) {
          rehearsalNotes.push("switches between casual words and stiff words like 'I did not'");
        }

        if (rehearsalNotes.length > 0) {
          shifts.push({
            label: "Sounds Planned Out",
            reason: "This message looks carefully planned or edited: " + rehearsalNotes.join(", and ") + "."
          });
        }

        // 2. Avoiding "I" or "me"
        if (stats.wordCount >= 15 && stats.firstPersonCount === 0) {
          shifts.push({
            label: "Avoiding 'I' or 'Me'",
            reason: "This is a long message (" + stats.wordCount + " words), but they did not say 'I', 'me', or 'my' even once. People often do this when hiding something."
          });
        } else if (
          baseline &&
          stats.wordCount >= 15 &&
          baseline.avgFirstPersonRate >= 0.08 &&
          stats.firstPersonRate < baseline.avgFirstPersonRate * 0.35
        ) {
          shifts.push({
            label: "Avoiding 'I' or 'Me'",
            reason: "They suddenly stopped saying 'I' and 'me' as much as they usually do. People often do this when they are not being honest."
          });
        }

        // 3. Too many excuses / details
        if (stats.justificationCount >= 3) {
          shifts.push({
            label: "Over-Explaining",
            reason: "They packed " + stats.justificationCount + " linking excuses ('because', 'and then', 'so then') into one text. People often give too many details when making up a story."
          });
        }

        // 4. Dodged a direct question
        if (prevMsg && prevMsg.text) {
          const prevTrim = prevMsg.text.trim();
          const prevIsQuestion = prevTrim.endsWith("?") || DIRECT_PAST_Q_RE.test(prevTrim);
          const prevIsDirectPast = DIRECT_PAST_Q_RE.test(prevTrim);

          if (prevIsQuestion) {
            const hasDirectYesNo = DIRECT_YES_NO_RE.test(msg.text);
            const hasHedgeOrDeflect = matches.some(function (m) {
              return m.cat === "hedge" || m.cat === "deflect";
            });
            const hasPresentGen = PRESENT_GEN_RE.test(msg.text);

            if (!hasDirectYesNo && (hasHedgeOrDeflect || (prevIsDirectPast && hasPresentGen))) {
              shifts.push({
                label: "Dodged the Question",
                reason: "A direct question was asked right before this, and they did not give a simple yes or no."
              });
            }
          }
        }

        return shifts;
      }

      /* ======================================================================
         7. RENDERING & INTERACTION
         ====================================================================== */
      const scanBtn = document.getElementById("scanBtn");
      const clearBtn = document.getElementById("clearBtn");
      const resultsSection = document.getElementById("resultsSection");
      const signalDot = document.getElementById("signalDot");
      const signalLabel = document.getElementById("signalLabel");
      const summaryCounts = document.getElementById("summaryCounts");
      const summaryVerdictLine = document.getElementById("summaryVerdictLine");
      const messagesContainer = document.getElementById("messagesContainer");
      const breakdownContainer = document.getElementById("breakdownContainer");
      const legendBar = document.getElementById("legendBar");

      const inspectorPanel = document.getElementById("inspectorPanel");
      const inspectorPhrase = document.getElementById("inspectorPhrase");
      const inspectorCat = document.getElementById("inspectorCat");
      const inspectorReason = document.getElementById("inspectorReason");
      const inspectorClose = document.getElementById("inspectorClose");

      let activeElement = null;
      let flagRegistry = [];

      function showInspector(flagObj, domEl) {
        if (activeElement === domEl && inspectorPanel.classList.contains("visible")) {
          hideInspector();
          return;
        }
        if (activeElement) {
          activeElement.classList.remove("active-flag");
        }
        activeElement = domEl;
        if (activeElement) {
          activeElement.classList.add("active-flag");
        }

        inspectorPhrase.textContent = flagObj.displayPhrase;
        inspectorCat.textContent = CATEGORIES[flagObj.cat].label;
        inspectorCat.className = "inspector-cat cat-" + flagObj.cat;
        inspectorReason.textContent = flagObj.reason;
        inspectorPanel.classList.add("visible");
      }

      function hideInspector() {
        if (activeElement) {
          activeElement.classList.remove("active-flag");
          activeElement = null;
        }
        inspectorPanel.classList.remove("visible");
      }

      function buildHighlightedHTML(text, matches, msgIndex) {
        let html = "";
        let cursor = 0;

        for (let i = 0; i < matches.length; i++) {
          const m = matches[i];
          if (m.start > cursor) {
            html += escapeHTML(text.slice(cursor, m.start));
          }
          const flagId = flagRegistry.length;
          flagRegistry.push({
            id: flagId,
            msgIndex: msgIndex,
            cat: m.cat,
            displayPhrase: "\"" + m.matchedText + "\"",
            reason: CATEGORIES[m.cat].reason
          });

          html +=
            '<mark class="flag cat-' + m.cat + '" data-flag-id="' + flagId + '" data-cat="' + m.cat + '" tabindex="0">' +
            escapeHTML(text.slice(m.start, m.end)) +
            "</mark>";
          cursor = m.end;
        }

        if (cursor < text.length) {
          html += escapeHTML(text.slice(cursor));
        }
        return html;
      }

      function getVerdict(totalFlags, weightedScore) {
        if (totalFlags === 0) {
          return {
            label: "Looks Honest",
            color: "var(--sig-low)",
            line: "No obvious signs of a lie were found."
          };
        }
        if (weightedScore <= 4) {
          return {
            label: "A Bit Dodgy",
            color: "var(--sig-mild)",
            line: "There are a few small signs they might be hiding something."
          };
        }
        if (weightedScore <= 10) {
          return {
            label: "Looks Dodgy",
            color: "var(--sig-dodgy)",
            line: "There are several signs they may not be telling you the truth."
          };
        }
        return {
          label: "Very Likely a Lie",
          color: "var(--sig-high)",
          line: "There are many strong signs of lying, excuses, or dodging the truth."
        };
      }

      function applyFilters() {
        const enabled = {};
        const checkboxes = legendBar.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(function (cb) {
          enabled[cb.dataset.cat] = cb.checked;
          cb.closest(".filter-pill").classList.toggle("off", !cb.checked);
        });

        messagesContainer.querySelectorAll("mark.flag").forEach(function (mk) {
          mk.classList.toggle("filtered-out", !enabled[mk.dataset.cat]);
        });

        messagesContainer.querySelectorAll(".struct-badges").forEach(function (box) {
          box.classList.toggle("filtered-out", !enabled.struct);
        });

        breakdownContainer.querySelectorAll(".breakdown-item").forEach(function (it) {
          it.style.display = enabled[it.dataset.cat] ? "" : "none";
        });
      }

      async function runScan() {
        hideInspector();
        showError("");

        const boxText = mainInput.value.trim();
        const hasShots = screenshots.length > 0;

        if (!boxText && !hasShots) {
          showError("Please add a screenshot or paste a message first.");
          resultsSection.classList.remove("visible");
          return;
        }

        let shotMessages = [];
        if (hasShots) {
          scanBtn.disabled = true;
          const ok = await readAllScreenshots();
          scanBtn.disabled = false;

          if (!ok && !boxText) {
            resultsSection.classList.remove("visible");
            return;
          }

          screenshots.forEach(function (shot, idx) {
            if (shot.ocrText && shot.ocrText.trim()) {
              const parsedShot = parseMessages(shot.ocrText, "Screenshot " + (idx + 1));
              parsedShot.forEach(function (m) {
                if (!m.sender) m.sender = "Screenshot " + (idx + 1);
                shotMessages.push(m);
              });
            }
          });

          if (ok && shotMessages.length === 0 && !boxText) {
            showError("Could not find any readable text in the screenshots. Try a clearer image or type the message in the box.");
            resultsSection.classList.remove("visible");
            return;
          }
        }

        // Decide what to analyze
        let targetMessages = [];
        let baseline = null;
        let contextPrevMsg = null;
        let focusExact = false;

        const mode = hasShots ? getSelectedMode() : "exact";

        if (hasShots && mode === "exact" && boxText) {
          // Focus on the exact dodgy message, using screenshots as background context
          focusExact = true;
          targetMessages = parseMessages(boxText, "Message Being Checked");
          if (shotMessages.length >= 2) {
            baseline = computeBaselineFromMessages(shotMessages);
          }
          // Check if the screenshots contain a question just before this message
          for (let i = shotMessages.length - 1; i >= 0; i--) {
            if (shotMessages[i].text.trim().endsWith("?") || DIRECT_PAST_Q_RE.test(shotMessages[i].text)) {
              contextPrevMsg = shotMessages[i];
              break;
            }
          }
        } else if (hasShots && mode === "all") {
          targetMessages = shotMessages.slice();
          if (boxText) {
            const extra = parseMessages(boxText, "Typed Message");
            targetMessages = targetMessages.concat(extra);
          }
          if (targetMessages.length >= 3) {
            baseline = computeBaselineFromMessages(targetMessages);
          }
        } else {
          // Text-only mode
          targetMessages = parseMessages(boxText, "");
          if (targetMessages.length >= 3) {
            baseline = computeBaselineFromMessages(targetMessages);
          }
        }

        if (targetMessages.length === 0) {
          resultsSection.classList.remove("visible");
          return;
        }

        flagRegistry = [];
        messagesContainer.innerHTML = "";

        let totalPhrases = 0;
        let totalStructs = 0;
        let weightedScore = 0;

        targetMessages.forEach(function (msg, idx) {
          const matches = findPhraseMatches(msg.text);
          const prevMsg = idx > 0 ? targetMessages[idx - 1] : contextPrevMsg;
          const shifts = detectStructuralShifts(msg, prevMsg, matches, baseline);

          totalPhrases += matches.length;
          totalStructs += shifts.length;

          matches.forEach(function (m) {
            weightedScore += m.severity;
          });
          weightedScore += shifts.length * 2;

          const card = document.createElement("div");
          card.className = "msg-card" + (focusExact ? " focus-card" : "");

          if (msg.sender || msg.time) {
            const header = document.createElement("div");
            header.className = "msg-header";
            const rightLabel = focusExact && shotMessages.length > 0
              ? "Checked using " + screenshots.length + " screenshot" + (screenshots.length === 1 ? "" : "s")
              : (msg.time || "");
            header.innerHTML =
              '<span class="msg-sender">' + escapeHTML(msg.sender || "Message " + (idx + 1)) + "</span>" +
              (rightLabel ? '<span class="msg-time">' + escapeHTML(rightLabel) + "</span>" : "");
            card.appendChild(header);
          }

          const body = document.createElement("div");
          body.className = "msg-body";
          body.innerHTML = buildHighlightedHTML(msg.text, matches, idx);
          card.appendChild(body);

          if (shifts.length > 0) {
            const badgeWrap = document.createElement("div");
            badgeWrap.className = "struct-badges";

            shifts.forEach(function (sh) {
              const flagId = flagRegistry.length;
              flagRegistry.push({
                id: flagId,
                msgIndex: idx,
                cat: "struct",
                displayPhrase: sh.label,
                reason: sh.reason
              });

              const pill = document.createElement("button");
              pill.type = "button";
              pill.className = "struct-pill";
              pill.dataset.flagId = String(flagId);
              pill.dataset.cat = "struct";
              pill.textContent = sh.label;
              badgeWrap.appendChild(pill);
            });

            card.appendChild(badgeWrap);
          }

          messagesContainer.appendChild(card);
        });

        const totalFlags = totalPhrases + totalStructs;
        const verdict = getVerdict(totalFlags, weightedScore);
        signalDot.style.backgroundColor = verdict.color;
        signalLabel.textContent = verdict.label;
        summaryVerdictLine.textContent = verdict.line;
        summaryCounts.textContent =
          totalFlags + " warning sign" + (totalFlags === 1 ? "" : "s") + " found";

        if (flagRegistry.length === 0) {
          breakdownContainer.innerHTML = '<p class="breakdown-empty">Nothing suspicious stood out in this message.</p>';
        } else {
          const ul = document.createElement("ul");
          ul.className = "breakdown-list";

          flagRegistry.forEach(function (f) {
            const li = document.createElement("li");
            li.className = "breakdown-item cat-" + f.cat;
            li.dataset.flagId = String(f.id);
            li.dataset.cat = f.cat;
            li.innerHTML =
              '<div class="breakdown-item-head">' +
              '<span class="breakdown-phrase">' + escapeHTML(f.displayPhrase) + "</span>" +
              '<span class="breakdown-cat">· ' + escapeHTML(CATEGORIES[f.cat].label) + "</span>" +
              "</div>" +
              '<p class="breakdown-reason">' + escapeHTML(f.reason) + "</p>";
            ul.appendChild(li);
          });

          breakdownContainer.innerHTML = "";
          breakdownContainer.appendChild(ul);
        }

        resultsSection.classList.add("visible");
        applyFilters();
      }

      /* ======================================================================
         8. EVENT LISTENERS
         ====================================================================== */
      scanBtn.addEventListener("click", runScan);

      clearBtn.addEventListener("click", function () {
        mainInput.value = "";
        screenshots.forEach(function (s) { URL.revokeObjectURL(s.url); });
        screenshots = [];
        renderScreenshots();
        showUploadNote("");
        showError("");
        progressBox.classList.remove("visible");
        resultsSection.classList.remove("visible");
        hideInspector();
        mainInput.focus();
      });

      legendBar.addEventListener("change", applyFilters);

      messagesContainer.addEventListener("click", function (e) {
        const target = e.target.closest("mark.flag, .struct-pill");
        if (!target || target.classList.contains("filtered-out")) return;
        e.stopPropagation();
        const id = Number(target.dataset.flagId);
        if (!Number.isNaN(id) && flagRegistry[id]) {
          showInspector(flagRegistry[id], target);
        }
      });

      breakdownContainer.addEventListener("click", function (e) {
        const item = e.target.closest(".breakdown-item");
        if (!item) return;
        e.stopPropagation();
        const id = Number(item.dataset.flagId);
        if (!Number.isNaN(id) && flagRegistry[id]) {
          const domEl = messagesContainer.querySelector('[data-flag-id="' + id + '"]');
          showInspector(flagRegistry[id], domEl || item);
        }
      });

      messagesContainer.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          const target = e.target.closest("mark.flag");
          if (target && !target.classList.contains("filtered-out")) {
            e.preventDefault();
            const id = Number(target.dataset.flagId);
            if (!Number.isNaN(id) && flagRegistry[id]) {
              showInspector(flagRegistry[id], target);
            }
          }
        }
      });

      inspectorClose.addEventListener("click", hideInspector);

      document.addEventListener("click", function (e) {
        if (
          inspectorPanel.classList.contains("visible") &&
          !inspectorPanel.contains(e.target) &&
          !e.target.closest("mark.flag, .struct-pill, .breakdown-item")
        ) {
          hideInspector();
        }
      });
    })();
  </script>
</body>
</html>

# Project memory

## Product intent & audience

- AI Cartoon Studio: responsive web platform for creating cartoons, anime, and animated series.
- Core features: text-to-video generation, character creation, voiceover tools, subscription management.
- Content model: projects with style, description, generation progress, series (episodes), draft/ready status; video URL persisted per project.
- Target flow: create project → generation with progress → watch finished video → manage (download/delete) from library.

## Brand personality & voice

- Creative, playful-but-polished product tone; clear, friendly Russian-language UI copy for user-facing states (assumed — confirm target locale).

## Visual design & UX direction

- Vite + React, JSX, Tailwind, lucide-react icons (per `.bolt/prompt` conventions; no extra UI packages).
- Custom cover art per project instead of generic placeholders; cards show title, style, status.
- Distinct empty/pending states: "still generating" screen with percentage + progress bar; draft and no-render messages explaining why video is absent.
- Disabled actions ("watch", "download") include tooltips/hints explaining why they're unavailable.
- Destructive actions (delete) always gated behind confirmation modals, from both library and watch page.
- Watch page pattern: video player, title, style, description, episode list for series, back-to-library navigation.
- Card/row clicks and explicit buttons both navigate to watch page; download falls back to opening in a new tab if direct download is blocked.

## Decisions, constraints & rationale

- Database is already integrated (Supabase); never re-provision, reconnect, or recreate it. Schema extended with a video URL column so videos persist across page refreshes.
- Generation completion assigns a video URL; watch/download/delete operate on that persisted link.
- Incremental work style: resume from prior progress; do not redo completed steps (watch page, routes, library/dashboard wiring, download/delete, typecheck/build all done).
- Typecheck and build pass cleanly as of last turn.

## Open questions & assumptions

- UI language assumed Russian — confirm if multi-language or English-first is needed.
- Auth model not yet discussed; any credentials must use secure storage, never hardcoded (including demo values).
- Download fallback behavior (new tab vs forced download) — is the current fallback acceptable?
- Subscription management exists as a feature area but no implementation details are in memory yet.
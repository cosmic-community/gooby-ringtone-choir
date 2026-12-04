# The Gooby Ringtone Choir
![App Preview](https://imgix.cosmicjs.com/d49678c0-ef96-11f1-b0db-0f692a05f0ba-autopilot-photo-1542751371-adc38448a05e-1796356651573.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A fun, cartoony single-page soundboard inspired by KreekCraft (@kreekcraft). Every Gooby sings its saying out loud using the browser's Web Speech API. Press one Gooby, or press "Play the whole choir" to hear them all, because a Gooby never goes alone. Content is managed in [Cosmic](https://www.cosmicjs.com).

## Features
- 🔊 Per-Gooby speech using each Gooby's pitch and voice style
- 🎶 "Play the whole choir" sequence with an optional master-chant finale
- 🐶 Avatar fallback when no image is uploaded
- 🎨 Cards tinted with each Gooby's accent color, with automatic contrast for readable text
- 📱 Bright, mobile-friendly responsive layout
- 🔒 All Cosmic reads run on the server, and visitors see only published Goobies

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b1239fcb1a2a84a58f267f7&clone_repository=6b123b46b1a2a84a58f2690d)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Add a gooby saying gooby ringtone on my phone gooby pillow gooby bone gooby never go's alone and make multiple say it

The user is rebuilding an existing website and provided these design notes: @kreekcraft at the top. Factor these preferences into the content structure."

### Code Generation Prompt

> A fun, playful single-page soundboard website called "The Gooby Ringtone Choir", inspired by KreekCraft (@kreekcraft). Content comes from the existing Cosmic content types: "Site Settings" (site title, main gooby chant, KreekCraft link) and "Goobies" (each Gooby has a name, saying, voice style, pitch, color, and avatar image). Features: a bold hero section showing the main chant; a colorful grid of Gooby cards, each showing the avatar (with a friendly fallback if no avatar), name, saying, and a "Play" button that speaks the saying in the browser using the Web Speech API with that Gooby's pitch and voice style, tinted with the Gooby's color; a "Play the whole choir" button that plays every Gooby in sequence; a link to KreekCraft's channel. Bright, cartoony, mobile-friendly design. Only show published Goobies.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies
- [Next.js 16](https://nextjs.org) (App Router)
- React 19 + TypeScript
- Tailwind CSS
- [Cosmic](https://www.cosmicjs.com) via the [Cosmic SDK](https://www.cosmicjs.com/docs)
- Web Speech API (`speechSynthesis`)

## Getting Started

### Prerequisites
- [Bun](https://bun.sh) (or Node.js 18+)
- A Cosmic bucket with the `site-settings` and `goobies` object types

### Installation
```bash
bun install
bun run dev
```
Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your environment, then open http://localhost:3000.

## Cosmic SDK Examples
```typescript
const { objects } = await cosmic.objects
  .find({ type: 'goobies' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(0)
```

## Cosmic CMS Integration
- **Site Settings** (`site-settings`): `top_handle`, `handle_url`, `page_title`, `master_chant`, `chorus_mode_active`
- **Goobies** (`goobies`): `name`, `chant_text`, `voice_style`, `voice_pitch`, `avatar`, `accent_color`

`voice_pitch` works on several scales: 0–2 (native), 0–10, or 0–100. It is normalized automatically. `voice_style` keywords such as *deep*, *squeaky*, *robot*, *whisper*, *fast*, *slow*, and *excited* shape the rate, pitch, and volume. See the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options
- **Vercel**: import the repo, add the Cosmic environment variables, then deploy.
- **Netlify**: use the Next.js runtime and add the same environment variables.

Set environment variables in your hosting platform's dashboard for production.
<!-- README_END -->
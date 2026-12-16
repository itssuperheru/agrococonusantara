"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

const whatsappUrl =
  "https://wa.me/6285792377222?text=Hi%20Agro%20Coco%20Nusantara%2C%20I%20want%20order%20copra.";

const siteStyles = String.raw`:root {
  --green: #104631;
  --green-dark: #0b3829;
  --orange: #f15a24;
  --orange-soft: #fff0eb;
  --cream: #fffaf7;
  --text: #202522;
  --muted: #626b66;
  --max-width: 1240px;
  color-scheme: light;
}

:where(*, *::before, *::after) { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 90px; }
body {
  margin: 0;
  min-width: 320px;
  background: #fff;
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
body, button, a { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; }
a { color: inherit; text-decoration: none; }
button { cursor: pointer; }
button, a { -webkit-tap-highlight-color: transparent; }
:focus-visible { outline: 3px solid rgba(241, 90, 36, .65); outline-offset: 3px; }
img { display: block; max-width: 100%; }
main { width: 100%; overflow-x: clip; overflow-y: visible; }
.section-container { width: min(var(--max-width), calc(100% - 64px)); margin-inline: auto; }


/* NAVIGATION */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  background: rgba(255,255,255,.94);
  border-bottom: 1px solid rgba(16,70,49,.07);
  backdrop-filter: blur(14px);
}
.nav-container {
  width: min(var(--max-width), calc(100% - 64px));
  min-height: 78px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
}
.logo { display: inline-flex; align-items: center; flex: 0 0 auto; width: 184px; }
.logo-image { display: block; width: 100%; height: auto; object-fit: contain; }
.nav-links { display: flex; align-items: center; justify-content: center; gap: 34px; }
.nav-links a { position: relative; color: #26342d; font-size: 14px; font-weight: 600; transition: color .25s ease; }
.nav-links a::after { content: ''; position: absolute; left: 0; bottom: -8px; width: 0; height: 2px; background: var(--orange); transition: width .25s ease; }
.nav-links a:hover, .nav-links a.active { color: var(--orange); }
.nav-links a:hover::after, .nav-links a.active::after { width: 100%; }
.nav-cta { padding: 13px 23px; border-radius: 10px; color: #fff; background: var(--orange); font-size: 14px; font-weight: 700; box-shadow: 0 7px 18px rgba(241,90,36,.18); transition: transform .25s ease, box-shadow .25s ease; }
.nav-cta:hover { transform: translateY(-3px); box-shadow: 0 11px 24px rgba(241,90,36,.27); }
.menu-toggle { display: none; border: 0; background: transparent; color: var(--green); font-size: 26px; }
.mobile-nav-cta { display: none; }

/* SHARED */
.eyebrow { display: inline-flex; align-items: center; width: fit-content; padding: 8px 15px; border-radius: 30px; background: var(--orange-soft); color: var(--orange); font-size: 11px; font-weight: 800; letter-spacing: .35px; }
h1, h2, h3, p { margin-top: 0; }
.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 20px; border: 1.5px solid transparent; border-radius: 10px; font-size: 14px; font-weight: 700; transition: transform .25s ease, background .25s ease, color .25s ease, box-shadow .25s ease; }
.btn:hover { transform: translateY(-3px); }
.btn-primary { color: #fff; background: var(--orange); box-shadow: 0 7px 18px rgba(241,90,36,.16); }
.btn-primary:hover { background: #dc4c1b; box-shadow: 0 10px 22px rgba(241,90,36,.24); }
.btn-outline { color: var(--green); border-color: var(--green); background: #fff; }
.btn-outline:hover { color: #fff; background: var(--green); }
.text-link { color: var(--orange); font-weight: 800; transition: color .2s ease; }
.text-link:hover { color: #c84316; }

/* HERO */
.hero { min-height: 565px; display: grid; grid-template-columns: .95fr 1.05fr; align-items: center; gap: 35px; padding-top: 55px; padding-bottom: 48px; }
.hero-content { position: relative; z-index: 2; animation: fadeUp .8s both; }
.hero-content h1 { margin: 23px 0 20px; color: var(--green); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; font-size: clamp(42px, 5vw, 65px); font-weight: 800; line-height: 1.12; letter-spacing: -2.7px; }
.hero-content h1 span { color: var(--orange); }
.hero-content > p { max-width: 540px; margin-bottom: 27px; color: #343b37; font-size: 17px; line-height: 1.75; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.hero-visual { position: relative; min-height: 440px; display: flex; align-items: center; justify-content: center; animation: fadeIn 1s .15s both; }
.hero-decoration { position: absolute; width: 72%; height: 75%; border-radius: 48% 52% 43% 57% / 53% 42% 58% 47%; background: linear-gradient(135deg, #ffb17f, #ffe6d9 55%, #e8f4d9); filter: blur(1px); animation: floatBlob 8s ease-in-out infinite; }
.hero-coconut { position: relative; z-index: 1; width: 100%; max-width: 650px; max-height: 480px; object-fit: contain; filter: drop-shadow(0 22px 18px rgba(44,55,38,.10)); animation: coconutFloat 6s ease-in-out infinite; }

/* ADVANTAGES */
.advantages { display: grid; grid-template-columns: repeat(4, 1fr); margin: 10px 0 48px; padding: 24px 20px; border-radius: 13px; background: #fff0eb; }
.advantage { display: flex; align-items: flex-start; gap: 14px; padding: 0 20px; border-right: 1px solid rgba(241,90,36,.45); }
.advantage:last-child { border-right: 0; }
.advantage-icon { flex: 0 0 42px; width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; color: var(--orange); }
.advantage-icon svg { display: block; width: 29px; height: 29px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.advantage-text h3 { margin: 0 0 5px; color: var(--green); font-size: 15px; font-weight: 800; }
.advantage-text p { margin: 0; color: #313a35; font-size: 12px; line-height: 1.5; }

/* ABOUT */
.about { position: relative; display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 55px; min-height: 430px; margin-top: 20px; margin-bottom: 85px; padding: 48px 55px; overflow: hidden; border-radius: 28px; color: #fff; background: var(--green); }
.about-visual { position: relative; z-index: 1; min-height: 390px; display: flex; align-items: center; justify-content: center; isolation: isolate; }
.about-circle { position: absolute; z-index: -1; left: 8%; bottom: -22%; top: auto; width: 76%; aspect-ratio: 1; border-radius: 50%; background: linear-gradient(135deg, #ff9b00, #f47a00); }
.about-main-image { position: relative; z-index: 1; width: 96%; height: 340px; object-fit: cover; border: 9px solid #fff; border-radius: 42px; transform: rotate(-4deg); box-shadow: 0 18px 38px rgba(0,0,0,.23); }
.about-content { position: relative; z-index: 2; }
.about-content .eyebrow { background: rgba(241,90,36,.22); }
.about-content h2 { margin: 20px 0 8px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; font-size: clamp(30px, 3.4vw, 43px); line-height: 1.15; letter-spacing: -1.5px; }
.about-content h2 span { color: var(--orange); }
.about-content h3 { margin-bottom: 18px; font-size: 18px; }
.about-content p { max-width: 510px; margin-bottom: 20px; color: rgba(255,255,255,.83); font-size: 14px; line-height: 1.8; }
.about-content .text-link { color: #ff9a70; }
.about-leaf { position: absolute; right: -25px; bottom: -90px; width: 290px; opacity: .3; pointer-events: none; }

/* PRODUCTS */
.products { padding-top: 10px; padding-bottom: 85px; }
.section-heading { margin-bottom: 38px; text-align: center; }
.section-heading .eyebrow { margin: 0 auto 14px; }
.section-heading h2 { margin-bottom: 10px; color: var(--green); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; font-size: clamp(30px, 3.5vw, 43px); font-weight: 800; letter-spacing: -1.3px; }
.section-heading p { margin: 0; color: var(--muted); font-size: 16px; }
.product-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; }
.product-card { position: relative; isolation: isolate; height: 430px; overflow: hidden; border-radius: 23px; background: #93401f; box-shadow: 0 12px 28px rgba(48,35,25,.09); outline: none; }
.product-card:focus-visible { box-shadow: 0 0 0 4px rgba(241,90,36,.3); }
.product-card-link { display: block; min-width: 0; color: inherit; text-decoration: none; border-radius: 23px; }
.product-card-link .product-card { cursor: pointer; }
.product-card-link:focus-visible { outline: 3px solid rgba(241,90,36,.65); outline-offset: 4px; }
.product-card-link:focus-visible .product-extra { max-height: 230px; margin: 0 0 16px; opacity: 1; transform: translateY(0); }
.product-card-link:focus-visible .product-overlay { background: linear-gradient(to top, rgba(39,14,7,.94), rgba(39,14,7,.42) 65%, rgba(39,14,7,.04)); }
.product-image { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; padding: 22px; object-fit: contain; object-position: center; transition: transform .75s cubic-bezier(.2,.8,.2,1); }
.product-overlay { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: flex-start; justify-content: flex-end; padding: 28px; color: #fff; background: linear-gradient(to top, rgba(39,14,7,.82), rgba(39,14,7,.12) 55%, transparent 80%); transition: background .45s ease; }
.product-number { display: inline-flex; align-items: center; justify-content: center; width: 39px; height: 39px; margin-bottom: 13px; border-radius: 50%; color: var(--orange); background: #fff; font-size: 14px; font-weight: 800; }
.product-overlay h3 { margin: 0 0 15px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; font-size: clamp(21px, 2vw, 27px); font-weight: 800; line-height: 1.2; }
.product-extra { width: 100%; max-height: 0; margin: 0; opacity: 0; overflow: hidden; transform: translateY(13px); transition: max-height .55s ease, opacity .35s ease, transform .4s ease, margin .4s ease; }
.product-description { margin: 0; color: rgba(255,255,255,.95); font-size: 15px; line-height: 1.6; }
.product-view-details { display: inline-flex; align-items: center; gap: 10px; margin-top: 14px; padding: 10px 17px; border-radius: 999px; color: #fff; background: var(--orange); font-size: 13px; font-weight: 800; letter-spacing: .1px; box-shadow: 0 7px 16px rgba(241,90,36,.20); transition: background .25s ease, transform .25s ease, box-shadow .25s ease; }
.product-view-details span { display: inline-block; font-size: 17px; line-height: 1; transition: transform .25s ease; }
.product-card:hover .product-view-details, .product-card:focus-visible .product-view-details { background: #dc4c1b; box-shadow: 0 9px 18px rgba(241,90,36,.25); }
.product-card:hover .product-view-details span, .product-card:focus-visible .product-view-details span { transform: translateX(4px); }
.product-grade { display: inline-flex; align-items: center; gap: 9px; flex: 0 0 auto; margin-top: 0; padding: 9px 15px; border: 1px solid rgba(255,255,255,.22); border-radius: 30px; color: #fff; background: rgba(255,255,255,.2); backdrop-filter: blur(8px); font-size: 13px; font-weight: 700; transition: background .35s ease, border-color .35s ease; }
.grade-dot { width: 10px; height: 10px; border-radius: 50%; background: #45d39a; }
.product-card:hover .product-extra, .product-card:focus-visible .product-extra { max-height: 230px; margin: 0 0 16px; opacity: 1; transform: translateY(0); }
.product-card:hover .product-image, .product-card:focus-visible .product-image { transform: scale(1.035); }
.product-card:hover .product-overlay, .product-card:focus-visible .product-overlay { background: linear-gradient(to top, rgba(39,14,7,.94), rgba(39,14,7,.42) 65%, rgba(39,14,7,.04)); }
.product-card:hover .product-grade, .product-card:focus-visible .product-grade { background: rgba(255,255,255,.24); border-color: rgba(255,255,255,.42); }
.product-note { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 13px; margin-top: 30px; color: #434b46; font-size: 15px; }

/* PROCESS */
.process { padding-top: 20px; padding-bottom: 85px; }
.process-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 25px; margin-bottom: 25px; }
.process-heading .eyebrow { margin-bottom: 12px; }
.process-heading h2 { margin-bottom: 8px; color: var(--text); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; font-size: clamp(29px, 3.5vw, 42px); font-weight: 800; letter-spacing: -1px; }
.process-heading h2 span { color: var(--orange); }
.process-heading p { margin: 0; color: var(--muted); font-size: 15px; }
.process-controls { display: flex; gap: 9px; flex-shrink: 0; }
.process-controls button { width: 42px; height: 42px; border: 1px solid var(--orange); border-radius: 10px; color: #fff; background: var(--orange); font-size: 27px; line-height: 1; transition: .25s ease; }
.process-controls button:last-child { color: var(--orange); background: #fff; }
.process-controls button:hover { color: #fff; background: var(--green); border-color: var(--green); }
.process-list { display: flex; gap: 18px; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; scroll-behavior: smooth; overscroll-behavior-x: contain; scrollbar-width: none; -webkit-overflow-scrolling: touch; cursor: grab; user-select: none; touch-action: pan-y; padding: 2px 1px 8px; }
.process-list::-webkit-scrollbar { display: none; }
.process-list.is-dragging { cursor: grabbing; scroll-snap-type: none; }
.process-card { position: relative; flex: 0 0 calc((100% - 54px) / 4); min-width: 0; height: 220px; overflow: hidden; border-radius: 17px; scroll-snap-align: start; background: var(--green); }
.process-card img { width: 100%; height: 100%; object-fit: cover; pointer-events: none; user-select: none; -webkit-user-drag: none; transition: transform .6s ease; }
.process-card:hover img { transform: scale(1.07); }
.process-overlay { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: 20px; color: #fff; background: linear-gradient(transparent 20%, rgba(7,45,31,.85)); }
.process-overlay span { margin-bottom: 5px; color: #ffb18f; font-size: 11px; font-weight: 800; }
.process-overlay h3 { margin: 0 0 5px; font-size: 18px; font-weight: 800; }
.process-overlay p { max-height: 0; margin: 0; opacity: 0; overflow: hidden; font-size: 12px; line-height: 1.5; transition: max-height .3s ease, opacity .3s ease; }
.process-card:hover .process-overlay p { max-height: 60px; opacity: 1; }

/* GLOBAL MARKETS — reference-matched layout */
.global.section-container {
  width: min(1760px, calc(100% - 120px));
  min-height: 585px;
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(330px, .82fr);
  align-items: center;
  gap: clamp(54px, 6vw, 110px);
  margin: 0 auto 90px;
  padding: 64px 78px;
  border-radius: 44px;
  color: #fff;
  background: #0d4935;
}
.global-content { min-width: 0; }
.global-content .eyebrow {
  margin-bottom: 25px;
  padding: 11px 22px;
  background: rgba(241,90,36,.23);
  color: var(--orange);
  font-size: 13px;
  letter-spacing: .8px;
}
.global-content h2 {
  max-width: 650px;
  margin: 0 0 20px;
  color: #fff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
  font-size: clamp(38px, 3.4vw, 54px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -1.4px;
}
.global-content h2 span { display: inline; color: var(--orange); }
.global-content > p {
  max-width: 650px;
  margin: 0 0 34px;
  color: rgba(255,255,255,.78);
  font-size: clamp(16px, 1.25vw, 19px);
  line-height: 1.75;
}
.global-map {
  width: 100%;
  height: 318px;
  margin-top: 4px;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  overflow: hidden;
}
.global-map-art {
  width: 100%;
  height: 100%;
  display: block;
  overflow: hidden;
  border: 0;
  outline: 0;
  box-shadow: none;
}
.global-map-art img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: left center;
  border: 0 !important;
  outline: 0 !important;
  box-shadow: none !important;
  mix-blend-mode: normal;
  clip-path: inset(8px);
}
.global-stats {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 48px;
  padding-left: 6px;
}
.stat { display: flex; align-items: center; gap: 30px; }
.stat-icon {
  width: 78px;
  height: 78px;
  flex: 0 0 78px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}
.stat-icon svg {
  width: 58px;
  height: 58px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.stat h3 {
  margin: 0 0 4px;
  color: var(--orange);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
  font-size: clamp(34px, 2.8vw, 44px);
  font-weight: 850;
  line-height: 1.12;
}
.stat p {
  margin: 0;
  color: rgba(255,255,255,.92);
  font-size: clamp(20px, 1.6vw, 26px);
  line-height: 1.4;
}

/* CONTACT — reference-matched peach contact panel */
.contact {
  position: relative;
  overflow: hidden;
  background: linear-gradient(110deg, #fff0e9 0%, #fff7f2 54%, #fff0e8 100%);
}
.contact-container {
  width: min(1600px, 100%);
  min-height: 640px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
  align-items: stretch;
  gap: clamp(28px, 3vw, 52px);
  padding: 0 clamp(28px, 3vw, 52px) 0 0;
}
.contact-visual {
  position: relative;
  align-self: stretch;
  min-width: 0;
  min-height: 640px;
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  overflow: visible;
}
.contact-person {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
  object-fit: contain;
  object-position: left bottom;
  pointer-events: none;
}
.contact-content {
  align-self: center;
  width: 100%;
  max-width: 900px;
  padding: 64px 0;
  color: var(--green-dark);
}
.contact-content .eyebrow {
  margin-bottom: 20px;
  padding: 11px 22px;
  border-radius: 28px;
  background: rgba(241, 90, 36, .10);
  color: var(--orange);
  font-size: 14px;
  font-weight: 800;
  letter-spacing: .7px;
}
.contact-content h2 {
  margin: 0 0 18px;
  color: var(--orange);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
  font-size: clamp(42px, 3.35vw, 56px);
  font-weight: 850;
  line-height: 1.1;
  letter-spacing: -1.6px;
}
.contact-content h2 span,
.contact-content h2 strong { display: block; }
.contact-content h2 strong { color: var(--green); font-weight: 850; }
.contact-content > p {
  max-width: 820px;
  margin: 0 0 28px;
  color: #3f5148;
  font-size: clamp(17px, 1.25vw, 20px);
  line-height: 1.55;
}
.contact-services {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: center;
  gap: 16px;
  margin: 0 0 34px;
}
.contact-service {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--green-dark);
  font-size: clamp(14px, 1.08vw, 18px);
  font-weight: 750;
  line-height: 1.25;
}
.contact-service + .contact-service {
  border-left: 1px solid rgba(16, 70, 49, .18);
  padding-left: 16px;
}
.contact-service-icon {
  display: flex;
  flex: 0 0 64px;
  width: 64px;
  height: 64px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: var(--green);
  background: #e4ecdf;
}
.contact-service-icon svg {
  width: 34px;
  height: 34px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.contact-btn {
  min-height: 64px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  padding: 0 25px;
  border: 2px solid var(--orange);
  border-radius: 13px;
  font-size: clamp(15px, 1.08vw, 18px);
  font-weight: 800;
  line-height: 1.2;
  white-space: nowrap;
  transition: transform .22s ease, box-shadow .22s ease, background .22s ease;
}
.contact-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 22px rgba(241, 90, 36, .16); }
.contact-btn svg {
  width: 27px;
  height: 27px;
  flex: 0 0 27px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.contact-btn-primary { color: #fff; background: var(--orange); }
.contact-btn-outline { color: var(--orange); background: rgba(255, 255, 255, .68); }
.contact-btn-primary svg { color: #fff; }
.contact-btn-outline svg { color: var(--orange); }

/* FOOTER — matched to the supplied footer reference */
.footer {
  width: 100%;
  color: #fff;
  background: #0b3829;
}
.footer-container {
  width: min(1540px, calc(100% - 100px));
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(360px, 1.7fr) minmax(150px, .72fr) minmax(150px, .72fr) minmax(350px, 1.45fr);
  align-items: start;
  column-gap: 58px;
  row-gap: 42px;
  padding: 66px 0 54px;
}
.footer-brand { min-width: 0; }
.footer .logo {
  display: inline-flex;
  align-items: center;
  width: 302px;
  max-width: 100%;
  color: #fff;
}
.footer .logo-image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
}
.footer-brand > p {
  max-width: 370px;
  margin: 25px 0 0;
  color: rgba(255,255,255,.72);
  font-size: 16px;
  line-height: 1.72;
}
.footer-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}
.footer-column h3 {
  margin: 3px 0 10px;
  color: #fff;
  font-size: 21px;
  line-height: 1.25;
  font-weight: 800;
}
.footer-column a,
.footer-column p {
  margin: 0;
  color: rgba(255,255,255,.74);
  font-size: 18px;
  line-height: 1.45;
  transition: color .2s ease;
  overflow-wrap: anywhere;
}
.footer-column a:hover { color: #ff9a70; }
.footer-contact-list { display: flex; flex-direction: column; gap: 16px; width: 100%; }
.footer-contact-item {
  display: flex;
  align-items: center;
  gap: 15px;
  min-width: 0;
  color: rgba(255,255,255,.88) !important;
  font-size: 18px !important;
  line-height: 1.45 !important;
  text-decoration: none;
}
.footer-contact-item svg {
  flex: 0 0 32px;
  width: 32px;
  height: 32px;
  color: var(--orange);
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.footer-contact-item span { min-width: 0; }
.footer-socials {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-top: 7px;
}
.footer-social-icon {
  width: 42px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255,255,255,.3);
  border-radius: 50%;
  color: #fff;
  background: rgba(255,255,255,.07);
  transition: color .2s ease, background .2s ease, border-color .2s ease, transform .2s ease;
}
.footer-social-icon:hover {
  color: #fff;
  background: var(--orange);
  border-color: var(--orange);
  transform: translateY(-2px);
}
.footer-social-icon svg {
  display: block;
  width: 21px;
  height: 21px;
  fill: currentColor;
}
.footer-social-icon.instagram svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
}
.footer-social-icon.facebook svg { width: 20px; height: 20px; }
.footer-bottom {
  padding: 18px 20px 22px;
  border-top: 1px solid rgba(255,255,255,.14);
  color: rgba(255,255,255,.55);
  text-align: center;
  font-size: 13px;
}
@media (max-width: 1100px) {
  .footer-container {
    grid-template-columns: minmax(260px, 1.25fr) minmax(130px, .8fr) minmax(130px, .8fr);
    column-gap: 36px;
    width: min(100% - 64px, 1000px);
  }
  .footer-brand { grid-column: 1 / -1; }
  .footer-contact-column { grid-column: 1 / -1; }
  .footer-contact-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
}
@media (max-width: 720px) {
  .footer-container {
    width: calc(100% - 40px);
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 30px 24px;
    padding: 42px 0 34px;
  }
  .footer-brand, .footer-contact-column { grid-column: 1 / -1; }
  .footer .logo { width: 260px; }
  .footer-brand > p { max-width: 420px; margin-top: 18px; font-size: 14px; }
  .footer-column h3 { font-size: 18px; }
  .footer-column a, .footer-column p, .footer-contact-item { font-size: 15px !important; }
  .footer-contact-list { display: flex; gap: 13px; }
  .footer-contact-item svg { width: 27px; height: 27px; flex-basis: 27px; }
  .footer-bottom { font-size: 11px; }
}
@media (max-width: 420px) {
  .footer-container { grid-template-columns: 1fr 1fr; }
  .footer .logo { width: 235px; }
}

/* MOTION */
@keyframes fadeUp { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes coconutFloat { 0%,100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-12px) rotate(1deg); } }
@keyframes floatBlob { 0%,100% { transform: translate(0,0) rotate(0); } 50% { transform: translate(10px,-12px) rotate(5deg); } }

/* RESPONSIVE */
@media (max-width: 1000px) {
  .nav-links { gap: 20px; }
  .hero { min-height: 490px; gap: 15px; }
  .hero-content h1 { font-size: clamp(39px, 5.3vw, 55px); }
  .advantages { grid-template-columns: repeat(2, 1fr); row-gap: 22px; }
  .advantage:nth-child(2) { border-right: 0; }
  .about { gap: 30px; padding: 40px; }
  .product-card { height: 380px; }
  .process-card { flex-basis: calc((100% - 36px) / 3); }
  .global { gap: 30px; padding: 40px; }
  .footer-container { gap: 25px; }
}

@media (max-width: 720px) {
  .section-container, .nav-container, .contact-container, .footer-container { width: min(100% - 36px, var(--max-width)); }
  .nav-container { min-height: 68px; gap: 12px; }
  .logo { width: 158px; }
  .menu-toggle { display: block; margin-left: auto; }
  .nav-cta { display: none; }
  /* Compact dropdown menu: keep the CTA close to the navigation links. */
  .navbar.menu-open { backdrop-filter: none; -webkit-backdrop-filter: none; }
  .nav-links {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 99;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    height: auto;
    max-height: calc(100vh - 68px);
    max-height: calc(100dvh - 68px);
    min-height: 0;
    padding: 14px 28px 18px;
    box-sizing: border-box;
    overflow-y: auto;
    background: #fff;
    border-bottom: 1px solid #eee;
    box-shadow: 0 12px 20px rgba(0,0,0,.06);
  }
  .nav-links.active { display: flex; }
  .nav-links a:not(.mobile-nav-cta) {
    display: flex;
    align-items: center;
    min-height: 40px;
    padding: 6px 0;
    color: #26342d;
    font-size: 17px;
    font-weight: 650;
  }
  .nav-links a::after { display: none; }
  .nav-links .mobile-nav-cta {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 48px;
    margin-top: 10px;
    padding: 12px 18px;
    border-radius: 11px;
    color: #fff;
    background: var(--orange);
    font-size: 15px;
    font-weight: 800;
    text-align: center;
    box-shadow: 0 7px 18px rgba(241,90,36,.20);
  }
  .nav-links .mobile-nav-cta:active { background: #dc4c1b; }
  .hero { grid-template-columns: 1fr; gap: 0; padding-top: 55px; padding-bottom: 25px; }
  .hero-content h1 { font-size: clamp(39px, 10vw, 54px); letter-spacing: -1.8px; }
  .hero-content > p { font-size: 15px; }
  .hero-visual { min-height: 300px; margin-top: 8px; }
  .hero-coconut { max-height: 340px; }
  .advantages { grid-template-columns: 1fr 1fr; margin: 15px 0 45px; padding: 20px 12px; }
  .advantage { gap: 9px; padding: 0 10px; border-right: 0; }
  .advantage:nth-child(odd) { border-right: 1px solid rgba(241,90,36,.35); }
  .advantage-icon { flex-basis: 30px; width: 30px; height: 30px; }
  .advantage-icon svg { width: 25px; height: 25px; }
  .advantage-text h3 { font-size: 12px; }
  .advantage-text p { font-size: 10px; }
  .about { grid-template-columns: 1fr; gap: 28px; margin-bottom: 60px; padding: 27px 22px 34px; border-radius: 22px; }
  .about-visual { min-height: 285px; margin: 0 0 12px; }
  .about-main-image { height: 235px; border-width: 7px; border-radius: 29px; }
  
  .about-content h2 { font-size: 31px; }
  .about-content h3 { font-size: 16px; }
  .about-content p { font-size: 13px; }
  .about-leaf { width: 180px; opacity: .2; }
  .products { padding-bottom: 60px; }
  .section-heading { margin-bottom: 25px; }
  .section-heading p { font-size: 13px; line-height: 1.6; }
  .product-grid { grid-template-columns: 1fr; gap: 18px; max-width: 460px; margin-inline: auto; }
  .product-card { height: 470px; }
  .product-overlay { padding: 25px; }
  .product-overlay h3 { font-size: 25px; }
  .product-card:hover .product-extra, .product-card:focus-visible .product-extra { max-height: 230px; }
  .product-note { text-align: center; font-size: 13px; }
  .process { padding-bottom: 60px; }
  .process-heading { align-items: flex-end; }
  .process-heading p { max-width: 440px; font-size: 13px; line-height: 1.6; }
  .process-controls button { width: 36px; height: 36px; }
  .process-card { flex-basis: min(78%, 420px); }
  .global { grid-template-columns: 1fr; gap: 32px; margin-bottom: 60px; padding: 30px 24px; border-radius: 22px; }
  .global-stats { gap: 22px; }
  .contact-container { grid-template-columns: 1fr; gap: 0; }
  .contact-visual { min-height: 230px; max-height: 260px; }
  .contact-visual img { max-height: 255px; }
  .contact-content { padding: 30px 0 38px; }
  .contact-services { gap: 12px; }
  .contact-actions { flex-direction: column; align-items: stretch; }
  .footer-container { grid-template-columns: 1fr 1fr; gap: 30px 22px; padding: 38px 0 30px; }
  .footer-brand { grid-column: 1 / -1; }
}

@media (max-width: 420px) {
  .section-container, .nav-container, .contact-container, .footer-container { width: calc(100% - 28px); }
  .hero-content h1 { font-size: 37px; }
  .hero-actions { flex-direction: column; align-items: stretch; }
  .advantages { grid-template-columns: 1fr; gap: 17px; }
  .advantage, .advantage:nth-child(odd) { border-right: 0; }
  .product-card { height: 430px; }
  .process-heading { align-items: flex-start; }
  .process-controls { gap: 5px; }
  .process-card { flex-basis: 88%; }
  .footer-container { grid-template-columns: 1fr 1fr; }
}

@media (hover: none) {
  .product-card:active .product-extra { max-height: 230px; margin-bottom: 16px; opacity: 1; transform: translateY(0); }
  .product-card:active .product-overlay { background: linear-gradient(to top, rgba(39,14,7,.94), rgba(39,14,7,.42) 65%, rgba(39,14,7,.04)); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}

/* ABOUT US — composition matched to the supplied reference */
.about.section-container {
  width: min(1530px, calc(100% - 80px));
  min-height: 760px;
  margin: 34px auto 85px;
  padding: 66px 64px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 62px;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  border-radius: 48px;
  color: #fff;
  background: #0d3f2e;
}
.about-visual {
  position: relative;
  z-index: 1;
  min-width: 0;
  min-height: 610px;
  display: flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
}
.about-circle {
  position: absolute;
  z-index: -1;
  top: 1%;
  left: 2%;
  width: 84%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #fb8800;
}
/* AboutUs.png is already a composed collage with its own white frames.
   Keep the asset intact; do not add another border or rotate it again. */
.about-main-image {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: auto;
  max-height: 610px;
  object-fit: contain;
  object-position: center;
  border: 0;
  border-radius: 0;
  transform: none;
  box-shadow: none;
}
.about-content {
  position: relative;
  z-index: 2;
  align-self: center;
  max-width: 690px;
  padding: 0 0 12px;
  transform: translateY(-38px);
}
.about-content .eyebrow {
  padding: 14px 28px;
  border-radius: 40px;
  background: rgba(241, 90, 36, .28);
  color: #f15a24;
  font-size: 17px;
  letter-spacing: .2px;
}
.about-content h2 {
  margin: 26px 0 14px;
  color: #fff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
  font-size: clamp(38px, 3.55vw, 58px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -1.8px;
  white-space: nowrap;
}
.about-content h2 span { color: #f15a24; }
.about-content h3 {
  margin: 0 0 22px;
  color: #fff;
  font-size: clamp(20px, 1.8vw, 29px);
  font-weight: 750;
  line-height: 1.25;
}
.about-content p {
  max-width: 670px;
  margin: 0;
  color: rgba(255, 255, 255, .91);
  font-size: clamp(16px, 1.35vw, 21px);
  line-height: 1.34;
}
.about-content .text-link { color: #ff9a70; }
.about-leaf {
  position: absolute;
  z-index: 0;
  right: -12px;
  bottom: -8px;
  width: 480px;
  height: 320px;
  max-width: 38%;
  object-fit: contain;
  object-position: bottom right;
  opacity: .78;
  pointer-events: none;
}

@media (max-width: 1100px) {
  .about.section-container {
    min-height: 650px;
    padding: 52px 44px;
    gap: 40px;
  }
  .about-visual { min-height: 480px; }
  .about-main-image { width: 100%; max-height: 480px; height: auto; }
  .about-content { transform: translateY(-18px); }
  .about-content h2 { white-space: normal; font-size: clamp(36px, 4vw, 48px); }
  .about-content h3 { font-size: 22px; }
  .about-leaf { width: 390px; height: 270px; max-width: 38%; right: -8px; bottom: -4px; opacity: .72; }
}

@media (max-width: 820px) {
  .about.section-container {
    width: calc(100% - 40px);
    min-height: 0;
    grid-template-columns: 1fr;
    gap: 26px;
    padding: 38px 34px 48px;
    border-radius: 36px;
  }
  .about-visual { min-height: 0; margin: 0; }
  .about-main-image { width: 100%; height: auto; max-height: none; }
  .about-content { transform: none; }
  .about-content { max-width: 100%; padding: 0; }
  .about-content h2 { margin-top: 20px; font-size: clamp(36px, 6vw, 48px); }
  .about-content h3 { font-size: 22px; }
  .about-content p { font-size: 17px; line-height: 1.5; }
  .about-leaf { width: 280px; height: 210px; max-width: 48%; right: -18px; bottom: -4px; opacity: .55; }
}

@media (max-width: 560px) {
  .about.section-container {
    width: calc(100% - 28px);
    margin: 24px auto 60px;
    padding: 26px 20px 36px;
    gap: 20px;
    border-radius: 27px;
  }
  .about-visual { min-height: 0; }
  .about-circle { top: 2%; left: 2%; width: 82%; }
  .about-main-image { width: 100%; height: auto; max-height: none; }
  .about-content .eyebrow { padding: 10px 19px; font-size: 13px; }
  .about-content h2 { margin: 18px 0 10px; font-size: clamp(30px, 8vw, 39px); letter-spacing: -1px; }
  .about-content h3 { margin-bottom: 14px; font-size: 18px; }
  .about-content p { font-size: 14px; line-height: 1.55; }
  .about-leaf { width: 210px; height: 160px; max-width: 55%; right: -12px; bottom: -4px; opacity: .5; }
}

/* GLOBAL MARKETS responsive refinements */
@media (max-width: 1100px) {
  .global.section-container {
    width: min(100% - 64px, 1760px);
    min-height: 520px;
    padding: 52px 48px;
    gap: 42px;
    grid-template-columns: minmax(0, 1.1fr) minmax(270px, .9fr);
  }
  .global-map { height: 270px; }
  .global-map-art { width: 100%; height: 100%; }
  .global-stats { gap: 34px; }
}
@media (max-width: 720px) {
  .global.section-container {
    width: calc(100% - 36px);
    min-height: 0;
    grid-template-columns: 1fr;
    gap: 38px;
    margin-bottom: 60px;
    padding: 34px 26px 38px;
    border-radius: 28px;
  }
  .global-content .eyebrow { margin-bottom: 18px; }
  .global-content h2 { font-size: clamp(34px, 8vw, 43px); }
  .global-content > p { font-size: 15px; line-height: 1.6; margin-bottom: 24px; }
  .global-map { height: 230px; }
  .global-map-art { width: 100%; height: 100%; }
  .global-stats { gap: 24px; padding: 0; }
  .stat { gap: 18px; }
  .stat-icon { width: 56px; height: 56px; flex-basis: 56px; }
  .stat-icon svg { width: 44px; height: 44px; }
  .stat h3 { font-size: 31px; }
  .stat p { font-size: 19px; }
}

/* CONTACT responsive layout — use only the existing orang.png asset */
@media (max-width: 1100px) {
  .contact-visual { min-height: 560px; }
  .contact-person { width: 100%; height: 100%; max-width: 100%; max-height: 560px; object-fit: contain; object-position: left bottom; }
}
@media (max-width: 820px) {
  .contact-container {
    width: 100%;
    grid-template-columns: 1fr;
    gap: 0;
    padding: 0 28px 44px;
  }
  .contact-visual {
    width: 100%;
    min-height: 0;
    height: auto;
    display: flex;
    justify-content: center;
    overflow: visible;
  }
  .contact-person {
    position: relative;
    width: 100%;
    height: auto;
    max-width: 680px;
    max-height: none;
    object-fit: contain;
    object-position: center bottom;
  }
  .contact-content { max-width: 100%; padding: 34px 0 10px; }
  .contact-content h2 { font-size: clamp(34px, 6vw, 48px); }
  .contact-content > p { font-size: 17px; }
  .contact-services { max-width: 760px; }
}
@media (max-width: 560px) {
  /* Keep the contact section compact and balanced on phones. */
  .contact-container {
    width: 100%;
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding: 0 20px 42px;
  }
  .contact-visual {
    width: 100%;
    height: clamp(250px, 56vw, 300px);
    min-height: 0;
    max-height: 300px;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .contact-person {
    width: 100%;
    height: 100%;
    max-width: 440px;
    max-height: 300px;
    object-fit: contain;
    object-position: center bottom;
  }
  .contact-content { max-width: 100%; padding: 18px 0 0; }
  .contact-content .eyebrow { display: inline-flex; margin-bottom: 15px; padding: 10px 20px; }
  .contact-content h2 {
    margin-bottom: 14px;
    font-size: clamp(30px, 7.2vw, 38px);
    line-height: 1.12;
    letter-spacing: -1px;
  }
  .contact-content > p { margin-bottom: 22px; font-size: 15px; line-height: 1.55; }
  .contact-services { grid-template-columns: minmax(0, 1fr); gap: 12px; margin-bottom: 22px; }
  .contact-service { gap: 13px; font-size: 15px; line-height: 1.2; }
  .contact-service + .contact-service { border-left: 0; padding-left: 0; }
  .contact-service-icon { width: 48px; height: 48px; flex-basis: 48px; }
  .contact-service-icon svg { width: 27px; height: 27px; }
  .contact-actions { width: 100%; flex-direction: column; align-items: stretch; gap: 10px; }
  .contact-btn { width: 100%; min-height: 54px; padding: 0 16px; border-radius: 13px; font-size: 14px; white-space: normal; }
}


/* FINAL PHONE CONTACT LAYOUT — image fills the content width cleanly */
@media (max-width: 560px) {
  .global.section-container {
    margin-bottom: 24px;
  }

  .contact-container {
    width: min(calc(100% - 36px), 480px);
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding: 22px 0 36px;
  }

  .contact-visual {
    display: block;
    width: 100%;
    height: auto;
    min-height: 0;
    max-height: none;
    margin: 0 auto 22px;
    overflow: hidden;
    border-radius: 20px;
    background: linear-gradient(135deg, #ffe4d8 0%, #fff4ed 100%);
  }

  .contact-person {
    display: block;
    width: 100%;
    height: auto;
    max-width: 100%;
    max-height: none;
    object-fit: contain;
    object-position: center;
    border-radius: inherit;
  }

  .contact-content {
    width: 100%;
    max-width: 100%;
    padding: 0;
  }

  .contact-content .eyebrow {
    margin: 0 0 14px;
    padding: 9px 17px;
    font-size: 12px;
  }

  .contact-content h2 {
    margin: 0 0 13px;
    font-size: clamp(29px, 7.4vw, 36px);
    line-height: 1.12;
    letter-spacing: -.9px;
  }

  .contact-content > p {
    max-width: 100%;
    margin: 0 0 21px;
    font-size: 15px;
    line-height: 1.55;
  }

  .contact-services {
    grid-template-columns: minmax(0, 1fr);
    gap: 11px;
    margin: 0 0 22px;
  }

  .contact-service {
    gap: 13px;
    font-size: 15px;
    line-height: 1.25;
  }

  .contact-service + .contact-service {
    padding-left: 0;
    border-left: 0;
  }

  .contact-service-icon {
    width: 46px;
    height: 46px;
    flex-basis: 46px;
  }

  .contact-service-icon svg {
    width: 25px;
    height: 25px;
  }

  .contact-actions {
    display: flex;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  .contact-btn {
    width: 100%;
    min-height: 54px;
    padding: 0 14px;
    border-radius: 12px;
    font-size: 14px;
    white-space: normal;
  }
}


/* MOBILE CONTACT IMAGE — align artwork to the same left edge as the copy */
@media (max-width: 560px) {
  .contact-visual {
    justify-content: flex-start;
    overflow: hidden;
  }

  .contact-person {
    transform: translateX(-12%);
    object-position: left center;
  }
}

`;

const products = [
  {
    id: "01",
    href: "/premium",
    name: "Edible (Premium)",
    grade: "Premium Grade",
    image: "/Gambar/Edible.png",
    description:
      "Premium selected copra intended for edible applications. Carefully selected and prepared to meet the requirements agreed with buyers.",
  },
  {
    id: "02",
    href: "/reguler",
    name: "Reguler",
    grade: "Standard Grade",
    image: "/Gambar/Reguler.png",
    description:
      "Quality Indonesian copra for industrial applications. Consistently processed and prepared according to buyer specifications.",
  },
  {
    id: "03",
    href: "/asalan",
    name: "Asalan",
    grade: "Mixed Grade",
    image: "/Gambar/Asalan.png",
    description:
      "Indonesian mixed-grade copra sourced from local suppliers. Suitable for buyers looking for flexible copra supply options.",
  },
];

type AdvantageIconName = "box" | "globe" | "shield-check" | "leaf";

function AdvantageIcon({ name }: { name: AdvantageIconName }) {
  switch (name) {
    case "box":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m12 3.5 8 4.2v8.6l-8 4.2-8-4.2V7.7l8-4.2Z" />
          <path d="m4.3 7.9 7.7 4.2 7.7-4.2M12 12.1v8.1M8.1 5.6l7.8 4.2" />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3c2.5 2.4 3.8 5.4 3.8 9S14.5 18.6 12 21c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3ZM3.5 9h17M3.5 15h17" />
        </svg>
      );
    case "shield-check":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3 19 6v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6l7-3Z" />
          <path d="m8.5 12 2.3 2.3 4.8-5" />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 3.5C12 3.7 6.6 5.6 4.1 10.1c-1.5 2.7-.3 6 2.6 6.9 2.7.9 5.6-.5 7.3-3.2 1.6-2.5 3.1-6.2 6.5-10.3Z" />
          <path d="M3.5 21c3-5 6.8-8.1 12-10.4" />
        </svg>
      );
  }
}

const advantages: {
  icon: AdvantageIconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "box",
    title: "Reliable Supply",
    description: "Consistent volume and quality.",
  },
  {
    icon: "globe",
    title: "Global Market",
    description: "Supplying partners across multiple countries.",
  },
  {
    icon: "shield-check",
    title: "Quality Controlled",
    description: "Strict selection and quality inspection.",
  },
  {
    icon: "leaf",
    title: "Sustainable Sourcing",
    description: "Working closely with local farmers.",
  },
];

const processes = [
  {
    number: "01",
    title: "Sourcing",
    description: "Selecting copra from trusted local suppliers.",
    image: "/Gambar/sourcing.png",
  },
  {
    number: "02",
    title: "Processing",
    description: "Preparing copra according to buyer requirements.",
    image: "/Gambar/processing.png",
  },
  {
    number: "03",
    title: "Quality Control",
    description: "Checking product quality before shipment.",
    image: "/Gambar/Quality%20Control.png",
  },
  {
    number: "04",
    title: "Packaging",
    description: "Preparing products for international delivery.",
    image: "/Gambar/packaging.png",
  },
  {
    number: "05",
    title: "Export",
    description: "Dispatching packed copra for international delivery.",
    image: "/Gambar/export.png",
  },
];

export default function Home() {
  const processRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Keep the navigation highlight aligned with the section currently in view.
  useEffect(() => {
    const sectionIds = ["home", "about", "products", "process", "contact"];

    const updateActiveSection = () => {
      const activationPoint = Math.min(window.innerHeight * 0.35, 260);
      let currentSection = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationPoint) {
          currentSection = id;
        }
      }

      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection,
      );
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const scrollProcess = (direction: number) => {
    const container = processRef.current;
    const firstCard = container?.querySelector<HTMLElement>(".process-card");
    if (!container || !firstCard) return;

    const gap =
      Number.parseFloat(window.getComputedStyle(container).columnGap) || 18;
    const step = firstCard.getBoundingClientRect().width + gap;
    container.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const initialScrollLeft = useRef(0);

  const handleProcessPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const container = processRef.current;
    if (!container) return;

    isDragging.current = true;
    dragStartX.current = event.clientX;
    initialScrollLeft.current = container.scrollLeft;
    container.classList.add("is-dragging");
    container.setPointerCapture(event.pointerId);
  };

  const handleProcessPointerMove = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (!isDragging.current || !processRef.current) return;
    const distance = event.clientX - dragStartX.current;
    processRef.current.scrollLeft = initialScrollLeft.current - distance;
  };

  const handleProcessPointerEnd = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    const container = processRef.current;
    if (!container || !isDragging.current) return;

    isDragging.current = false;
    container.classList.remove("is-dragging");
    if (container.hasPointerCapture(event.pointerId)) {
      container.releasePointerCapture(event.pointerId);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <style>{siteStyles}</style>
      {/* NAVIGATION */}
      <header className={`navbar ${menuOpen ? "menu-open" : ""}`}>
        <div className="nav-container">
          <a
            href="#home"
            className="logo"
            onClick={closeMenu}
            aria-label="Agro Coco Nusantara home"
          >
            <img
              src="/Gambar/logo.png"
              alt="Agro Coco Nusantara"
              className="logo-image"
              width="272"
              height="69"
            />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <a
              href="#home"
              onClick={closeMenu}
              className={activeSection === "home" ? "active" : undefined}
              aria-current={activeSection === "home" ? "location" : undefined}
            >
              Home
            </a>
            <a
              href="#about"
              onClick={closeMenu}
              className={activeSection === "about" ? "active" : undefined}
              aria-current={activeSection === "about" ? "location" : undefined}
            >
              About Us
            </a>
            <a
              href="#products"
              onClick={closeMenu}
              className={activeSection === "products" ? "active" : undefined}
              aria-current={
                activeSection === "products" ? "location" : undefined
              }
            >
              Products
            </a>
            <a
              href="#process"
              onClick={closeMenu}
              className={activeSection === "process" ? "active" : undefined}
              aria-current={
                activeSection === "process" ? "location" : undefined
              }
            >
              Process
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className={activeSection === "contact" ? "active" : undefined}
              aria-current={
                activeSection === "contact" ? "location" : undefined
              }
            >
              Contact
            </a>
            <a
              href={whatsappUrl}
              className="mobile-nav-cta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              aria-label="Get a quote via WhatsApp"
            >
              Get a Quote
            </a>
          </nav>

          <a
            href={whatsappUrl}
            className="nav-cta"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get a quote via WhatsApp"
          >
            Get a Quote
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="hero section-container">
        <div className="hero-content">
          <span className="eyebrow">INDONESIA COPRA EXPORTER</span>

          <h1>
            Premium Indonesian
            <br />
            Copra for
            <br />
            <span>Global Markets</span>
          </h1>

          <p>
            Sustainably sourced, carefully processed, and reliably supplied from
            Indonesia.
          </p>

          <div className="hero-actions">
            <a href="#products" className="btn btn-primary">
              Explore Our Products
            </a>
            <a href="#process" className="btn btn-outline">
              Watch Our Process
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-decoration" />
          <img
            src="/Gambar/Kopra.png"
            alt="Premium Indonesian coconut"
            className="hero-coconut"
          />
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="section-container">
        <div className="advantages">
          {advantages.map((item) => (
            <div className="advantage" key={item.title}>
              <div className="advantage-icon">
                <AdvantageIcon name={item.icon} />
              </div>
              <div className="advantage-text">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT US */}
      <section id="about" className="about section-container">
        <div className="about-visual">
          <div className="about-circle" />
          <img
            src="/Gambar/AboutUs.png"
            alt="Indonesian copra production"
            className="about-main-image"
          />
        </div>

        <div className="about-content">
          <span className="eyebrow">ABOUT US</span>
          <h2>
            <span>Agro Coco</span> Nusantara
          </h2>
          <h3>Reliable Partner for Indonesian Copra Export</h3>
          <p>
            Agro Coco Nusantara is an Indonesian export company specializing in
            high-quality copra. We work closely with local farmers and
            processing partners to deliver a consistent, sustainable, and
            globally competitive supply.
          </p>
        </div>

        <img
          src="/Gambar/daun.png"
          alt=""
          className="about-leaf"
          aria-hidden="true"
        />
      </section>

      {/* PRODUCTS */}
      <section id="products" className="products section-container">
        <div className="section-heading">
          <span className="eyebrow">OUR PRODUCTS</span>
          <h2>Our Copra Products</h2>
          <p>
            Export-ready coconut derivatives, graded and packed to international
            standards.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <a
              key={product.id}
              href={product.href}
              className="product-card-link"
              aria-label={`Open ${product.name} product details`}
            >
              <article className="product-card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />

                <div className="product-overlay">
                  <span className="product-number">{product.id}</span>

                  <h3>{product.name}</h3>

                  {/* DESCRIPTION: HIDDEN UNTIL HOVER */}
                  <div className="product-extra">
                    <p className="product-description">{product.description}</p>
                    <span className="product-view-details" aria-hidden="true">
                      View Details <span aria-hidden="true">→</span>
                    </span>
                  </div>

                  {/* GRADE STAYS AT THE BOTTOM */}
                  <div className="product-grade">
                    <span className="grade-dot" />
                    {product.grade}
                  </div>
                </div>
              </article>
            </a>
          ))}
        </div>

        <div className="product-note">
          <span>Looking for specific copra specifications?</span>
          <a href="#contact" className="text-link">
            Contact Our Team →
          </a>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="process section-container">
        <div className="process-heading">
          <div>
            <span className="eyebrow">OUR PROCESS</span>
            <h2>
              <span>From Farm</span> to Global Market
            </h2>
            <p>
              A transparent and quality-focused process to ensure the best copra
              for our global partners.
            </p>
          </div>

          <div className="process-controls">
            <button
              onClick={() => scrollProcess(-1)}
              aria-label="Previous process"
            >
              ‹
            </button>
            <button onClick={() => scrollProcess(1)} aria-label="Next process">
              ›
            </button>
          </div>
        </div>

        <div
          className="process-list"
          ref={processRef}
          tabIndex={0}
          aria-label="Copra export process steps. Use the arrow buttons or drag to view all five steps."
          onPointerDown={handleProcessPointerDown}
          onPointerMove={handleProcessPointerMove}
          onPointerUp={handleProcessPointerEnd}
          onPointerCancel={handleProcessPointerEnd}
        >
          {processes.map((item) => (
            <article className="process-card" key={item.number}>
              <img src={item.image} alt={item.title} />
              <div className="process-overlay">
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GLOBAL MARKETS */}
      <section className="global section-container">
        <div className="global-content">
          <span className="eyebrow">GLOBAL MARKETS</span>
          <h2>
            Serving Industries <span>Worldwide</span>
          </h2>
          <p>
            A transparent and quality focused process to ensure the best copra
            for our global partners.
          </p>

          <div className="global-map">
            <div className="global-map-art">
              <img
                src="/Gambar/Peta.png"
                alt="Agro Coco Nusantara global export destinations map"
              />
            </div>
          </div>
        </div>

        <div className="global-stats">
          <div className="stat">
            <div className="stat-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="19" />
                <path d="M5 24h38M24 5c6 6 9 12 9 19s-3 13-9 19c-6-6-9-13-9-19s3-13 9-19Z" />
                <path d="M10 13h28M8 35h32" />
              </svg>
            </div>
            <div>
              <h3>10+</h3>
              <p>Export Destinations</p>
            </div>
          </div>

          <div className="stat">
            <div className="stat-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <path d="m24 5 18 10-18 10L6 15 24 5Z" />
                <path d="M6 15v19l18 10 18-10V15M24 25v19M15 10l18 10" />
              </svg>
            </div>
            <div>
              <h3>50 Tons</h3>
              <p>Monthly Capacity</p>
            </div>
          </div>

          <div className="stat">
            <div className="stat-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <path d="M39 20c0 12-15 24-15 24S9 32 9 20a15 15 0 1 1 30 0Z" />
                <circle cx="24" cy="20" r="5" />
              </svg>
            </div>
            <div>
              <h3>Nganjuk, East Java, Indonesia</h3>
              <p>Location</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="contact-container">
          <div
            className="contact-visual"
            aria-label="Agro Coco Nusantara customer service representative"
          >
            <img
              src="/Gambar/orang.png"
              alt="Agro Coco Nusantara representative speaking with a customer"
              className="contact-person"
            />
          </div>

          <div className="contact-content">
            <span className="eyebrow">LET'S TALK</span>
            <h2>
              <span>Ready to Discuss Your</span>
              <strong>Copra Supply?</strong>
            </h2>
            <p>
              Get in touch with our team for product details, pricing, samples,
              or long-term supply collaboration.
            </p>

            <div className="contact-services">
              <div className="contact-service">
                <span className="contact-service-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
                    <path d="m4.5 7.7 7.5 4.2 7.5-4.2M12 12v8.5" />
                  </svg>
                </span>
                <span>
                  Product
                  <br />
                  Inquiry
                </span>
              </div>
              <div className="contact-service">
                <span className="contact-service-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 3.5h8l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
                    <path d="M14 3.5V8h4M8 12h8M8 16h8" />
                  </svg>
                </span>
                <span>
                  Specification
                  <br />
                  &amp; Quality
                </span>
              </div>
              <div className="contact-service">
                <span className="contact-service-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 14.5h18l-2.3 3.2H5.3L3 14.5Z" />
                    <path d="M7 14.5V9h10v5.5M9 9V6h6v3M2 20c1.4 0 1.4-1 2.8-1s1.4 1 2.8 1 1.4-1 2.8-1 1.4 1 2.8 1 1.4-1 2.8-1 1.4 1 2.8 1 1.4-1 2.8-1" />
                  </svg>
                </span>
                <span>
                  Supply &amp;
                  <br />
                  Export
                </span>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn contact-btn-primary"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.3 11.7a8.3 8.3 0 0 1-12.2 7.4L4 20l1-3.9a8.3 8.3 0 1 1 15.3-4.4Z" />
                  <path d="M9 8.3c.2-.5.5-.5.8-.5h.5c.2 0 .3.1.4.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.3-.1.5.5.9 1.2 1.6 2.1 2.1.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .3-.2 1-.7 1.3-.5.4-1.1.5-1.8.3-1.1-.3-2.3-.9-3.4-2-1.1-1-1.8-2.2-2.1-3.2-.2-.8 0-1.5.5-2Z" />
                </svg>
                Contact Us on WhatsApp
              </a>
              <a
                href="mailto:YOUR_EMAIL@example.com"
                className="contact-btn contact-btn-outline"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2.8" y="4.8" width="18.4" height="14.4" rx="1.8" />
                  <path d="m3.5 6 8.5 7 8.5-7" />
                </svg>
                Contact Us on Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <a
              href="#home"
              className="logo"
              aria-label="Agro Coco Nusantara home"
            >
              <img
                src="/Gambar/logo.png"
                alt="Agro Coco Nusantara"
                className="logo-image"
                width="272"
                height="69"
              />
            </a>
            <p>
              Indonesian copra exporter, committed to delivering high-quality,
              sustainable, and reliable supply to global markets.
            </p>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#products">Products</a>
            <a href="#process">Process</a>
            <a href="#about">Sustainability</a>
          </div>

          <div className="footer-column">
            <h3>Our Products</h3>
            <a href="/premium">Edible (Premium)</a>
            <a href="/reguler">Reguler</a>
            <a href="/asalan">Asalan</a>
          </div>

          <div className="footer-column footer-contact-column">
            <h3>Contact Us</h3>
            <div className="footer-contact-list">
              <a
                className="footer-contact-item"
                href="mailto:agrococonusanara@gmail.com"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 5.5h18v13H3z" />
                  <path d="m3.5 6.5 8.5 7 8.5-7" />
                </svg>
                <span>agrococonusanara@gmail.com</span>
              </a>
              <a
                className="footer-contact-item"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Agro Coco Nusantara on WhatsApp"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.3 11.7a8.3 8.3 0 0 1-12.2 7.4L4 20l1-3.9a8.3 8.3 0 1 1 15.3-4.4Z" />
                  <path d="M9 8.3c.2-.5.5-.5.8-.5h.5c.2 0 .3.1.4.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.3-.1.5.5.9 1.2 1.6 2.1 2.1.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .3-.2 1-.7 1.3-.5.4-1.1.5-1.8.3-1.1-.3-2.3-.9-3.4-2-1.1-1-1.8-2.2-2.1-3.2-.2-.8 0-1.5.5-2Z" />
                </svg>
                <span>+62 857-9237-7222 · WhatsApp</span>
              </a>
              <div className="footer-contact-item">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 10c0 5.2-8 11-8 11S4 15.2 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span>East Java, Indonesia</span>
              </div>
              <div className="footer-socials" aria-label="Social media">
                <span
                  className="footer-social-icon instagram"
                  role="img"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
                    <circle cx="12" cy="12" r="4.1" />
                    <circle
                      cx="17.7"
                      cy="6.6"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <span
                  className="footer-social-icon"
                  role="img"
                  aria-label="TikTok"
                  title="TikTok"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14.1 3h3.1c.2 2.2 1.4 3.8 3.8 4.3v3.1a9 9 0 0 1-3.8-1.3v6.2a6.3 6.3 0 1 1-6.3-6.3c.5 0 1 .1 1.5.2v3.3a3.1 3.1 0 1 0 1.7 2.8V3Zm3.1 0c.4 1.6 1.4 2.6 3.8 3v1.3c-1.8-.3-3.1-1.2-3.8-2.5V3Z" />
                  </svg>
                </span>
                <span
                  className="footer-social-icon facebook"
                  role="img"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.7 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5H17V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V13h2.8v8h3.4Z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Agro Coco Nusantara. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}

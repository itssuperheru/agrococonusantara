type Product = {
  slug: string;
  number: string;
  name: string;
  grade: string;
  image: string;
  shortDescription: string;
  overview: string;
  application: string;
  specifications: { label: string; value: string }[];
};

const product: Product = {
  slug: "reguler",
  number: "02",
  name: "Reguler",
  grade: "Standard Grade",
  image: "/Gambar/Reguler.png",
  shortDescription:
    "Quality Indonesian copra for industrial applications, prepared according to buyer specifications.",
  overview:
    "Quality Indonesian copra for industrial applications. Consistently processed and prepared according to buyer specifications and the requirements agreed for each order.",
  application: "Industrial applications",
  specifications: [
    { label: "Product Grade", value: "Standard Grade" },
    { label: "Moisture Content", value: "8–12% (indicative)" },
    { label: "Oil Content", value: "≥ 55% (indicative)" },
    { label: "Foreign Matter", value: "≤ 5% (indicative)" },
    { label: "Appearance", value: "Cream to light brown" },
    { label: "Packing", value: "By buyer agreement" },
  ],
};

const tradeTerms = [
  { label: "Incoterms", value: "FOB / CIF · subject to destination" },
  { label: "Minimum Order", value: "20 MT · indicative" },
  { label: "Lead Time", value: "2–4 weeks · indicative" },
  { label: "Delivery", value: "Container or bulk shipment" },
  { label: "Payment", value: "T/T or L/C · subject to agreement", wide: true },
];

const whatsappOrderUrl =
  "https://wa.me/6285792377222?text=Hi%20Agro%20Coco%20Nusantara%2C%20I%20want%20order%20copra.";

const styles = String.raw`
:root{--ac-green:#104631;--ac-green-dark:#0b3829;--ac-orange:#f15a24;--ac-peach:#fff0eb;--ac-ink:#202522;--ac-muted:#66716b;--ac-paper:#f5f6f2}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:90px}body{margin:0;background:var(--ac-paper);color:var(--ac-ink);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}img{display:block;max-width:100%}button,input,select,textarea{font:inherit}.copra-page{min-height:100vh;padding:0 0 28px;background:#f1f2ee}.copra-shell{width:min(1320px,calc(100% - 40px));margin:0 auto}.copra-header{position:sticky;top:8px;z-index:40;min-height:76px;padding:10px 24px;display:flex;align-items:center;justify-content:space-between;gap:24px;border-radius:42px;background:rgba(255,255,255,.96);box-shadow:0 5px 22px rgba(0,0,0,.06);backdrop-filter:blur(12px)}.copra-logo{width:174px;flex:0 0 auto}.copra-logo img{width:100%;height:auto;object-fit:contain}.copra-nav{display:flex;align-items:center;gap:26px}.copra-nav a{font-size:13px;font-weight:650;color:#35433a;transition:color .2s}.copra-nav a:hover{color:var(--ac-orange)}.copra-header-cta,.copra-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 21px;border-radius:12px;background:var(--ac-orange);color:#fff;font-size:13px;font-weight:800;box-shadow:0 7px 16px rgba(241,90,36,.15);transition:transform .2s,background .2s}.copra-header-cta:hover,.copra-btn:hover{transform:translateY(-2px);background:#d94d1d}.copra-breadcrumb{display:flex;flex-wrap:wrap;gap:9px;align-items:center;margin:22px 4px 13px;color:#778078;font-size:12px}.copra-breadcrumb a:hover{color:var(--ac-orange)}.copra-back-products{margin-left:auto;display:inline-flex;align-items:center;gap:9px;min-height:40px;padding:0 16px;border:1px solid rgba(241,90,36,.28);border-radius:999px;background:#fff7f2;color:#104631;font-size:12px;font-weight:800;letter-spacing:.1px;white-space:nowrap;box-shadow:0 5px 14px rgba(16,70,49,.05);transition:background .2s ease,color .2s ease,transform .2s ease,box-shadow .2s ease}.copra-back-products span{color:#f15a24;font-size:18px;line-height:1}.copra-back-products:hover{transform:translateY(-2px);background:#f15a24;color:#fff;box-shadow:0 8px 18px rgba(241,90,36,.18)}.copra-back-products:hover span{color:#fff}@media(max-width:560px){.copra-back-products{margin-left:0;min-height:37px;padding:0 13px;font-size:11px}}.copra-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:38px;align-items:center;padding:48px 56px;min-height:420px;border-radius:30px;color:#fff;background:linear-gradient(125deg,#0d4935,#0b3829);overflow:hidden}.copra-kicker{display:inline-flex;padding:9px 16px;border-radius:25px;background:rgba(241,90,36,.18);color:#ff9a70;font-size:11px;font-weight:850;letter-spacing:1px;text-transform:uppercase}.copra-hero h1{margin:20px 0 15px;font-size:clamp(36px,4.2vw,58px);line-height:1.07;letter-spacing:-1.8px}.copra-hero h1 span{color:var(--ac-orange)}.copra-lead{max-width:610px;margin:0;color:rgba(255,255,255,.84);font-size:16px;line-height:1.75}.copra-hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}.copra-btn-outline{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 21px;border:1.5px solid rgba(255,255,255,.75);border-radius:12px;color:#fff;font-size:13px;font-weight:800;transition:background .2s,color .2s}.copra-btn-outline:hover{background:#fff;color:var(--ac-green)}.copra-hero-image{min-height:300px;display:grid;place-items:center;padding:20px;border-radius:25px;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.15),rgba(255,255,255,.025) 68%)}.copra-hero-image img{width:100%;height:320px;object-fit:contain;filter:drop-shadow(0 18px 22px rgba(0,0,0,.16))}.copra-hero-meta{display:flex;gap:10px;flex-wrap:wrap;margin-top:25px}.copra-meta-pill{padding:9px 14px;border-radius:24px;border:1px solid rgba(255,255,255,.19);background:rgba(255,255,255,.08);color:#fff;font-size:12px;font-weight:750}.copra-panel{margin-top:16px;padding:34px;border-radius:25px;background:#fff;box-shadow:0 4px 20px rgba(0,0,0,.025)}.copra-panel-heading{display:flex;align-items:center;gap:12px;margin:0 0 22px;color:#26362d;font-size:22px;font-weight:850}.copra-heading-icon{width:40px;height:40px;display:grid;place-items:center;border-radius:12px;background:#e9f0e9;color:var(--ac-green)}.copra-heading-icon svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.copra-spec-note{margin:-8px 0 15px;color:#858b85;font-size:12px;line-height:1.5}.copra-spec-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:15px;border-left:3px solid #8fa58f;border-radius:14px;background:#f7f8f4}.copra-spec-item{min-height:82px;padding:14px 12px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:1px solid #e8ebe4;border-radius:12px;background:#fff}.copra-spec-item strong{color:var(--ac-green);font-size:16px;line-height:1.25}.copra-spec-item span{margin-top:7px;color:#7a817a;font-size:10px;font-weight:800;letter-spacing:.8px;text-transform:uppercase}.copra-trade{padding:34px}.copra-trade-head{text-align:center;margin-bottom:24px}.copra-trade-head h2{margin:0 0 7px;font-size:26px;color:#232b26}.copra-trade-head p{margin:0;color:#7b837c;font-size:13px}.copra-trade-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.copra-trade-item{position:relative;min-height:78px;padding:16px 19px;overflow:hidden;border-radius:14px;color:#fff;background:linear-gradient(110deg,#104631,#0b3829)}.copra-trade-item:after{content:'';position:absolute;width:95px;height:95px;right:-35px;top:-48px;border-radius:50%;background:rgba(255,255,255,.08)}.copra-trade-item.wide{grid-column:1/-1}.copra-trade-item small{display:block;margin-bottom:7px;color:#f6a581;font-size:10px;font-weight:850;letter-spacing:1px;text-transform:uppercase}.copra-trade-item strong{position:relative;z-index:1;font-size:15px}.copra-cta{margin:34px 0 38px;min-height:245px;padding:48px 30px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-radius:27px;color:#fff;background:radial-gradient(ellipse at 15% 115%,#a3bb72 0,transparent 50%),radial-gradient(ellipse at 88% 0,#799c55 0,transparent 50%),linear-gradient(120deg,#477b62,#1d5546 55%,#829d4d)}.copra-cta h2{margin:0 0 12px;font-size:32px}.copra-cta p{max-width:620px;margin:0 0 25px;color:rgba(255,255,255,.9);font-size:14px;line-height:1.7}.copra-cta a{display:inline-flex;align-items:center;justify-content:center;min-height:52px;margin-top:2px;padding:0 30px;border:1px solid rgba(255,255,255,.28);border-radius:13px;background:var(--ac-orange);color:#fff;font-size:14px;font-weight:850;letter-spacing:.1px;box-shadow:0 9px 22px rgba(88,42,17,.22);transition:transform .2s ease,background .2s ease,box-shadow .2s ease}.copra-cta a:hover{transform:translateY(-3px);background:#d94d1d;box-shadow:0 13px 26px rgba(88,42,17,.28)}.copra-cta a:focus-visible{outline:3px solid #fff;outline-offset:4px}.copra-contact{display:grid;grid-template-columns:.85fr 1.15fr;gap:22px;margin-top:16px}.copra-contact-info{padding:27px;border-radius:19px;color:#fff;background:linear-gradient(140deg,#104631,#0b3829)}.copra-contact-info h3{margin:0 0 17px;font-size:19px}.copra-contact-info p{margin:0 0 17px;color:rgba(255,255,255,.82);font-size:13px;line-height:1.65}.copra-contact-info a{color:#ffb18f;font-weight:750}.copra-contact-form{padding:27px;border-radius:19px;background:#f7f8f3}.copra-contact-form h3{margin:0 0 18px;font-size:19px}.copra-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.copra-field{display:flex;flex-direction:column;gap:7px}.copra-field.full{grid-column:1/-1}.copra-field label{font-size:10px;font-weight:850;color:#465149;letter-spacing:.7px;text-transform:uppercase}.copra-field input,.copra-field textarea,.copra-field select{width:100%;min-height:44px;padding:11px 13px;border:1px solid #dfe4db;border-radius:10px;background:#fff;color:#29342d;font-size:13px;outline:none}.copra-field textarea{min-height:110px;resize:vertical}.copra-field input:focus,.copra-field textarea:focus,.copra-field select:focus{border-color:var(--ac-orange);box-shadow:0 0 0 3px rgba(241,90,36,.12)}.copra-submit{grid-column:1/-1;min-height:47px;border:0;border-radius:25px;background:var(--ac-green);color:#fff;font-size:13px;font-weight:850;cursor:pointer;transition:background .2s}.copra-submit:hover{background:var(--ac-orange)}.copra-footer{margin-top:16px;padding:38px 34px 0;border-radius:25px;color:#fff;background:#0b3829}.copra-footer-grid{display:grid;grid-template-columns:1.3fr .8fr .8fr 1fr;gap:32px;padding-bottom:32px}.copra-footer-brand img{width:190px;height:auto;object-fit:contain;filter:brightness(0) invert(1)}.copra-footer-brand p{max-width:270px;margin:16px 0 0;color:rgba(255,255,255,.7);font-size:12px;line-height:1.7}.copra-footer-column{display:flex;flex-direction:column;align-items:flex-start;gap:11px}.copra-footer-column h3{margin:0 0 7px;font-size:14px}.copra-footer-column a,.copra-footer-column span{color:rgba(255,255,255,.72);font-size:12px}.copra-footer-column a:hover{color:#ff9a70}.copra-footer-bottom{padding:16px 5px;border-top:1px solid rgba(255,255,255,.13);display:flex;justify-content:space-between;gap:15px;color:rgba(255,255,255,.55);font-size:11px}.copra-back-top{display:inline-flex;margin:0 0 0 4px;color:var(--ac-orange);font-weight:800;font-size:12px}
@media(max-width:980px){.copra-header{gap:12px;padding-inline:17px}.copra-nav{gap:12px}.copra-nav a{font-size:11px;padding:8px}.copra-hero{grid-template-columns:1fr 1fr;padding:38px}.copra-hero-image{grid-column:2;grid-row:1}.copra-hero-copy{font-size:14px}.copra-footer-grid{grid-template-columns:1.2fr 1fr 1fr}.copra-footer-grid>div:last-child{grid-column:2/-1}}
@media(max-width:720px){.copra-shell{width:calc(100% - 26px)}.copra-header{min-height:65px;padding:10px 15px;border-radius:19px;flex-wrap:wrap}.copra-logo{width:145px}.copra-nav{order:3;width:100%;justify-content:space-between;gap:3px;overflow:auto}.copra-nav a{font-size:10px;padding:8px 7px}.copra-header-cta{min-height:39px;padding:0 13px;font-size:11px}.copra-breadcrumb{margin-top:17px}.copra-hero{grid-template-columns:1fr;gap:20px;padding:28px 23px;border-radius:22px}.copra-hero h1{font-size:38px}.copra-hero-image{grid-column:auto;grid-row:auto;min-height:230px}.copra-hero-image img{height:245px}.copra-hero-meta{margin-top:18px}.copra-panel{padding:23px 18px;border-radius:20px}.copra-panel-heading{font-size:19px}.copra-spec-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:10px}.copra-spec-item{min-height:76px}.copra-spec-item strong{font-size:13px}.copra-trade{padding:24px 18px}.copra-trade-grid{grid-template-columns:1fr}.copra-trade-item.wide{grid-column:auto}.copra-cta{min-height:215px;margin:26px 0 32px;padding:38px 20px}.copra-cta h2{font-size:25px}.copra-cta p{margin-bottom:22px;font-size:13px}.copra-cta a{width:min(100%,280px);min-height:50px;padding:0 22px;font-size:13px}.copra-contact{grid-template-columns:1fr;gap:12px}.copra-contact-info,.copra-contact-form{padding:21px}.copra-footer{padding:28px 21px 0;border-radius:20px}.copra-footer-grid{grid-template-columns:1fr 1fr;gap:25px 20px}.copra-footer-brand{grid-column:1/-1}.copra-footer-grid>div:last-child{grid-column:1/-1}.copra-footer-bottom{flex-direction:column;line-height:1.5}}
@media(max-width:420px){.copra-form-grid{grid-template-columns:1fr}.copra-field.full,.copra-submit{grid-column:auto}.copra-nav a{font-size:9px}.copra-hero h1{font-size:33px}}

/* NAVBAR — use the same visual system as the Agro Coco homepage */
.navbar{position:sticky;top:0;z-index:100;width:100%;background:rgba(255,255,255,.94);border-bottom:1px solid rgba(16,70,49,.07);backdrop-filter:blur(14px)}
.nav-container{width:min(1240px,calc(100% - 64px));min-height:78px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:30px}
.logo{display:inline-flex;align-items:center;flex:0 0 auto;width:184px}
.logo-image{display:block;width:100%;height:auto;object-fit:contain}
.nav-links{display:flex;align-items:center;justify-content:center;gap:34px}
.nav-links a{position:relative;color:#26342d;font-size:14px;font-weight:600;transition:color .25s ease}
.nav-links a::after{content:'';position:absolute;left:0;bottom:-8px;width:0;height:2px;background:var(--ac-orange);transition:width .25s ease}
.nav-links a:hover,.nav-links a:first-child{color:var(--ac-orange)}
.nav-links a:hover::after{width:100%}
.nav-cta{padding:13px 23px;border-radius:10px;color:#fff;background:var(--ac-orange);font-size:14px;font-weight:700;box-shadow:0 7px 18px rgba(241,90,36,.18);transition:transform .25s ease,box-shadow .25s ease}
.nav-cta:hover{transform:translateY(-3px);box-shadow:0 11px 24px rgba(241,90,36,.27)}
.premium-mobile-nav{display:none;position:relative}
.premium-mobile-nav summary{list-style:none}
.premium-mobile-nav summary::-webkit-details-marker{display:none}
.premium-mobile-nav-links{display:none}

/* FOOTER — same four-column footer, logo sizing, contact icons and socials as homepage */
.footer{width:100%;color:#fff;background:#0b3829}
.footer-container{width:min(1540px,calc(100% - 100px));margin:0 auto;display:grid;grid-template-columns:minmax(360px,1.7fr) minmax(150px,.72fr) minmax(150px,.72fr) minmax(350px,1.45fr);align-items:start;column-gap:58px;row-gap:42px;padding:66px 0 54px}
.footer-brand{min-width:0}
.footer .logo{display:inline-flex;align-items:center;width:302px;max-width:100%;color:#fff}
.footer .logo-image{display:block;width:100%;height:auto;object-fit:contain;filter:brightness(0) invert(1)}
.footer-brand>p{max-width:370px;margin:25px 0 0;color:rgba(255,255,255,.72);font-size:16px;line-height:1.72}
.footer-column{display:flex;flex-direction:column;align-items:flex-start;gap:12px;min-width:0}
.footer-column h3{margin:3px 0 10px;color:#fff;font-size:21px;line-height:1.25;font-weight:800}
.footer-column a,.footer-column p{margin:0;color:rgba(255,255,255,.74);font-size:18px;line-height:1.45;transition:color .2s ease;overflow-wrap:anywhere}
.footer-column a:hover{color:#ff9a70}
.footer-contact-list{display:flex;flex-direction:column;gap:16px;width:100%}
.footer-contact-item{display:flex;align-items:center;gap:15px;min-width:0;color:rgba(255,255,255,.88)!important;font-size:18px!important;line-height:1.45!important;text-decoration:none}
.footer-contact-item svg{flex:0 0 32px;width:32px;height:32px;color:var(--ac-orange);fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.footer-contact-item span{min-width:0}
.footer-socials{display:flex;align-items:center;gap:13px;margin-top:7px}
.footer-social-icon{width:42px;height:42px;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.3);border-radius:50%;color:#fff;background:rgba(255,255,255,.07);transition:color .2s ease,background .2s ease,border-color .2s ease,transform .2s ease}
.footer-social-icon:hover{color:#fff;background:var(--ac-orange);border-color:var(--ac-orange);transform:translateY(-2px)}
.footer-social-icon svg{display:block;width:21px;height:21px;fill:currentColor}
.footer-social-icon.instagram svg{fill:none;stroke:currentColor;stroke-width:1.9}
.footer-social-icon.facebook svg{width:20px;height:20px}
.footer-bottom{padding:18px 20px 22px;border-top:1px solid rgba(255,255,255,.14);color:rgba(255,255,255,.55);text-align:center;font-size:13px}
@media(max-width:1100px){.footer-container{grid-template-columns:minmax(260px,1.25fr) minmax(130px,.8fr) minmax(130px,.8fr);column-gap:36px;width:min(100% - 64px,1000px)}.footer-brand{grid-column:1/-1}.footer-contact-column{grid-column:1/-1}.footer-contact-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.nav-links{gap:20px}}
@media(max-width:720px){.nav-container{width:calc(100% - 36px);min-height:68px;gap:12px}.navbar .logo{width:158px}.nav-cta{display:none}.premium-desktop-nav{display:none}.premium-mobile-nav{display:block;margin-left:auto}.premium-mobile-nav summary{display:block;cursor:pointer;color:var(--ac-green);font-size:26px;line-height:1}.premium-mobile-nav[open] .premium-mobile-nav-links{position:absolute;top:36px;right:0;display:flex;flex-direction:column;align-items:stretch;gap:0;width:min(280px,calc(100vw - 36px));padding:10px 18px 16px;border:1px solid #eee;border-radius:14px;background:#fff;box-shadow:0 12px 20px rgba(0,0,0,.08)}.premium-mobile-nav-links a{padding:13px 4px;color:#26342d;font-size:14px;font-weight:600}.footer-container{width:calc(100% - 40px);grid-template-columns:repeat(2,minmax(0,1fr));gap:30px 24px;padding:42px 0 34px}.footer-brand,.footer-contact-column{grid-column:1/-1}.footer .logo{width:260px}.footer-brand>p{max-width:420px;margin-top:18px;font-size:14px}.footer-column h3{font-size:18px}.footer-column a,.footer-column p,.footer-contact-item{font-size:15px!important}.footer-contact-list{display:flex;gap:13px}.footer-contact-item svg{width:27px;height:27px;flex-basis:27px}.footer-bottom{font-size:11px}}
@media(max-width:420px){.nav-container{width:calc(100% - 28px)}.navbar .logo{width:145px}.footer-container{grid-template-columns:1fr 1fr}.footer .logo{width:235px}}


/* PRODUCT SPECIFICATION HERO — reference-inspired premium copra layout */
.product-spec-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(220px, .62fr) minmax(0, 1.28fr);
  align-items: center;
  gap: clamp(24px, 3vw, 54px);
  min-height: 510px;
  padding: 52px clamp(28px, 3.2vw, 64px);
  overflow: hidden;
  border-radius: 30px;
  color: #fff;
  background: linear-gradient(125deg, #0d4935 0%, #0b3829 100%);
}
.product-spec-copy { min-width: 0; }
.product-spec-kicker {
  display: inline-block;
  margin-bottom: 27px;
  color: rgba(255,255,255,.77);
  font-size: 12px;
  font-weight: 850;
  letter-spacing: 2.2px;
  text-transform: uppercase;
}
.product-spec-copy h1 {
  margin: 0 0 23px;
  color: #fff;
  font-size: clamp(39px, 3.8vw, 64px);
  font-weight: 850;
  line-height: 1.08;
  letter-spacing: -1.8px;
}
.product-spec-copy p {
  max-width: 570px;
  margin: 0;
  color: rgba(255,255,255,.88);
  font-size: clamp(15px, 1.15vw, 18px);
  line-height: 1.75;
}
.product-spec-visual {
  min-width: 0;
  min-height: 390px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.product-spec-visual img {
  display: block;
  width: 100%;
  max-width: 350px;
  height: 420px;
  object-fit: contain;
  object-position: center;
  filter: drop-shadow(0 20px 24px rgba(35, 8, 8, .2));
}
.product-spec-details {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.product-spec-detail {
  padding: 22px 0 20px;
  border-bottom: 1px solid rgba(255,255,255,.24);
}
.product-spec-detail:first-child { padding-top: 0; }
.product-spec-detail strong {
  display: block;
  color: #fff;
  font-size: clamp(29px, 2.7vw, 46px);
  font-weight: 850;
  line-height: 1.08;
  letter-spacing: -1px;
  overflow-wrap: anywhere;
}
.product-spec-detail span {
  display: block;
  margin-top: 9px;
  color: rgba(255,255,255,.75);
  font-size: 11px;
  font-weight: 850;
  letter-spacing: 1.35px;
  line-height: 1.4;
}
.product-spec-disclaimer {
  max-width: 470px;
  margin: 19px 0 0 auto;
  color: rgba(255,255,255,.62);
  font-size: 11px;
  font-style: italic;
  line-height: 1.65;
  text-align: right;
}
@media (max-width: 1050px) {
  .product-spec-hero {
    grid-template-columns: minmax(0, 1fr) minmax(220px, .72fr);
    gap: 24px 34px;
    padding: 44px 40px;
  }
  .product-spec-visual { grid-column: 2; grid-row: 1; min-height: 340px; }
  .product-spec-visual img { height: 360px; }
  .product-spec-details {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
    align-items: start;
  }
  .product-spec-detail { padding: 17px 0; }
  .product-spec-detail:first-child { padding-top: 17px; }
  .product-spec-detail strong { font-size: clamp(24px, 3vw, 34px); }
  .product-spec-disclaimer { grid-column: 1 / -1; max-width: none; margin: 0; text-align: left; }
}
@media (max-width: 720px) {
  .product-spec-hero {
    grid-template-columns: 1fr;
    gap: 20px;
    min-height: 0;
    padding: 32px 25px 28px;
    border-radius: 22px;
  }
  .product-spec-kicker { margin-bottom: 18px; font-size: 10px; }
  .product-spec-copy h1 { margin-bottom: 15px; font-size: clamp(36px, 9vw, 48px); }
  .product-spec-copy p { font-size: 14px; line-height: 1.65; }
  .product-spec-visual { grid-column: auto; grid-row: auto; min-height: 230px; }
  .product-spec-visual img { width: 100%; height: 260px; max-width: 320px; }
  .product-spec-details { grid-column: auto; display: flex; gap: 0; }
  .product-spec-detail, .product-spec-detail:first-child { padding: 17px 0; }
  .product-spec-detail strong { font-size: clamp(27px, 7vw, 36px); }
  .product-spec-detail span { font-size: 10px; }
  .product-spec-disclaimer { margin: 15px 0 0; font-size: 10px; text-align: left; }
}

/* DISTINCT AGRO COCO PRESENTATION: editorial specification list + trade ledger */
.copra-spec-section {
  margin-top: 18px;
  padding: clamp(28px, 4.2vw, 54px);
  display: grid;
  grid-template-columns: minmax(220px, .72fr) minmax(0, 1.5fr);
  align-items: start;
  gap: clamp(28px, 5vw, 68px);
  border: 1px solid rgba(16, 70, 49, .08);
  border-radius: 28px;
  background: #fff;
  box-shadow: 0 8px 30px rgba(16, 70, 49, .035);
}
.copra-spec-intro {
  align-self: stretch;
  padding: 8px 0 8px 22px;
  border-left: 4px solid var(--ac-orange);
}
.copra-section-kicker {
  display: inline-block;
  margin-bottom: 16px;
  color: var(--ac-orange);
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 1.5px;
  line-height: 1.4;
}
.copra-spec-intro h2,
.copra-trade-intro h2 {
  margin: 0 0 14px;
  color: var(--ac-green);
  font-size: clamp(25px, 2.3vw, 34px);
  font-weight: 850;
  letter-spacing: -.8px;
  line-height: 1.12;
}
.copra-spec-intro > p:not(.copra-spec-note) {
  max-width: 300px;
  margin: 0;
  color: #5f6d64;
  font-size: 14px;
  line-height: 1.7;
}
.copra-spec-intro .copra-spec-note {
  max-width: 320px;
  margin: 22px 0 0;
  color: #89918a;
  font-size: 11px;
  line-height: 1.65;
}
.copra-spec-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: clamp(18px, 3vw, 40px);
}
.copra-spec-row {
  min-width: 0;
  min-height: 94px;
  padding: 18px 2px;
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr);
  grid-template-rows: auto auto;
  align-content: center;
  column-gap: 12px;
  border-bottom: 1px solid #e5ebe4;
}
.copra-spec-row:nth-last-child(-n + 2) { border-bottom: 0; }
.copra-spec-index {
  grid-row: 1 / 3;
  align-self: center;
  color: var(--ac-orange);
  font-size: 12px;
  font-weight: 900;
  letter-spacing: .5px;
}
.copra-spec-label {
  margin-bottom: 6px;
  color: #7e8981;
  font-size: 10px;
  font-weight: 850;
  letter-spacing: .9px;
  line-height: 1.35;
  text-transform: uppercase;
}
.copra-spec-row strong {
  color: var(--ac-green);
  font-size: 16px;
  font-weight: 800;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.copra-trade-section {
  margin-top: 18px;
  padding: clamp(25px, 3.5vw, 44px);
  display: grid;
  grid-template-columns: minmax(230px, .72fr) minmax(0, 1.45fr);
  align-items: stretch;
  gap: clamp(24px, 4vw, 56px);
  border-radius: 28px;
  background: #eaf1e9;
  border: 1px solid rgba(16, 70, 49, .07);
}
.copra-trade-intro {
  padding: 30px 28px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  border-radius: 20px;
  color: #fff;
  background: var(--ac-green);
}
.copra-trade-intro .copra-section-kicker { color: #ffb18f; }
.copra-trade-intro h2 { color: #fff; font-size: clamp(24px, 2.1vw, 31px); }
.copra-trade-intro > p {
  margin: 0;
  color: rgba(255,255,255,.82);
  font-size: 13px;
  line-height: 1.7;
}
.copra-trade-note {
  display: block;
  margin-top: 24px;
  padding-top: 17px;
  border-top: 1px solid rgba(255,255,255,.2);
  color: rgba(255,255,255,.65);
  font-size: 10px;
  line-height: 1.65;
}
.copra-trade-list {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.copra-trade-row {
  min-width: 0;
  min-height: 70px;
  padding: 15px 4px;
  display: grid;
  grid-template-columns: 38px minmax(118px, .72fr) minmax(0, 1.5fr);
  align-items: center;
  gap: 14px;
  border-bottom: 1px solid rgba(16, 70, 49, .15);
}
.copra-trade-row:last-child { border-bottom: 0; }
.copra-trade-index {
  width: 30px;
  height: 30px;
  display: inline-grid;
  place-items: center;
  border-radius: 50%;
  color: var(--ac-orange);
  background: #fff;
  font-size: 10px;
  font-weight: 900;
}
.copra-trade-label {
  color: #758279;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 1px;
  line-height: 1.4;
  text-transform: uppercase;
}
.copra-trade-row strong {
  color: var(--ac-green-dark);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
@media (max-width: 900px) {
  .copra-spec-section { grid-template-columns: 1fr; gap: 24px; }
  .copra-spec-intro { max-width: 620px; }
  .copra-spec-intro > p:not(.copra-spec-note),
  .copra-spec-intro .copra-spec-note { max-width: 620px; }
  .copra-trade-section { grid-template-columns: 1fr; gap: 22px; }
  .copra-trade-intro { padding: 26px; }
}
@media (max-width: 600px) {
  .copra-spec-section,
  .copra-trade-section { padding: 23px 18px; border-radius: 21px; }
  .copra-spec-list { grid-template-columns: 1fr; }
  .copra-spec-row { min-height: 78px; border-bottom: 1px solid #e5ebe4 !important; }
  .copra-spec-row:last-child { border-bottom: 0 !important; }
  .copra-trade-row {
    grid-template-columns: 34px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 15px 0;
  }
  .copra-trade-index { grid-row: 1 / 3; }
  .copra-trade-label { align-self: end; }
  .copra-trade-row strong { grid-column: 2; font-size: 13px; }
}


/* PREMIUM COPRA — expressive quality dashboard (distinct Agro Coco visual identity) */
.premium-spec-section {
  position: relative;
  isolation: isolate;
  margin-top: 22px;
  padding: clamp(28px, 4.2vw, 58px);
  overflow: hidden;
  border: 1px solid rgba(16,70,49,.07);
  border-radius: 30px;
  background: linear-gradient(135deg, #ffffff 0%, #fbfcf8 58%, #f3f7ef 100%);
  box-shadow: 0 16px 42px rgba(16,70,49,.055);
}
.premium-spec-section::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: -118px;
  right: -80px;
  width: 300px;
  height: 300px;
  border: 1px solid rgba(241,90,36,.13);
  border-radius: 50%;
  box-shadow: 0 0 0 26px rgba(241,90,36,.025), 0 0 0 54px rgba(241,90,36,.018);
}
.premium-spec-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 25px;
  margin-bottom: 31px;
}
.premium-spec-heading-copy { max-width: 700px; }
.premium-section-kicker {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 15px;
  color: var(--ac-orange);
  font-size: 10px;
  font-weight: 950;
  letter-spacing: 1.65px;
  line-height: 1.3;
}
.premium-section-kicker b {
  display: inline-grid;
  width: 25px;
  height: 25px;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: var(--ac-orange);
  font-size: 10px;
  letter-spacing: 0;
}
.premium-spec-heading h2 {
  margin: 0 0 10px;
  color: var(--ac-green);
  font-size: clamp(29px, 3vw, 43px);
  font-weight: 900;
  letter-spacing: -1.35px;
  line-height: 1.08;
}
.premium-spec-heading p {
  max-width: 570px;
  margin: 0;
  color: #66746b;
  font-size: 15px;
  line-height: 1.65;
}
.premium-grade-stamp {
  min-width: 152px;
  padding: 15px 19px 14px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  border: 1px solid rgba(16,70,49,.12);
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 8px 20px rgba(16,70,49,.06);
}
.premium-grade-stamp span,
.premium-grade-stamp small {
  color: #829087;
  font-size: 9px;
  font-weight: 900;
  letter-spacing: 1.3px;
}
.premium-grade-stamp strong {
  color: var(--ac-orange);
  font-size: 35px;
  font-weight: 950;
  line-height: 1.05;
}
.premium-metric-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0,1fr));
  gap: 15px;
}
.premium-metric-card {
  position: relative;
  min-width: 0;
  min-height: 208px;
  padding: 22px 22px 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  overflow: hidden;
  border: 1px solid #e7ece5;
  border-radius: 21px;
  background: #fff;
  box-shadow: 0 9px 22px rgba(16,70,49,.045);
  transition: transform .25s ease, box-shadow .25s ease;
}
.premium-metric-card::after {
  content: "";
  position: absolute;
  right: -36px;
  bottom: -61px;
  width: 150px;
  height: 150px;
  border: 1px solid rgba(16,70,49,.10);
  border-radius: 50%;
  box-shadow: 0 0 0 17px rgba(16,70,49,.025);
  pointer-events: none;
}
.premium-metric-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 16px 30px rgba(16,70,49,.10);
}
.premium-metric-card-2 {
  color: #fff;
  border-color: transparent;
  background: linear-gradient(145deg, #14583e 0%, #0b3829 100%);
}
.premium-metric-card-2::after { border-color: rgba(255,255,255,.2); box-shadow: 0 0 0 17px rgba(255,255,255,.035); }
.premium-metric-card-3 { background: linear-gradient(145deg, #fff8f3 0%, #fff 100%); border-color: #f4ddd1; }
.premium-metric-topline {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.premium-metric-index {
  display: inline-grid;
  width: 31px;
  height: 31px;
  place-items: center;
  border-radius: 10px;
  color: var(--ac-orange);
  background: #fff0e9;
  font-size: 11px;
  font-weight: 950;
}
.premium-metric-card-2 .premium-metric-index { color: var(--ac-green); background: #fff; }
.premium-metric-caption {
  color: #8b968e;
  font-size: 9px;
  font-weight: 900;
  letter-spacing: 1.2px;
}
.premium-metric-card-2 .premium-metric-caption { color: rgba(255,255,255,.66); }
.premium-metric-label {
  margin: 20px 0 3px;
  color: #718077;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 1.15px;
  text-transform: uppercase;
}
.premium-metric-card-2 .premium-metric-label { color: rgba(255,255,255,.72); }
.premium-metric-card strong {
  position: relative;
  z-index: 1;
  color: var(--ac-green);
  font-size: clamp(27px, 3vw, 42px);
  font-weight: 950;
  line-height: 1.06;
  letter-spacing: -1.1px;
  overflow-wrap: anywhere;
}
.premium-metric-card-2 strong { color: #fff; }
.premium-metric-foot {
  position: relative;
  z-index: 1;
  margin-top: 13px;
  color: #99a39c;
  font-size: 10px;
  line-height: 1.4;
}
.premium-metric-card-2 .premium-metric-foot { color: rgba(255,255,255,.62); }
.premium-attribute-strip {
  margin-top: 17px;
  padding: 19px 22px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0,1fr));
  gap: 20px;
  border-radius: 17px;
  background: #edf3ec;
}
.premium-attribute {
  min-width: 0;
  display: flex;
  align-items: flex-start;
  gap: 11px;
}
.premium-attribute + .premium-attribute { border-left: 1px solid rgba(16,70,49,.14); padding-left: 20px; }
.premium-attribute-dot {
  flex: 0 0 8px;
  width: 8px;
  height: 8px;
  margin-top: 5px;
  border-radius: 50%;
  background: var(--ac-orange);
  box-shadow: 0 0 0 4px rgba(241,90,36,.10);
}
.premium-attribute div { min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.premium-attribute div span {
  color: #829087;
  font-size: 9px;
  font-weight: 900;
  letter-spacing: 1px;
  text-transform: uppercase;
}
.premium-attribute div strong { color: var(--ac-green); font-size: 13px; line-height: 1.4; overflow-wrap: anywhere; }
.premium-spec-disclaimer {
  margin: 17px 0 0;
  color: #7f8982;
  font-size: 10px;
  line-height: 1.6;
}

.premium-trade-section {
  position: relative;
  margin-top: 22px;
  padding: clamp(28px, 3.8vw, 50px);
  display: grid;
  grid-template-columns: minmax(250px, .76fr) minmax(0, 1.5fr);
  align-items: stretch;
  gap: clamp(28px, 4vw, 60px);
  overflow: hidden;
  border-radius: 30px;
  color: #fff;
  background: linear-gradient(120deg, #0d4935 0%, #0b3829 72%, #104631 100%);
  box-shadow: 0 16px 36px rgba(11,56,41,.12);
}
.premium-trade-intro {
  position: relative;
  min-width: 0;
  padding: 15px 18px 15px 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  overflow: hidden;
}
.premium-section-kicker-light { color: #ffb18f; }
.premium-section-kicker-light b { color: var(--ac-green); background: #ffb18f; }
.premium-trade-intro h2 {
  position: relative;
  z-index: 1;
  margin: 0 0 17px;
  color: #fff;
  font-size: clamp(30px, 3.1vw, 44px);
  font-weight: 950;
  line-height: 1.08;
  letter-spacing: -1.4px;
}
.premium-trade-intro h2 em { color: #ff9a70; font-style: normal; }
.premium-trade-intro > p {
  position: relative;
  z-index: 1;
  max-width: 350px;
  margin: 0;
  color: rgba(255,255,255,.78);
  font-size: 14px;
  line-height: 1.75;
}
.premium-trade-note {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  gap: 11px;
  max-width: 360px;
  margin-top: 28px;
  padding-top: 18px;
  border-top: 1px solid rgba(255,255,255,.18);
  color: rgba(255,255,255,.59);
  font-size: 10px;
  line-height: 1.6;
}
.premium-note-line { flex: 0 0 22px; height: 2px; margin-top: 6px; background: var(--ac-orange); }
.premium-trade-watermark {
  position: absolute;
  right: -12px;
  bottom: -60px;
  color: rgba(255,255,255,.045);
  font-size: clamp(130px, 16vw, 220px);
  font-weight: 950;
  line-height: 1;
  letter-spacing: -12px;
  pointer-events: none;
}
.premium-trade-list {
  position: relative;
  z-index: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.premium-trade-row {
  min-width: 0;
  min-height: 76px;
  padding: 15px 10px;
  display: grid;
  grid-template-columns: 42px minmax(110px, .72fr) minmax(0, 1.5fr) 20px;
  align-items: center;
  gap: 14px;
  border-bottom: 1px solid rgba(255,255,255,.17);
  transition: background .2s ease, padding .2s ease;
}
.premium-trade-row:last-child { border-bottom: 0; }
.premium-trade-row:hover { padding-left: 16px; background: rgba(255,255,255,.055); }
.premium-trade-index {
  display: inline-grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border: 1px solid rgba(255,154,112,.65);
  border-radius: 11px;
  color: #ffb18f;
  background: rgba(241,90,36,.12);
  font-size: 10px;
  font-weight: 950;
}
.premium-trade-label {
  color: rgba(255,255,255,.61);
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 1.05px;
  line-height: 1.4;
  text-transform: uppercase;
}
.premium-trade-row strong {
  color: #fff;
  font-size: 15px;
  font-weight: 800;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.premium-trade-arrow { color: #ff9a70; font-size: 18px; font-weight: 700; opacity: .8; }

@media (max-width: 900px) {
  .premium-spec-heading { align-items: flex-start; }
  .premium-spec-section { padding: 34px; }
  .premium-trade-section { grid-template-columns: 1fr; gap: 20px; }
  .premium-trade-intro { padding: 0 0 24px; border-bottom: 1px solid rgba(255,255,255,.18); }
  .premium-trade-intro > p { max-width: 640px; }
  .premium-trade-note { max-width: 640px; margin-top: 18px; }
}
@media (max-width: 650px) {
  .premium-spec-section { padding: 25px 19px; border-radius: 22px; }
  .premium-spec-heading { flex-direction: column; align-items: flex-start; gap: 17px; margin-bottom: 23px; }
  .premium-spec-heading h2 { font-size: 31px; }
  .premium-grade-stamp { min-width: 135px; padding: 11px 14px; }
  .premium-grade-stamp strong { font-size: 29px; }
  .premium-metric-grid { grid-template-columns: 1fr; gap: 11px; }
  .premium-metric-card { min-height: 172px; padding: 19px; }
  .premium-metric-card strong { font-size: 35px; }
  .premium-attribute-strip { grid-template-columns: 1fr; gap: 13px; padding: 17px; }
  .premium-attribute + .premium-attribute { border-left: 0; border-top: 1px solid rgba(16,70,49,.13); padding: 13px 0 0; }
  .premium-trade-section { margin-top: 16px; padding: 25px 19px; border-radius: 22px; }
  .premium-trade-intro h2 { font-size: 32px; }
  .premium-trade-row { grid-template-columns: 36px minmax(0,1fr) 18px; gap: 8px 10px; padding: 14px 2px; }
  .premium-trade-index { grid-row: 1 / 3; width: 29px; height: 29px; }
  .premium-trade-label { align-self: end; }
  .premium-trade-row strong { grid-column: 2; font-size: 13px; }
  .premium-trade-arrow { grid-column: 3; grid-row: 1 / 3; }
}


`;

export const metadata = {
  title: "Reguler Copra | Agro Coco Nusantara",
  description:
    "Standard-grade Indonesian copra for industrial applications. Contact Agro Coco Nusantara for specifications and quotation.",
};

export default function RegulerProductPage() {
  return (
    <div className="copra-page">
      <style>{styles}</style>
      <header className="navbar">
        <div className="nav-container">
          <a
            href="/#home"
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

          <nav
            className="nav-links premium-desktop-nav"
            aria-label="Main navigation"
          >
            <a href="/#home">Home</a>
            <a href="/#about">About Us</a>
            <a href="/#products">Products</a>
            <a href="/#process">Process</a>
            <a href="/#contact">Contact</a>
          </nav>

          <details className="premium-mobile-nav">
            <summary className="menu-toggle" aria-label="Toggle navigation">
              ☰
            </summary>
            <nav
              className="premium-mobile-nav-links"
              aria-label="Mobile navigation"
            >
              <a href="/#home">Home</a>
              <a href="/#about">About Us</a>
              <a href="/#products">Products</a>
              <a href="/#process">Process</a>
              <a href="/#contact">Contact</a>
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get a Quote
              </a>
            </nav>
          </details>

          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
          >
            Get a Quote
          </a>
        </div>
      </header>

      <div className="copra-shell">
        <div className="copra-breadcrumb">
          <a href="/#home">Home</a>
          <span>/</span>
          <a href="/#products">Products</a>
          <span>/</span>
          <strong>{product.name}</strong>
          <a
            className="copra-back-products"
            href="/#products"
            aria-label="Back to products"
          >
            <span aria-hidden="true">←</span>
            Back to Products
          </a>
        </div>

        <main>
          <section className="product-spec-hero" id="overview">
            <div className="product-spec-copy">
              <span className="product-spec-kicker">PRODUCT SPECIFICATION</span>
              <h1>
                Reguler
                <br />
                Copra
              </h1>
              <p>
                Quality Indonesian copra for industrial applications.
                Consistently processed and prepared according to buyer
                specifications, with final quality details confirmed for each
                batch before order confirmation.
              </p>
            </div>

            <div className="product-spec-visual">
              <img src={product.image} alt="Regular grade Indonesian copra" />
            </div>

            <div
              className="product-spec-details"
              aria-label="Regular copra highlights"
            >
              <div className="product-spec-detail">
                <strong>8–12%</strong>
                <span>MOISTURE CONTENT*</span>
              </div>
              <div className="product-spec-detail">
                <strong>≥ 55%</strong>
                <span>OIL CONTENT*</span>
              </div>
              <div className="product-spec-detail">
                <strong>≤ 5%</strong>
                <span>FOREIGN MATTER*</span>
              </div>
              <p className="product-spec-disclaimer">
                *Indicative sample targets for layout purposes only. Actual
                product specifications must be verified against the relevant
                batch COA and agreed with the buyer before order confirmation.
              </p>
            </div>
          </section>

          <section className="premium-spec-section" id="specifications">
            <div className="premium-spec-heading">
              <div className="premium-spec-heading-copy">
                <span className="premium-section-kicker">
                  QUALITY PROFILE <b>02</b>
                </span>
                <h2>Standard Quality at a Glance</h2>
                <p>
                  Key characteristics of our Reguler copra for industrial
                  applications.
                </p>
              </div>
              <div
                className="premium-grade-stamp"
                aria-label="Product 02, Standard Grade"
              >
                <span>PRODUCT</span>
                <strong>02</strong>
                <small>STANDARD GRADE</small>
              </div>
            </div>

            <div className="premium-metric-grid">
              {product.specifications
                .filter((item) =>
                  [
                    "Moisture Content",
                    "Oil Content",
                    "Foreign Matter",
                  ].includes(item.label),
                )
                .map((item, index) => (
                  <article
                    className={`premium-metric-card premium-metric-card-${index + 1}`}
                    key={item.label}
                  >
                    <div className="premium-metric-topline">
                      <span className="premium-metric-index">0{index + 1}</span>
                      <span className="premium-metric-caption">
                        QUALITY INDICATOR
                      </span>
                    </div>
                    <span className="premium-metric-label">{item.label}</span>
                    <strong>{item.value.replace(" (indicative)", "")}</strong>
                    <span className="premium-metric-foot">
                      Indicative target · confirm per batch
                    </span>
                  </article>
                ))}
            </div>

            <div className="premium-attribute-strip">
              {product.specifications
                .filter(
                  (item) =>
                    ![
                      "Moisture Content",
                      "Oil Content",
                      "Foreign Matter",
                    ].includes(item.label),
                )
                .map((item) => (
                  <div className="premium-attribute" key={item.label}>
                    <span className="premium-attribute-dot" />
                    <div>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  </div>
                ))}
            </div>

            <p className="premium-spec-disclaimer">
              Moisture, oil content, and foreign matter figures are illustrative
              targets only. Confirm the actual batch specification against the
              latest COA before order confirmation.
            </p>
          </section>

          <section className="premium-trade-section" id="trade-terms">
            <div className="premium-trade-intro">
              <span className="premium-section-kicker premium-section-kicker-light">
                COMMERCIAL GUIDE <b>02</b>
              </span>
              <h2>
                Trade Terms,
                <br />
                <em>Made Clear.</em>
              </h2>
              <p>
                Commercial arrangements can be aligned with the buyer’s
                destination, volume, and delivery requirements.
              </p>
              <div className="premium-trade-note">
                <span className="premium-note-line" />
                <span>
                  Final details are confirmed in the official quotation and
                  sales agreement.
                </span>
              </div>
              <span className="premium-trade-watermark" aria-hidden="true">
                02
              </span>
            </div>

            <div className="premium-trade-list">
              {tradeTerms.map((item, index) => (
                <div className="premium-trade-row" key={item.label}>
                  <span className="premium-trade-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="premium-trade-label">{item.label}</span>
                  <strong>{item.value}</strong>
                  <span className="premium-trade-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="copra-cta">
            <h2>Ready to Order?</h2>
            <p>
              Contact our team to discuss product specifications, pricing,
              samples, and supply arrangements.
            </p>
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request a Quote
            </a>
          </section>
        </main>
      </div>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <a
              href="/#home"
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
            <a href="/#home">Home</a>
            <a href="/#about">About Us</a>
            <a href="/#products">Products</a>
            <a href="/#process">Process</a>
            <a href="/#about">Sustainability</a>
          </div>

          <div className="footer-column">
            <h3>Our Products</h3>
            <a href="/premium">Edible (Premium)</a>
            <a href="/reguler">Reguler</a>
            <a href="/#products">Asalan</a>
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
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3.5 4.8 4.7c-1.1.6-1.5 2-.9 3.2 2.5 5.1 6.6 9.2 11.7 11.7 1.2.6 2.6.2 3.2-.9l1.2-2.2-4.4-2.5-1.7 1.8a14 14 0 0 1-5.7-5.7l1.8-1.7L7 3.5Z" />
                </svg>
                <span>+62 86-5656-9565</span>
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
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import ServiceModelViewer from "@/components/service-model-viewer";
import { assetPath } from "@/lib/site-paths";

export const metadata: Metadata = {
  title: "Services | Jahoush Builders",
  description:
    "Construction, property development, rentals, re-sales, and project delivery services from Jahoush Builders in Cyprus.",
};

const serviceLanes = [
  {
    number: "01",
    title: "Construction",
    kicker: "Build execution",
    body: "General construction for residential and commercial projects, with site coordination, engineering control, subcontractor alignment, material movement, and quality-led handover.",
    proof: "Useful for new builds, active sites, structural work, and complete construction delivery.",
    items: ["Site coordination", "Procurement control", "Quality checks", "Handover discipline"],
  },
  {
    number: "02",
    title: "Property Development",
    kicker: "Value planning",
    body: "Development work shaped around location, feasibility, construction method, long-term value, buyer expectations, and controlled delivery from brief to completion.",
    proof: "Useful for residential developments, mixed-use opportunities, feasibility reviews, and owner-led projects.",
    items: ["Feasibility", "Design alignment", "Budget route", "Delivery planning"],
  },
  {
    number: "03",
    title: "Rentals and Re-sales",
    kicker: "Market route",
    body: "A practical route for prospects who need availability, pricing, specifications, viewing support, and direct company guidance before they make the next decision.",
    proof: "Useful for available units, resale questions, rental enquiries, brochure requests, and buyer qualification.",
    items: ["Availability", "Pricing", "Specifications", "Viewing route"],
  },
];

const deliverySteps = [
  "Brief",
  "Site review",
  "Engineering",
  "Procurement",
  "Build control",
  "Handover",
];

const requestItems = [
  "Project location",
  "Project type",
  "Scope of work",
  "Timeline",
  "Budget range if available",
  "Drawings or brochure request",
];

const servicesPageStyles = `
.services-route{background:radial-gradient(circle at 18% 8%,color-mix(in oklch,var(--color-gold) 24%,transparent),transparent 32rem),radial-gradient(circle at 84% 18%,color-mix(in oklch,var(--color-gold) 18%,transparent),transparent 24rem),radial-gradient(circle at 12% 44%,color-mix(in oklch,var(--color-steel) 12%,transparent),transparent 30rem),var(--color-paper);color:var(--color-ink);isolation:isolate;min-height:100dvh;overflow-x:clip;position:relative}
.services-route a{text-decoration:none}
.services-route>section{position:relative;z-index:1}
.services-construction-motion{opacity:.34;z-index:0}
.services-hero,.services-model-section,.services-matrix,.services-process,.services-brief-cta{padding-inline:var(--space-page)}
.services-model-section,.services-matrix,.services-process,.services-brief-cta{scroll-margin-top:86px}
.services-hero{align-items:stretch;display:grid;gap:clamp(26px,4vw,58px);grid-template-columns:minmax(0,1.02fr) minmax(420px,.98fr);min-height:min(860px,calc(100dvh - 40px));padding-block:clamp(116px,13dvh,160px) clamp(42px,7dvh,82px);position:relative}
.services-hero:before{background:linear-gradient(90deg,color-mix(in oklch,var(--color-gold) 38%,transparent) 1px,transparent 1px),linear-gradient(0deg,color-mix(in oklch,var(--color-ink) 5%,transparent) 1px,transparent 1px);background-size:76px 76px;content:"";inset:0;opacity:.4;pointer-events:none;position:absolute}
.services-hero-copy,.services-hero-panel{position:relative;z-index:1}
.services-hero-copy{align-content:center;display:grid;gap:clamp(18px,2.6vw,30px)}
.services-route .eyebrow{color:var(--color-gold);font-size:.82rem;font-weight:900;letter-spacing:.14em;text-transform:uppercase}
.services-hero h1{font-size:clamp(3.2rem,6.2vw,7.6rem);line-height:.9;margin:0;max-width:15ch}
.services-hero-copy>p{color:color-mix(in oklch,var(--color-ink) 62%,transparent);font-size:clamp(1.05rem,1.25vw,1.3rem);line-height:1.72;margin:0;max-width:58ch}
.services-hero-actions{display:flex;flex-wrap:wrap;gap:10px}
.services-hero-actions a,.services-brief-cta a{align-items:center;border:1px solid color-mix(in oklch,var(--color-gold) 44%,transparent);display:inline-flex;font-size:.78rem;font-weight:950;justify-content:center;letter-spacing:.12em;min-height:52px;padding:0 18px;text-transform:uppercase;transition:transform var(--duration-fast) var(--ease-out-quart),box-shadow var(--duration-fast) var(--ease-out-quart),background var(--duration-fast) var(--ease-out-quart)}
.services-hero-actions a:first-child,.services-brief-cta a:first-child{background:linear-gradient(135deg,var(--color-gold),var(--color-copper));box-shadow:0 16px 44px color-mix(in oklch,var(--color-gold) 24%,transparent);color:var(--color-ink)}
.services-hero-actions a:last-child,.services-brief-cta a:last-child{background:color-mix(in oklch,var(--color-paper) 74%,transparent);color:var(--color-ink)}
.services-hero-actions a:hover,.services-brief-cta a:hover{box-shadow:0 18px 54px color-mix(in oklch,var(--color-deep) 15%,transparent);transform:translateY(-3px)}
.services-hero-stats{display:grid;gap:8px;grid-template-columns:repeat(3,minmax(0,1fr));max-width:760px}
.services-hero-stats span{background:color-mix(in oklch,var(--color-paper) 72%,transparent);border:1px solid color-mix(in oklch,var(--color-gold) 24%,transparent);box-shadow:0 16px 42px color-mix(in oklch,var(--color-deep) 8%,transparent);display:grid;gap:5px;min-height:94px;padding:16px}
.services-hero-stats b{color:var(--color-gold);font-family:Georgia,"Times New Roman",serif;font-size:clamp(2rem,3.2vw,3.4rem);font-weight:500;line-height:.9}
.services-hero-stats small{color:color-mix(in oklch,var(--color-ink) 70%,transparent);font-size:.68rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase}
.services-hero-panel{align-self:stretch;background:linear-gradient(145deg,color-mix(in oklch,var(--color-deep) 98%,var(--color-gold)),color-mix(in oklch,var(--color-ink) 94%,var(--color-steel)));border:1px solid color-mix(in oklch,var(--color-gold) 42%,transparent);box-shadow:0 34px 100px color-mix(in oklch,var(--color-deep) 24%,transparent);display:grid;min-height:620px;overflow:hidden;position:relative}
.services-hero-panel:before{animation:servicesScan 7s linear infinite;background:linear-gradient(90deg,transparent,color-mix(in oklch,var(--color-gold) 52%,transparent),transparent);content:"";height:2px;left:-30%;position:absolute;top:44%;transform:rotate(-18deg);width:160%;z-index:2}
.services-panel-image{height:100%;inset:0;position:absolute;width:100%}
.services-panel-image img{filter:saturate(.92) contrast(1.05) brightness(.78);height:100%;object-fit:cover;object-position:center;width:100%}
.services-panel-overlay{background:linear-gradient(180deg,transparent,color-mix(in oklch,var(--color-deep) 92%,transparent));inset:0;position:absolute}
.services-panel-card{align-self:end;background:color-mix(in oklch,var(--color-gold) 88%,var(--color-copper));border:1px solid color-mix(in oklch,var(--color-paper) 24%,transparent);box-shadow:0 22px 64px color-mix(in oklch,var(--color-deep) 30%,transparent);color:var(--color-ink);display:grid;gap:8px;margin:clamp(18px,2.4vw,28px);max-width:365px;padding:clamp(18px,2.2vw,25px);position:relative;z-index:3}
.services-panel-card b{font-family:Georgia,"Times New Roman",serif;font-size:clamp(1.85rem,2.6vw,3rem);font-weight:500;line-height:.98}
.services-panel-card span{font-size:.96rem;line-height:1.45}
.services-model-section{display:grid;gap:clamp(22px,3vw,34px);grid-template-columns:minmax(340px,.42fr) minmax(0,1fr);padding-block:clamp(44px,7vw,90px)}
.services-model-copy{align-content:center;display:grid;gap:18px}
.services-model-copy h2,.services-matrix-head h2,.services-process h2,.services-brief-cta h2{font-size:clamp(2.6rem,5.2vw,6.4rem);line-height:.9;margin:0}
.services-model-copy h2{font-size:clamp(2.65rem,3.8vw,4.8rem);line-height:.94;max-width:13.6ch}
.services-model-copy p,.services-matrix-head p,.services-process p,.services-brief-cta p{color:color-mix(in oklch,var(--color-ink) 64%,transparent);font-size:1.05rem;line-height:1.68;margin:0}
.services-model-shell{background:linear-gradient(145deg,var(--color-deep),var(--color-ink));border:1px solid color-mix(in oklch,var(--color-gold) 42%,transparent);box-shadow:0 30px 90px color-mix(in oklch,var(--color-deep) 22%,transparent);display:grid;min-height:560px;overflow:hidden;position:relative}
.service-model-viewer{background:radial-gradient(circle at 76% 14%,color-mix(in oklch,var(--color-gold) 28%,transparent),transparent 20rem),linear-gradient(145deg,color-mix(in oklch,var(--color-deep) 98%,var(--color-gold)),var(--color-ink));display:grid;min-height:610px;overflow:hidden;position:relative}
.service-model-viewer:before{background:linear-gradient(90deg,color-mix(in oklch,var(--color-paper) 7%,transparent) 1px,transparent 1px),linear-gradient(0deg,color-mix(in oklch,var(--color-paper) 5%,transparent) 1px,transparent 1px);background-size:72px 72px;content:"";inset:0;opacity:.38;pointer-events:none;position:absolute;z-index:2}
.service-model-viewer:after{background:linear-gradient(180deg,color-mix(in oklch,var(--color-deep) 34%,transparent),transparent 24%,transparent 72%,color-mix(in oklch,var(--color-deep) 62%,transparent)),linear-gradient(90deg,color-mix(in oklch,var(--color-deep) 62%,transparent),transparent 22%,transparent 78%,color-mix(in oklch,var(--color-deep) 62%,transparent));content:"";inset:0;pointer-events:none;position:absolute;z-index:3}
.service-model-iframe{border:0;display:block;height:100%;inset:0;min-height:610px;position:absolute;width:100%;z-index:1}
.service-model-loading{align-items:center;background:radial-gradient(circle at 50% 52%,color-mix(in oklch,var(--color-gold) 22%,transparent),transparent 18rem),var(--color-deep);border:0;color:var(--color-paper);cursor:pointer;display:grid;gap:14px;inset:0;justify-items:center;letter-spacing:.1em;position:absolute;text-transform:uppercase;z-index:5}
.service-model-loading span{animation:modelPulse 1s ease-in-out infinite alternate;border:1px solid color-mix(in oklch,var(--color-gold) 62%,transparent);border-radius:50%;height:74px;width:74px}
.service-model-loading b{font-size:.74rem}
.service-model-orbit{animation:modelOrbit 14s linear infinite;border:1px solid color-mix(in oklch,var(--color-gold) 36%,transparent);border-radius:50%;height:min(64vw,520px);position:absolute;width:min(64vw,520px)}
.service-model-orbit:before,.service-model-orbit:after{border:1px solid color-mix(in oklch,var(--color-steel) 28%,transparent);border-radius:inherit;content:"";inset:12%;position:absolute}.service-model-orbit:after{inset:27%;border-color:color-mix(in oklch,var(--color-copper) 30%,transparent)}
.service-model-ground{bottom:12%;height:160px;left:16%;position:absolute;right:16%;transform:rotateX(68deg);transform-style:preserve-3d}
.service-model-ground:before{background:linear-gradient(90deg,color-mix(in oklch,var(--color-gold) 38%,transparent) 1px,transparent 1px),linear-gradient(0deg,color-mix(in oklch,var(--color-paper) 12%,transparent) 1px,transparent 1px),color-mix(in oklch,var(--color-paper) 6%,transparent);background-size:42px 42px;border:1px solid color-mix(in oklch,var(--color-gold) 26%,transparent);content:"";inset:0;position:absolute}.service-model-ground span{background:linear-gradient(90deg,transparent,color-mix(in oklch,var(--color-gold) 70%,transparent),transparent);height:2px;position:absolute;transform:rotate(16deg);width:78%}.service-model-ground span:nth-child(1){left:4%;top:28%}.service-model-ground span:nth-child(2){right:0;top:52%;transform:rotate(-12deg)}.service-model-ground span:nth-child(3){left:18%;top:74%;transform:rotate(4deg)}
.service-model-stage{display:grid;filter:drop-shadow(0 46px 34px color-mix(in oklch,var(--color-deep) 54%,transparent));height:430px;place-items:center;position:relative;transform:rotateX(var(--model-rotate-x)) rotateY(var(--model-rotate-y));transform-style:preserve-3d;transition:transform 160ms linear;width:360px;z-index:3}
.service-model-tower{height:390px;position:relative;transform-style:preserve-3d;width:190px}
.service-model-face{position:absolute;transform-style:preserve-3d}
.service-model-front{background:linear-gradient(90deg,color-mix(in oklch,var(--color-paper) 94%,var(--color-gold)),color-mix(in oklch,var(--color-paper) 76%,var(--color-steel)));border:1px solid color-mix(in oklch,var(--color-gold) 38%,transparent);display:grid;gap:10px;height:360px;left:0;padding:18px 20px;top:0;transform:translateZ(52px);width:190px}
.service-model-side{background:linear-gradient(90deg,color-mix(in oklch,var(--color-steel) 44%,var(--color-ink)),color-mix(in oklch,var(--color-ink) 84%,var(--color-deep)));border:1px solid color-mix(in oklch,var(--color-gold) 22%,transparent);display:grid;gap:10px;height:360px;padding:18px 12px;right:-104px;top:0;transform:rotateY(90deg) translateZ(52px);width:104px}
.service-model-front span,.service-model-side span{background:linear-gradient(90deg,color-mix(in oklch,var(--color-steel) 62%,var(--color-ink)),color-mix(in oklch,var(--color-gold) 38%,var(--color-paper)));box-shadow:inset 0 0 0 1px color-mix(in oklch,var(--color-paper) 26%,transparent),0 0 18px color-mix(in oklch,var(--color-gold) 16%,transparent);min-height:28px}
.service-model-front span:nth-child(odd){clip-path:polygon(0 0,100% 0,88% 100%,0 100%)}.service-model-side span:nth-child(even){clip-path:polygon(12% 0,100% 0,100% 100%,0 100%)}
.service-model-roof{background:linear-gradient(135deg,var(--color-gold),var(--color-copper));height:104px;left:0;top:-52px;transform:rotateX(90deg) translateZ(52px);width:190px}
.service-model-spine{background:linear-gradient(180deg,var(--color-copper),var(--color-deep));height:386px;left:-18px;position:absolute;top:-8px;transform:translateZ(66px) skewY(-9deg);width:18px}
.service-model-podium{background:linear-gradient(135deg,var(--color-gold),color-mix(in oklch,var(--color-copper) 82%,var(--color-deep)));bottom:-32px;height:42px;left:-26px;position:absolute;transform:translateZ(54px);width:250px}
.service-model-hint{background:color-mix(in oklch,var(--color-deep) 78%,transparent);border:1px solid color-mix(in oklch,var(--color-paper) 12%,transparent);bottom:46px;color:var(--color-paper);font-size:.68rem;font-weight:950;left:18px;letter-spacing:.1em;padding:9px 10px;position:absolute;text-transform:uppercase;z-index:5}
.services-model-credit{align-items:center;background:color-mix(in oklch,var(--color-deep) 86%,transparent);border-top:1px solid color-mix(in oklch,var(--color-paper) 12%,transparent);bottom:0;color:color-mix(in oklch,var(--color-paper) 84%,transparent);display:flex;flex-wrap:wrap;font-size:.72rem;font-weight:800;gap:8px 12px;justify-content:space-between;left:0;letter-spacing:.06em;padding:9px 12px;position:absolute;right:0;text-transform:uppercase;z-index:2}
.services-model-credit a{color:var(--color-gold)}
.services-matrix{display:grid;gap:clamp(20px,3vw,34px);padding-block:clamp(36px,6vw,84px)}
.services-matrix-head{align-items:end;display:grid;gap:clamp(18px,3vw,44px);grid-template-columns:minmax(0,1.25fr) minmax(320px,.55fr)}
.services-matrix-head h2{font-size:clamp(3.1rem,5.4vw,6.8rem);line-height:.92;max-width:16ch}
.services-matrix-head p{max-width:60ch}
.services-lanes{display:grid;gap:12px;grid-template-columns:repeat(3,minmax(0,1fr))}
.services-lane{background:radial-gradient(circle at 88% 0,color-mix(in oklch,var(--color-gold) 20%,transparent),transparent 18rem),linear-gradient(145deg,color-mix(in oklch,var(--color-paper) 94%,var(--color-gold)),color-mix(in oklch,var(--color-stone) 82%,var(--color-paper)));border:1px solid color-mix(in oklch,var(--color-gold) 34%,transparent);border-radius:22px;box-shadow:0 24px 74px color-mix(in oklch,var(--color-deep) 13%,transparent),inset 0 1px 0 color-mix(in oklch,var(--color-paper) 82%,transparent);display:grid;gap:18px;min-height:500px;padding:clamp(20px,2.4vw,34px);position:relative;overflow:hidden;transition:border-color var(--duration-base) var(--ease-out-quart),box-shadow var(--duration-base) var(--ease-out-quart),transform var(--duration-base) var(--ease-out-quart)}
.services-lane:before{background:linear-gradient(90deg,var(--color-gold),var(--color-copper));content:"";height:5px;left:24px;position:absolute;right:24px;top:0}
.services-lane:after{color:color-mix(in oklch,var(--color-gold) 12%,transparent);content:"JB";font-family:Georgia,"Times New Roman",serif;font-size:9rem;font-weight:700;letter-spacing:-.08em;line-height:1;position:absolute;right:18px;top:10px;z-index:0}
.services-lane:hover{border-color:color-mix(in oklch,var(--color-gold) 58%,transparent);box-shadow:0 30px 90px color-mix(in oklch,var(--color-deep) 18%,transparent);transform:translateY(-5px)}
.services-lane>*{position:relative;z-index:1}
.services-lane-number{align-items:center;background:linear-gradient(135deg,var(--color-gold),var(--color-copper));border-radius:18px;color:var(--color-ink);display:inline-flex;font-family:Georgia,"Times New Roman",serif;font-size:clamp(2.6rem,4.8vw,5rem);height:92px;justify-content:center;line-height:.8;width:136px}
.services-lane small{color:var(--color-copper);font-size:.72rem;font-weight:950;letter-spacing:.14em;text-transform:uppercase}
.services-lane h3{font-size:clamp(1.65rem,2.2vw,2.7rem);line-height:.98;margin:0;max-width:12ch}
.services-lane p{color:color-mix(in oklch,var(--color-ink) 66%,transparent);font-size:.98rem;line-height:1.64;margin:0}
.services-lane strong{background:color-mix(in oklch,var(--color-paper) 72%,transparent);border:1px solid color-mix(in oklch,var(--color-gold) 22%,transparent);border-radius:14px;font-size:.86rem;line-height:1.45;padding:13px 14px}
.services-lane ul{display:flex;flex-wrap:wrap;gap:7px;list-style:none;margin:0;padding:0}
.services-lane li{background:color-mix(in oklch,var(--color-gold) 16%,var(--color-paper));border:1px solid color-mix(in oklch,var(--color-gold) 28%,transparent);border-radius:999px;font-size:.66rem;font-weight:950;letter-spacing:.08em;padding:9px 12px;text-transform:uppercase}
.services-process{padding-block:clamp(40px,6vw,78px)}
.services-process-board{background:linear-gradient(135deg,var(--color-deep),color-mix(in oklch,var(--color-ink) 94%,var(--color-steel)));border:1px solid color-mix(in oklch,var(--color-gold) 36%,transparent);box-shadow:0 28px 90px color-mix(in oklch,var(--color-deep) 20%,transparent);display:grid;gap:26px;overflow:hidden;padding:clamp(22px,3.6vw,46px);position:relative}
.services-process-board:before{background:linear-gradient(90deg,color-mix(in oklch,var(--color-paper) 7%,transparent) 1px,transparent 1px),linear-gradient(0deg,color-mix(in oklch,var(--color-paper) 5%,transparent) 1px,transparent 1px);background-size:58px 58px;content:"";inset:0;opacity:.7;position:absolute}
.services-process-board>*{position:relative;z-index:1}
.services-process-board h2{color:var(--color-paper);font-size:clamp(3.2rem,5.4vw,6.8rem);max-width:18ch}
.services-process-board p{color:color-mix(in oklch,var(--color-paper) 72%,transparent);max-width:86ch}
.services-step-row{counter-reset:step;display:grid;gap:8px;grid-template-columns:repeat(6,minmax(0,1fr))}
.services-step-row span{background:color-mix(in oklch,var(--color-paper) 7%,transparent);border:1px solid color-mix(in oklch,var(--color-paper) 12%,transparent);color:var(--color-paper);counter-increment:step;display:grid;font-size:.74rem;font-weight:950;gap:14px;letter-spacing:.1em;min-height:112px;padding:15px;text-transform:uppercase}
.services-step-row span:before{color:var(--color-gold);content:"0" counter(step);font-family:Georgia,"Times New Roman",serif;font-size:2rem;font-weight:500;letter-spacing:0}
.services-brief-cta{display:grid;grid-template-columns:minmax(0,1fr) minmax(360px,.45fr);gap:clamp(20px,3vw,42px);padding-block:clamp(42px,7vw,92px)}
.services-brief-card{background:linear-gradient(135deg,var(--color-gold),var(--color-copper));box-shadow:0 28px 90px color-mix(in oklch,var(--color-gold) 22%,transparent);display:grid;gap:22px;padding:clamp(24px,4vw,48px)}
.services-brief-card h2{max-width:11ch}
.services-brief-list{align-content:start;background:color-mix(in oklch,var(--color-paper) 78%,transparent);border:1px solid color-mix(in oklch,var(--color-gold) 30%,transparent);display:grid;gap:8px;padding:clamp(20px,3vw,34px)}
.services-brief-list span{align-items:center;border-bottom:1px solid color-mix(in oklch,var(--color-ink) 12%,transparent);display:flex;font-size:.9rem;font-weight:850;gap:10px;min-height:42px}
.services-brief-list span:before{background:var(--color-gold);content:"";height:8px;width:8px}
@keyframes servicesScan{0%{transform:translateX(-12%) rotate(-18deg)}100%{transform:translateX(22%) rotate(-18deg)}}
@keyframes modelOrbit{to{transform:rotate(360deg)}}
@keyframes modelPulse{from{box-shadow:0 0 0 0 color-mix(in oklch,var(--color-gold) 22%,transparent);transform:scale(.94)}to{box-shadow:0 0 0 20px transparent;transform:scale(1.06)}}
@media(max-width:1100px){.services-hero,.services-model-section,.services-matrix-head,.services-brief-cta{grid-template-columns:1fr}.services-hero{min-height:auto}.services-hero-panel{min-height:500px}.services-lanes{grid-template-columns:1fr}.services-lane{min-height:0}.services-step-row{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:760px){.services-hero,.services-model-section,.services-matrix,.services-process,.services-brief-cta{padding-inline:16px}.services-hero{padding-top:98px}.services-hero h1{font-size:clamp(2.15rem,9.2vw,3rem);line-height:1;max-width:100%}.services-hero-actions{display:grid;grid-template-columns:1fr;width:min(100%,280px)}.services-hero-actions a{min-height:46px;width:100%}.services-model-copy h2,.services-matrix-head h2,.services-process-board h2{font-size:clamp(2rem,8.7vw,2.75rem);line-height:1.02;max-width:100%}.services-hero-stats{grid-template-columns:1fr}.services-hero-panel{min-height:430px}.services-panel-card{max-width:min(300px,calc(100% - 32px));padding:16px}.services-model-shell,.service-model-viewer,.service-model-iframe{min-height:430px}.services-step-row{grid-template-columns:1fr}.services-brief-card,.services-brief-list{padding:20px}}
`;

export default function ServicesPage() {
  return (
    <main id="top" className="services-route">
      <style>{servicesPageStyles}</style>
      <div className="site-construction-motion services-construction-motion" aria-hidden="true">
        <span className="construction-slab slab-one" />
        <span className="construction-slab slab-two" />
        <span className="construction-slab slab-three" />
        <span className="construction-slab slab-four" />
        <span className="construction-node node-one" />
        <span className="construction-node node-two" />
        <span className="construction-node node-three" />
      </div>
      <SiteHeader forceScrolled />

      <section className="services-hero" aria-labelledby="services-title">
        <div className="services-hero-copy">
          <p className="eyebrow">Services</p>
          <h1 id="services-title">Built services for controlled delivery.</h1>
          <p>
            Jahoush Builders handles construction, development, rentals, and re-sales through one practical route:
            clear brief, technical control, site discipline, and direct communication with the team in Nicosia.
          </p>
          <div className="services-hero-actions">
            <Link href="/contact#consultation-form" prefetch={false}>Start a project brief</Link>
            <Link href="/projects" prefetch={false}>View real projects</Link>
          </div>
          <div className="services-hero-stats" aria-label="Company proof points">
            <span><b>14+</b><small>Years experience</small></span>
            <span><b>310</b><small>Construction projects</small></span>
            <span><b>28</b><small>Development projects</small></span>
          </div>
        </div>

        <div className="services-hero-panel" aria-label="Jahoush Builders project capability">
          <div className="services-panel-image">
            <Image src={assetPath("/source-assets/optimized/team-project-1200.webp")} alt="" fill sizes="(max-width: 1100px) 100vw, 48vw" priority />
          </div>
          <div className="services-panel-overlay" />
          <div className="services-panel-card">
            <b>One team. One route.</b>
            <span>Construction, development, and availability support handled with controlled coordination.</span>
          </div>
        </div>
      </section>

      <section className="services-model-section" aria-labelledby="model-title">
        <div className="services-model-copy">
          <p className="eyebrow">Client 3D preview</p>
          <h2 id="model-title">Preview the build before the visit.</h2>
          <p>
            Clients can rotate and inspect the model to understand scale, access, facade direction, and outdoor context.
            It makes the first consultation more useful because the conversation starts from something visible.
          </p>
        </div>
        <div className="services-model-shell">
          <ServiceModelViewer />
        </div>
      </section>

      <section className="services-matrix" aria-labelledby="service-matrix-title">
        <div className="services-matrix-head">
          <div>
            <p className="eyebrow">Construction capability</p>
            <h2 id="service-matrix-title">Simple services. Serious control.</h2>
          </div>
          <p>
            The service structure is intentionally direct. It covers the way most clients arrive: they want a build,
            they want a development route, or they want availability and resale guidance.
          </p>
        </div>
        <div className="services-lanes">
          {serviceLanes.map((service) => (
            <article className="services-lane" key={service.title}>
              <span className="services-lane-number">{service.number}</span>
              <small>{service.kicker}</small>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              <strong>{service.proof}</strong>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="services-process" aria-labelledby="process-title">
        <div className="services-process-board">
          <p className="eyebrow">Delivery rhythm</p>
          <h2 id="process-title">From first message to controlled handover.</h2>
          <p>
            The page does not need complicated promises. A strong first enquiry lets the office route the request to
            the right person, check feasibility, and respond with the next useful action.
          </p>
          <div className="services-step-row">
            {deliverySteps.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="services-brief-cta" aria-labelledby="brief-title">
        <div className="services-brief-card">
          <p className="eyebrow">Request a quote</p>
          <h2 id="brief-title">Send the brief. Start properly.</h2>
          <p>
            For construction, development, rentals, or re-sales, send the essentials first. The team can respond faster
            when the message includes location, scope, timeline, and the decision you need next.
          </p>
          <div className="services-brief-actions services-hero-actions">
            <Link href="/contact#consultation-form" prefetch={false}>Start consultation</Link>
            <Link href="mailto:info@jahoushbuilders.com">Email the office</Link>
          </div>
        </div>
        <div className="services-brief-list" aria-label="What to include in a service enquiry">
          {requestItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
    </main>
  );
}

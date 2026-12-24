import { useEffect, useRef, useState } from "react";
import {
  Camera, Clapperboard, PenTool, MonitorPlay, Sparkles, Megaphone,
  ArrowUpLeft, MapPin, BadgeCheck, Zap, Store, Crown,
  Facebook, Phone, Video, Box, Shapes, Linkedin, Send,
} from "lucide-react";
import imgA from "container:///mnt/data/src/assets/97c599881e89020a-image_2c7462bb1b76.webp";
import imgB from "container:///mnt/data/src/assets/79fa8e9e7261adfc-image_9cd3ceaa8e79.webp";
import imgC from "container:///mnt/data/src/assets/d56bd1adafaa3b37-image_3378f692d77e.webp";
import logo from "container:///mnt/data/src/assets/9b5ad47dc1b6b891-img-u7541685323165922395-1.jpg";
import real08 from "container:///mnt/data/src/assets/3c0fedf2ef05f370-real_08.jpg";
import real09 from "container:///mnt/data/src/assets/56668e8c526afb40-real_09.jpg";
import real13 from "container:///mnt/data/src/assets/1b237bf00adc3172-real_13.jpg";
import real14 from "container:///mnt/data/src/assets/9b0baf9fe199f36f-real_14.jpg";
import real15 from "container:///mnt/data/src/assets/256828ca3b26b3e7-real_15.jpg";
import real16 from "container:///mnt/data/src/assets/b95e05e2600e105e-real_16.jpg";
import real17 from "container:///mnt/data/src/assets/414fff25732e3ea9-real_17.jpg";
import real18 from "container:///mnt/data/src/assets/f219dd22ec21640e-real_18.jpg";
import real19 from "container:///mnt/data/src/assets/d2831e294b6abf27-real_19.jpg";
import real21 from "container:///mnt/data/src/assets/e78d91da322d7517-real_21.jpg";
import real24 from "container:///mnt/data/src/assets/fe485fdfe0da262c-real_24.jpg";
import real25 from "container:///mnt/data/src/assets/dc55f350fd55bdde-real_25.jpg";
import real26 from "container:///mnt/data/src/assets/df29966fe7d40bc0-real_26.jpg";
import real27 from "container:///mnt/data/src/assets/41ac36e4db61018d-real_27.jpg";
import real28 from "container:///mnt/data/src/assets/7d8c9893b819f680-real_28.jpg";
import real29 from "container:///mnt/data/src/assets/845bdcbafab7da25-real_29.jpg";
import real30 from "container:///mnt/data/src/assets/a7ea4ac88f27c73a-real_30.jpg";
import real31 from "container:///mnt/data/src/assets/c33b2130ab48037f-real_31.jpg";
import real32 from "container:///mnt/data/src/assets/17f7b0e4df2e454f-real_32.jpg";
import real33 from "container:///mnt/data/src/assets/191231278a5d375d-real_33.jpg";
import real34 from "container:///mnt/data/src/assets/eff8241ed33767a3-real_34.jpg";
import real35 from "container:///mnt/data/src/assets/334b4fce3279ef3f-real_35.jpg";
import real36 from "container:///mnt/data/src/assets/14d6850e24bd52ca-real_36.jpg";
import real37 from "container:///mnt/data/src/assets/62e1b26c3dc243a9-real_37.jpg";
import real38 from "container:///mnt/data/src/assets/7e85e83dca17ae27-real_38.jpg";
import real39 from "container:///mnt/data/src/assets/6ba1d097112574fd-real_39.jpg";
import real40 from "container:///mnt/data/src/assets/b848fd6d89844d33-real_40.jpg";
import shabanaProducts from "container:///mnt/data/src/assets/cd5f44be491fa894-shabana_products.jpg";
import crystalCover from "container:///mnt/data/src/assets/490e81067f2425ac-crystal.jpg";
import yasBurgerCover from "container:///mnt/data/src/assets/c5f2079bd7892896-yas_burger.jpg";
import householdCover from "container:///mnt/data/src/assets/beeeb841e577f41b-household.jpg";
import ceilingLampCover from "container:///mnt/data/src/assets/5f4ab4f4fe72209d-ceiling_lamp.jpg";
import vacuumCover from "container:///mnt/data/src/assets/1d2fce0786dbefdf-vacuum.jpg";
import raneenReelsCover from "container:///mnt/data/src/assets/a3064b89645a2429-raneen_reels.jpg";
import raneenGiftCover from "container:///mnt/data/src/assets/e964d9c0e4882f45-raneen_gift.jpg";
import watchesCover from "container:///mnt/data/src/assets/c2f1a1bcc41f0fd7-watches.jpg";
import lazurdeCover from "container:///mnt/data/src/assets/e736d912c24f4631-lazurde.jpg";
import stainlessCover from "container:///mnt/data/src/assets/f24258bcb4c50a08-stainless.jpg";
import lagermaniaCover from "container:///mnt/data/src/assets/1561e422960e69c1-lagermania.jpg";
import samsungRaneenCover from "container:///mnt/data/src/assets/e4e42e1b7336acfb-samsung_raneen.jpg";

const BEHANCE = "https://www.behance.net/m_moez";
const FACEBOOK = "https://www.facebook.com/profile.php?id=100095078871417";
const WHATSAPP = "https://wa.me/201552123009";
const PHONE_DISPLAY = "01552123009";
const LINKEDIN = "https://www.linkedin.com/in/mahmoudmoez/";
const FACEBOOK_PERSONAL = "https://www.facebook.com/M.MO3Z/";
const TELEGRAM = "https://t.me/M_mo3z";

/** WhatsApp-style mark: green speech bubble with a handset inside. */
function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <path
        fill="#25d366"
        d="M16 2.7C8.7 2.7 2.8 8.6 2.8 15.9c0 2.6.8 5 2.2 7.1L2.7 29.3l6.5-2.3c2 1.1 4.3 1.7 6.8 1.7 7.3 0 13.2-5.9 13.2-13.2S23.3 2.7 16 2.7Z"
      />
      <path
        fill="#fff"
        d="M23.3 19.1c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.9-1.7-2.2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z"
      />
    </svg>
  );
}

/** Telegram-style mark: white paper plane on a blue disc. */
function TelegramIcon({ size = 24 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full bg-[#229ed9] text-white"
      style={{ width: size, height: size }}>
      <Send size={Math.round(size * 0.58)} fill="currentColor" className="-translate-x-px translate-y-px" />
    </span>
  );
}

/** LinkedIn-style mark: white "in" glyph on a blue rounded square. */
function LinkedInIcon({ size = 24 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-[28%] bg-[#0a66c2] text-white"
      style={{ width: size, height: size }}>
      <Linkedin size={Math.round(size * 0.62)} fill="currentColor" />
    </span>
  );
}

const services = [
  { icon: Camera, title: "تصوير منتجات", text: "صور منتجات نظيفة وواضحة تبرز الجهاز وتخلي العميل يقرر بسرعة.", href: "#cat-products" },
  { icon: Clapperboard, title: "تصوير ريلز", text: "ريلز قصيرة للمنتجات والعروض ومراجعات الموبايلات، جاهزة للنشر.", href: "#cat-reels" },
  { icon: PenTool, title: "تصميم جرافيك", text: "تصميمات سوشيال ميديا للعروض والحملات بهوية ثابتة للمحل.", href: "#cat-social" },
  { icon: MonitorPlay, title: "موشن جرافيك للأوت دور", text: "موشن لشاشات الأوت دور يلفت العين من بعيد ويوصل العرض في ثواني.", href: "#cat-motion" },
  { icon: Sparkles, title: "فيديوهات بالذكاء الاصطناعي", text: "فيديوهات AI للإعلانات والعروض لما التصوير التقليدي مش متاح.", href: "#cat-videos" },
  { icon: Megaphone, title: "إعلانات فيسبوك", text: "كرييتف إعلاني مصمم لفيسبوك: هوك سريع ورسالة بيع واضحة.", href: "#cat-social" },
];

type WorkItem = { name: string; slug: string; href: string };
type WorkCategory = { id: string; title: string; icon: typeof Camera; items: WorkItem[] };

const categories: WorkCategory[] = [
  {
    id: "cat-products", title: "تصوير منتجات", icon: Camera,
    items: [
      { name: "منتجات منزلية", slug: "household-products", href: "https://www.behance.net/gallery/126984123/household-products-" },
      { name: "مصباح سقف كلاسيك", slug: "classic-ceiling-lamp", href: "https://www.behance.net/gallery/94552145/classic-ceiling-lamp" },
      { name: "مكنسة كهربائية", slug: "Vacuum-Cleaner", href: "https://www.behance.net/gallery/107294099/Vacuum-Cleaner-" },
      { name: "منتجات محلات شبانة", slug: "Products-of-Shabana-Stores", href: "https://www.behance.net/gallery/158294869/Products-of-Shabana-Stores" },
      { name: "ساعات", slug: "watches", href: "https://www.behance.net/gallery/141659855/watches" },
      { name: "لازوردي", slug: "lazurde", href: "https://www.behance.net/gallery/141994497/lazurde" },
      { name: "صواني ستانلس", slug: "stainless-trays", href: "https://www.behance.net/gallery/141658659/stainless-trays" },
      { name: "مج حراري", slug: "Thermal-Mug", href: "https://www.behance.net/gallery/141980391/Thermal-Mug" },
      { name: "تصوير منتجات محلات شبانة", slug: "Some-of-Shabana-Stores-product-photography", href: "https://www.behance.net/gallery/158225467/Some-of-Shabana-Stores-product-photography" },
      { name: "كريستال", slug: "Crystal", href: "https://www.behance.net/gallery/93191211/Crystal" },
    ],
  },
  {
    id: "cat-reels", title: "ريلز", icon: Clapperboard,
    items: [
      { name: "رنين", slug: "Raneen", href: "https://www.behance.net/gallery/230490477/Raneen" },
      { name: "ياس برجر × راندا البحيري", slug: "Yas-burger-Randa-Elbehairy", href: "https://www.behance.net/gallery/259594577/Yas-burger-Randa-Elbehairy-" },
      { name: "ريلز حجازي × رنين", slug: "REELS-HEGAZY-RANEEN", href: "https://www.behance.net/gallery/230578641/REELS-HEGAZY-RANEEN" },
      { name: "عرض من شركة رنين", slug: "Offer-provided-by-Raneen-Company", href: "https://www.behance.net/gallery/230754233/Offer-provided-by-Raneen-Company" },
      { name: "ريل فيديو من أعمالي", slug: "One-of-my-works-vedio-reel", href: "https://www.behance.net/gallery/191405131/-One-of-my-works-vedio-reel" },
      { name: "ألم الفقرات", slug: "Pain-in-the-vertebrae", href: "https://www.behance.net/gallery/245211699/Pain-in-the-vertebrae" },
    ],
  },
  {
    id: "cat-videos", title: "فيديوهات", icon: Video,
    items: [
      { name: "يونيون إير", slug: "unionair", href: "https://www.behance.net/gallery/230484337/unionair" },
      { name: "مراجعة موبايل Aura HMD لرنين", slug: "Aura-HMD-Mobile-Review-Reels-For-RaneenCompany", href: "https://www.behance.net/gallery/220650155/Aura-HMD-Mobile-Review-Reels-For-RaneenCompany" },
      { name: "أبو عز", slug: "aboezz", href: "https://www.behance.net/gallery/230905479/aboezz" },
      { name: "أكتيفيشن سامسونج × رنين 2024", slug: "activtian2024-samsung-RANEEN", href: "https://www.behance.net/gallery/230579141/activtian2024-samsung-RANEEN" },
      { name: "إعلان تليفزيوني", slug: "TV-ad", href: "https://www.behance.net/gallery/230488869/TV-ad" },
      { name: "تيزر هدية الموسم", slug: "Teaser-Video-for-the-Hottest-Gift-of-the-Season", href: "https://www.behance.net/gallery/230753233/Teaser-Video-for-the-Hottest-Gift-of-the-Season" },
      { name: "لاجيرمانيا × العربي جروب", slug: "lagermania-elarabygroup", href: "https://www.behance.net/gallery/230485869/lagermania-elarabygroup" },
    ],
  },
  {
    id: "cat-motion", title: "موشن أوت دور", icon: MonitorPlay,
    items: [
      { name: "حملة Trible 0", slug: "trible-0-Campaign", href: "https://www.behance.net/gallery/241226493/trible-0-Campaign" },
      { name: "حملة 11/11 2025", slug: "Campaign-1111-2025", href: "https://www.behance.net/gallery/241228353/Campaign-1111-2025" },
      { name: "حملة وايت فرايداي ×2 2025", slug: "White-Friday-x2-Campaign-2025", href: "https://www.behance.net/gallery/241224383/White-Friday-x2-Campaign-2025" },
    ],
  },
  {
    id: "cat-social", title: "تصميمات سوشيال ميديا", icon: Megaphone,
    items: [
      { name: "تصميمات The Voice", slug: "Designe-The-Voice-Content", href: "https://www.behance.net/gallery/158446275/Designe-The-Voice-Content" },
      { name: "تصميمات The Voice 2", slug: "Designe-The-Voice-Content2", href: "https://www.behance.net/gallery/158450859/Designe-The-Voice-Content2" },
      { name: "أعمال نسكافيه", slug: "work-Nescafe-company", href: "https://www.behance.net/gallery/128935879/work-Nescafe-company" },
      { name: "أعمال محل أجهزة كهربائية", slug: "Work-for-an-electrical-appliance-store", href: "https://www.behance.net/gallery/129060071/Work-for-an-electrical-appliance-store" },
      { name: "تصميم سوشيال ميديا", slug: "gallery/79868773", href: "https://www.behance.net/gallery/79868773/_" },
    ],
  },
  {
    id: "cat-3d", title: "تصميمات 3دي", icon: Box,
    items: [
      { name: "سيراميك حمام Acero Park", slug: "bathroom-ceramic-park-acero-park-line-moez", href: "https://www.behance.net/gallery/60137161/bathroom-ceramic-park-acero-park-line-moez" },
      { name: "تصميم 3D — Dover Antique", slug: "3d-max-vry-photshop-Dover-Antique-moez-moez26", href: "https://www.behance.net/gallery/57884805/3d-max-vry-photshop-Dover-Antique-moez-moez26" },
      { name: "أغادير 30×60", slug: "aghader-30x60", href: "https://www.behance.net/gallery/46406185/aghader-30x60" },
      { name: "بوث أطفال", slug: "boothkids", href: "https://www.behance.net/gallery/110254875/boothkids" },
    ],
  },
  {
    id: "cat-logo", title: "تصميمات لوجو", icon: Shapes,
    items: [
      { name: "لوجو Coffee Dirank", slug: "coffee-dirank-moez-moez26", href: "https://www.behance.net/gallery/56867357/coffee-dirank-moez-moez26" },
      { name: "تصميم لوجو", slug: "gallery/72238617", href: "https://www.behance.net/gallery/72238617/_" },
      { name: "لوجو الشرق الأوسط", slug: "middle-east", href: "https://www.behance.net/gallery/75338259/-middle-east" },
      { name: "لوجو وأنيميشن Lmsa Soft", slug: "lmsa-soft-logo-and-animation", href: "https://www.behance.net/gallery/126643945/lmsa-soft-logo-and-animation" },
      { name: "تصميم لوجو moez", slug: "logo-moez-moez26", href: "https://www.behance.net/gallery/59392859/logo-moez-moez26" },
    ],
  },
];

/** Real project image for each work, keyed by its Behance link, in the listed order:
    real_01–10 products, 11–16 reels, 17–23 videos, 24–26 outdoor motion,
    27–31 social, 32–35 3D, 36–40 logo. */
const workThumbs: Record<string, string> = {
  "https://www.behance.net/gallery/126984123/household-products-": householdCover,
  "https://www.behance.net/gallery/94552145/classic-ceiling-lamp": ceilingLampCover,
  "https://www.behance.net/gallery/107294099/Vacuum-Cleaner-": vacuumCover,
  "https://www.behance.net/gallery/158294869/Products-of-Shabana-Stores": shabanaProducts,
  "https://www.behance.net/gallery/141659855/watches": watchesCover,
  "https://www.behance.net/gallery/141994497/lazurde": lazurdeCover,
  "https://www.behance.net/gallery/141658659/stainless-trays": stainlessCover,
  "https://www.behance.net/gallery/141980391/Thermal-Mug": real08,
  "https://www.behance.net/gallery/158225467/Some-of-Shabana-Stores-product-photography": real09,
  "https://www.behance.net/gallery/93191211/Crystal": crystalCover,
  "https://www.behance.net/gallery/230490477/Raneen": raneenReelsCover,
  "https://www.behance.net/gallery/259594577/Yas-burger-Randa-Elbehairy-": yasBurgerCover,
  "https://www.behance.net/gallery/230578641/REELS-HEGAZY-RANEEN": real13,
  "https://www.behance.net/gallery/230754233/Offer-provided-by-Raneen-Company": real14,
  "https://www.behance.net/gallery/191405131/-One-of-my-works-vedio-reel": real15,
  "https://www.behance.net/gallery/245211699/Pain-in-the-vertebrae": real16,
  "https://www.behance.net/gallery/230484337/unionair": real17,
  "https://www.behance.net/gallery/220650155/Aura-HMD-Mobile-Review-Reels-For-RaneenCompany": real18,
  "https://www.behance.net/gallery/230905479/aboezz": real19,
  "https://www.behance.net/gallery/230579141/activtian2024-samsung-RANEEN": samsungRaneenCover,
  "https://www.behance.net/gallery/230488869/TV-ad": real21,
  "https://www.behance.net/gallery/230753233/Teaser-Video-for-the-Hottest-Gift-of-the-Season": raneenGiftCover,
  "https://www.behance.net/gallery/230485869/lagermania-elarabygroup": lagermaniaCover,
  "https://www.behance.net/gallery/241226493/trible-0-Campaign": real24,
  "https://www.behance.net/gallery/241228353/Campaign-1111-2025": real25,
  "https://www.behance.net/gallery/241224383/White-Friday-x2-Campaign-2025": real26,
  "https://www.behance.net/gallery/158446275/Designe-The-Voice-Content": real27,
  "https://www.behance.net/gallery/158450859/Designe-The-Voice-Content2": real28,
  "https://www.behance.net/gallery/128935879/work-Nescafe-company": real29,
  "https://www.behance.net/gallery/129060071/Work-for-an-electrical-appliance-store": real30,
  "https://www.behance.net/gallery/79868773/_": real31,
  "https://www.behance.net/gallery/60137161/bathroom-ceramic-park-acero-park-line-moez": real32,
  "https://www.behance.net/gallery/57884805/3d-max-vry-photshop-Dover-Antique-moez-moez26": real33,
  "https://www.behance.net/gallery/46406185/aghader-30x60": real34,
  "https://www.behance.net/gallery/110254875/boothkids": real35,
  "https://www.behance.net/gallery/56867357/coffee-dirank-moez-moez26": real36,
  "https://www.behance.net/gallery/72238617/_": real37,
  "https://www.behance.net/gallery/75338259/-middle-east": real38,
  "https://www.behance.net/gallery/126643945/lmsa-soft-logo-and-animation": real39,
  "https://www.behance.net/gallery/59392859/logo-moez-moez26": real40,
};

const packages = [
  {
    icon: Zap, name: "باكدج البداية", price: "4,500", featured: false,
    items: ["10 تصميمات سوشيال ميديا", "4 ريلز منتجات أو عروض"],
    note: "مناسبة لو لسه بتبدأ حضورك أونلاين.",
  },
  {
    icon: Store, name: "باكدج المحل الشهري", price: "8,500", featured: true,
    items: ["يوم تصوير كامل في المحل", "12 ريلز", "15 تصميم", "حملة إعلانية واحدة"],
    note: "محتوى شهر كامل من يوم تصوير واحد.",
  },
  {
    icon: Crown, name: "باكدج برو أوت دور", price: "14,000", featured: false,
    items: ["يومين تصوير", "20 ريلز", "20 تصميم", "موشن لشاشة أوت دور", "فيديو بالذكاء الاصطناعي", "حملتين إعلانيتين"],
    note: "للمحلات اللي عايزة حضور قوي أونلاين وفي الشارع.",
  },
];

type ServiceRequest = { id: string; value: { name?: string; service?: string } };

export default function App() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [requestName, setRequestName] = useState("");
  const [requestService, setRequestService] = useState(services[0].title);
  const [requestBusy, setRequestBusy] = useState(false);
  const [requestStatus, setRequestStatus] = useState("");
  const pendingKey = useRef<{ signature: string; key: string } | null>(null);

  const loadRequests = async () => {
    const response = await fetch("actions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "records.list", args: { collection: "service_requests" } }),
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok || payload?.error) throw new Error(payload?.error || "تعذر تحميل الطلبات");
    setRequests(Array.isArray(payload?.data?.records) ? payload.data.records : []);
  };

  useEffect(() => {
    loadRequests().catch(() => setRequestStatus("الطلبات المسجلة مش متاحة دلوقتي."));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addRequest = async () => {
    const name = requestName.trim();
    if (!name) {
      setRequestStatus("اكتب اسمك أو اسم المحل الأول.");
      return;
    }
    const value = { name, service: requestService };
    const signature = JSON.stringify(value);
    if (!pendingKey.current || pendingKey.current.signature !== signature) {
      pendingKey.current = {
        signature,
        key: globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `req-${Date.now()}-${Math.random()}`,
      };
    }
    setRequestBusy(true);
    setRequestStatus("");
    try {
      const response = await fetch("actions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action: "records.create",
          args: { collection: "service_requests", value, idempotency_key: pendingKey.current.key },
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || payload?.error) throw new Error(payload?.error || "تعذر تسجيل الطلب");
      pendingKey.current = null;
      setRequestName("");
      await loadRequests();
      setRequestStatus("اتسجل طلبك. كلمني واتساب عشان نكمل التفاصيل.");
    } catch {
      setRequestStatus("معرفناش نسجل الطلب دلوقتي، جرب تاني أو كلمني واتساب.");
    } finally {
      setRequestBusy(false);
    }
  };

  const waButton = (label: string, dark = false) => (
    <a href={WHATSAPP} target="_blank" rel="noopener"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-extrabold text-base transition active:scale-[.98] ${dark ? "bg-[var(--navy)] text-white" : "bg-[var(--orange)] text-white shadow-[0_10px_30px_rgba(255,106,0,.45)]"}`}>
      <WhatsAppIcon size={22} /> {label}
    </a>
  );

  return (
    <div data-safe-area-inset-root dir="rtl" lang="ar"
      className="min-h-screen overflow-x-clip bg-[var(--navy)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>

      {/* Header */}
      <header data-safe-area-sticky-top
        className="sticky z-40 border-b border-white/10 bg-[var(--navy)]/95 backdrop-blur"
        style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <img src={logo} alt="E-MARKETING PROS"
              className="h-12 w-[104px] shrink-0 rounded-xl bg-white object-contain px-1 ring-1 ring-white/20" />
            <span className="leading-tight">
              <span className="block font-black text-white">moez</span>
              <span className="block text-xs font-bold tracking-wide text-white/60" dir="ltr">E-MARKETING PROS</span>
            </span>
          </a>
          <nav className="ms-auto flex flex-wrap items-center gap-1 text-sm font-bold text-white/85">
            <a className="rounded-full px-3 py-2 hover:bg-white/10" href="#services">خدماتي</a>
            <a className="rounded-full px-3 py-2 hover:bg-white/10" href="#work">أعمال مختارة</a>
            <a className="rounded-full px-3 py-2 hover:bg-white/10" href="#packages">الباكدجات</a>
            <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="صفحة فيسبوك E-MARKETING PROS"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#1877f2] text-white transition active:scale-95">
              <Facebook size={18} fill="currentColor" />
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener" aria-label={`واتساب ${PHONE_DISPLAY}`}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition active:scale-95">
              <WhatsAppIcon size={24} />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="لينكدإن mahmoudmoez" title="لينكدإن"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition active:scale-95">
              <LinkedInIcon size={24} />
            </a>
            <a href={FACEBOOK_PERSONAL} target="_blank" rel="noopener" aria-label="فيسبوك M.MO3Z" title="فيسبوك M.MO3Z"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#1877f2] text-white transition active:scale-95">
              <Facebook size={18} fill="currentColor" />
            </a>
            <a href={TELEGRAM} target="_blank" rel="noopener" aria-label="تلجرام M_mo3z" title="تلجرام"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition active:scale-95">
              <TelegramIcon size={24} />
            </a>
            <a href={BEHANCE} target="_blank" rel="noopener"
              className="ms-1 inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 font-extrabold text-[var(--navy)]">
              بيهانس <ArrowUpLeft size={16} />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[var(--orange)]/25 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[var(--navy-3)] blur-3xl" />
        <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:pb-24 lg:pt-16">
          <div>
            <p className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-bold text-white/85">
              <MapPin size={15} className="text-[var(--orange-2)]" /> القاهرة
              <span className="text-white/30">•</span> مصور منتجات وريلز
              <span className="text-white/30">•</span> مصمم جرافيك وموشن
            </p>
            <h1 className="mt-5 text-[clamp(2rem,8.5vw,3.9rem)] font-black leading-[1.25] text-white">
              بساعد محلات الأجهزة <span className="text-[var(--orange-2)]">تبيع</span> بصور وريلز وإعلانات جاهزة
            </h1>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
              أنا moez. بصوّر المنتج، وأعمل الريل والتصميم والموشن،
              وأجهّز الإعلان لفيسبوك وشاشات الأوت دور — من مكان واحد وبأسلوب واحد.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {waButton("كلمني واتساب")}
              <a href={BEHANCE} target="_blank" rel="noopener" className="relative z-10 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-extrabold text-[var(--navy)] transition hover:bg-white/90 active:scale-[.98]">
                شوف الشغل على بيهانس <ArrowUpLeft size={18} className="text-[var(--orange)]" />
              </a>
            </div>

            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-extrabold text-white">
              <a href={WHATSAPP} target="_blank" rel="noopener" aria-label={`واتساب ${PHONE_DISPLAY}`} className="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full py-1 transition hover:text-[var(--orange-2)]">
                <WhatsAppIcon size={26} />
                <span dir="ltr" className="tracking-wide">{PHONE_DISPLAY}</span>
              </a>
              <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="صفحة فيسبوك E-MARKETING PROS" className="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full py-1 transition hover:text-[var(--orange-2)]">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#1877f2] text-white">
                  <Facebook size={14} fill="currentColor" />
                </span>
                <span dir="ltr">E-MARKETING PROS</span>
              </a>
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="لينكدإن mahmoudmoez"
                className="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 font-extrabold text-white transition hover:border-[#0a66c2] hover:bg-white/10 active:scale-[.98]">
                <LinkedInIcon size={24} /> لينكدإن <span dir="ltr" className="text-sm font-bold text-white/60">mahmoudmoez</span>
              </a>
              <a href={FACEBOOK_PERSONAL} target="_blank" rel="noopener" aria-label="فيسبوك M.MO3Z"
                className="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 font-extrabold text-white transition hover:border-[#1877f2] hover:bg-white/10 active:scale-[.98]">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1877f2] text-white">
                  <Facebook size={14} fill="currentColor" />
                </span>
                فيسبوك <span dir="ltr" className="text-sm font-bold text-white/60">M.MO3Z</span>
              </a>
              <a href={TELEGRAM} target="_blank" rel="noopener" aria-label="تلجرام M_mo3z"
                className="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 font-extrabold text-white transition hover:border-[#229ed9] hover:bg-white/10 active:scale-[.98]">
                <TelegramIcon size={24} /> تلجرام <span dir="ltr" className="text-sm font-bold text-white/60">M_mo3z</span>
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-white/70">
              {["تصوير منتجات", "ريلز", "موشن أوت دور", "فيديو AI", "إعلانات ممولة"].map((t) => (
                <li key={t}>
                  <a href={BEHANCE} target="_blank" rel="noopener" className="relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full py-1 transition hover:text-white">
                    <BadgeCheck size={16} className="text-[var(--orange-2)]" /> {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <a href={BEHANCE} target="_blank" rel="noopener" className="relative z-10 col-span-2 block aspect-[16/10] cursor-pointer overflow-hidden rounded-3xl ring-1 ring-white/15 transition active:scale-[.99]">
                <img src={imgA} alt="M moez ✪" className="h-full w-full object-cover" />
              </a>
              <a href={BEHANCE} target="_blank" rel="noopener" className="relative z-10 block aspect-[4/5] cursor-pointer overflow-hidden rounded-3xl ring-1 ring-white/15 transition active:scale-[.99]">
                <img src={imgB} alt="M moez ✪" className="h-full w-full object-cover" />
              </a>
              <a href={BEHANCE} target="_blank" rel="noopener" className="relative z-10 block aspect-[4/5] cursor-pointer overflow-hidden rounded-3xl ring-1 ring-white/15 transition active:scale-[.99]">
                <img src={imgC} alt="M moez ✪" className="h-full w-full object-cover" />
              </a>
            </div>
            <a href={BEHANCE} target="_blank" rel="noopener" className="relative z-10 mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 font-extrabold text-white transition hover:bg-white/10 active:scale-[.99]">
              <span><span dir="ltr">M moez ✪</span> — صور المشاريع والريلز على بيهانس</span>
              <ArrowUpLeft size={20} className="shrink-0 text-[var(--orange-2)]" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)]">
        <div className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
          <a href={BEHANCE} target="_blank" rel="noopener"
            className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl transition active:scale-[.99]">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--navy)] text-sm font-black text-white" dir="ltr">Be</span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-black text-[var(--ink)]">M moez ✪</span>
              <span className="block truncate text-sm font-semibold text-[var(--muted)]" dir="ltr">behance.net/m_moez</span>
            </span>
            <ArrowUpLeft className="ms-auto shrink-0 text-[var(--orange)]" size={22} />
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[var(--paper)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <h2 className="text-[clamp(1.7rem,6vw,2.6rem)] font-black text-[var(--navy)]">خدماتي</h2>
          <p className="mt-2 max-w-2xl leading-8 text-[var(--muted)]">
            كل اللي المحل محتاجه عشان يعرض ويبيع: من صورة المنتج لحد الإعلان الممول.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <a key={s.title} href={s.href} className="group relative z-10 block cursor-pointer rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:border-[var(--orange)]/60 active:scale-[.99]">
                <div className="flex items-start justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${i % 2 ? "bg-[var(--navy)] text-white" : "bg-[var(--orange)] text-white"}`}>
                    <s.icon size={24} />
                  </span>
                  <span className="text-sm font-black text-[var(--line)]" dir="ltr">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-black text-[var(--navy)]">{s.title}</h3>
                <p className="mt-1.5 leading-7 text-[var(--muted)]">{s.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-extrabold text-[var(--orange)]">
                  شوف الأعمال في القسم <ArrowUpLeft size={17} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-[var(--navy)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <h2 className="text-[clamp(1.7rem,6vw,2.6rem)] font-black text-white">أعمال مختارة</h2>
              <p className="mt-2 max-w-2xl leading-8 text-white/70">
                الأعمال متقسمة حسب النوع، وكل كارت بيفتح المشروع نفسه على بيهانس في تاب جديدة.
              </p>
            </div>
            <a href={BEHANCE} target="_blank" rel="noopener"
              className="ms-auto inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 font-extrabold text-white hover:bg-white/10">
              كل الشغل على بيهانس <ArrowUpLeft size={17} />
            </a>
          </div>

          <nav aria-label="أقسام الأعمال" className="mt-7 flex flex-wrap gap-2">
            {categories.map((c) => (
              <a key={c.id} href={`#${c.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-extrabold text-white transition hover:border-[var(--orange)] hover:bg-white/10 active:scale-[.98]">
                <c.icon size={16} className="text-[var(--orange-2)]" /> {c.title}
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-black text-white/75">{c.items.length}</span>
              </a>
            ))}
          </nav>

          {categories.map((c) => (
            <div key={c.id} id={c.id} className="mt-12 first:mt-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[var(--orange)] text-white">
                  <c.icon size={22} />
                </span>
                <h3 className="text-[clamp(1.35rem,5vw,1.9rem)] font-black text-white">{c.title}</h3>
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-extrabold text-white/75">{c.items.length} أعمال</span>
                <span aria-hidden className="hidden h-px min-w-8 flex-1 bg-white/15 sm:block" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 xl:grid-cols-4">
                {c.items.map((p, i) => (
                  <a key={p.href} href={p.href} target="_blank" rel="noopener"
                    aria-label={`${p.name} — ${c.title} على بيهانس`}
                    className="group relative z-10 flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[var(--navy-2)] transition hover:border-[var(--orange)]/60 hover:bg-[var(--navy-3)] active:scale-[.99] sm:rounded-3xl">
                    <span className="block overflow-hidden bg-[var(--navy-3)]">
                      <img src={workThumbs[p.href]} alt={p.name} loading="lazy"
                        className="h-[170px] w-full object-cover object-center transition duration-300 group-hover:scale-[1.03] sm:h-[190px]" />
                    </span>
                    <span className="flex flex-1 flex-col p-3 sm:p-4">
                      <span className="flex items-center justify-between">
                        <span className="text-xs font-black text-[var(--orange-2)] sm:text-sm" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-white transition group-hover:bg-[var(--orange)] sm:h-8 sm:w-8">
                          <ArrowUpLeft size={15} />
                        </span>
                      </span>
                      <span className="mt-2 text-[15px] font-black leading-6 text-white [overflow-wrap:anywhere] sm:text-base sm:leading-7">{p.name}</span>
                      <span className="mt-0.5 hidden text-[12px] font-semibold leading-5 text-white/45 [overflow-wrap:anywhere] sm:block" dir="ltr">{p.slug}</span>
                      <span className="mt-auto pt-2.5 text-[13px] font-extrabold leading-5 text-[var(--orange-2)] sm:text-sm">{c.title} · افتح على بيهانس</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="bg-[var(--cream)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <h2 className="text-[clamp(1.7rem,6vw,2.6rem)] font-black text-[var(--navy)]">الباكدجات</h2>
          <p className="mt-2 max-w-2xl leading-8 text-[var(--muted)]">
            أسعار واضحة من الأول. اختار اللي يناسب حجم محلك، ولو محتاج حاجة مختلفة كلمني ونظبطها.
          </p>
          <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
            {packages.map((p) => (
              <article key={p.name}
                className={`flex flex-col rounded-[1.75rem] p-6 sm:p-7 ${p.featured
                  ? "bg-[var(--navy)] text-white shadow-[0_24px_50px_rgba(10,22,51,.35)] ring-2 ring-[var(--orange)]"
                  : "border border-[var(--line)] bg-white"}`}>
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl ${p.featured ? "bg-[var(--orange)] text-white" : "bg-[var(--cream)] text-[var(--orange)]"}`}>
                    <p.icon size={22} />
                  </span>
                  <h3 className={`text-lg font-black ${p.featured ? "text-white" : "text-[var(--navy)]"}`}>{p.name}</h3>
                  {p.featured && (
                    <span className="ms-auto rounded-full bg-[var(--orange)] px-3 py-1 text-xs font-black text-white">الأكثر طلباً</span>
                  )}
                </div>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                  <span className={`text-[clamp(2rem,7vw,2.7rem)] font-black leading-none ${p.featured ? "text-white" : "text-[var(--navy)]"}`}>{p.price}</span>
                  <span className={`font-extrabold ${p.featured ? "text-white/70" : "text-[var(--muted)]"}`}>جنيه</span>
                </p>
                <ul className="mt-5 space-y-2.5">
                  {p.items.map((it) => (
                    <li key={it} className={`flex items-start gap-2 font-bold leading-7 ${p.featured ? "text-white/90" : "text-[var(--ink)]"}`}>
                      <CheckIcon /> {it}
                    </li>
                  ))}
                </ul>
                <p className={`mt-4 text-sm leading-7 ${p.featured ? "text-white/65" : "text-[var(--muted)]"}`}>{p.note}</p>
                <div className="mt-auto pt-6 [&>a]:w-full">
                  {waButton(`احجز ${p.name}`, !p.featured)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[var(--navy)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <h2 className="text-[clamp(1.7rem,6vw,2.6rem)] font-black leading-snug text-white">
                عندك محل أجهزة وعايز محتوى يبيع؟
              </h2>
              <p className="mt-3 max-w-xl leading-8 text-white/70">
                ابعتلي على واتساب وقولي عندك إيه وعايز تعرض إيه، وأقولك أنسب باكدج ليك.
                أو شوف الشغل كله الأول على بيهانس.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {waButton("كلمني واتساب")}
                <a href={FACEBOOK} target="_blank" rel="noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1877f2] px-6 py-3.5 font-extrabold text-white transition active:scale-[.98]">
                  <Facebook size={20} fill="currentColor" /> <span dir="ltr">E-MARKETING PROS</span>
                </a>
                <a href={BEHANCE} target="_blank" rel="noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-extrabold text-white hover:bg-white/10">
                  شوف الشغل على بيهانس <ArrowUpLeft size={18} />
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="لينكدإن mahmoudmoez"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0a66c2] px-6 py-3.5 font-extrabold text-white transition active:scale-[.98]">
                  <Linkedin size={20} fill="currentColor" /> لينكدإن
                </a>
                <a href={FACEBOOK_PERSONAL} target="_blank" rel="noopener" aria-label="فيسبوك M.MO3Z"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1877f2] bg-[#1877f2]/15 px-6 py-3.5 font-extrabold text-white transition hover:bg-[#1877f2]/30 active:scale-[.98]">
                  <Facebook size={20} fill="currentColor" /> فيسبوك <span dir="ltr">M.MO3Z</span>
                </a>
                <a href={TELEGRAM} target="_blank" rel="noopener" aria-label="تلجرام M_mo3z"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#229ed9] px-6 py-3.5 font-extrabold text-white transition active:scale-[.98]">
                  <Send size={19} fill="currentColor" /> تلجرام
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[var(--navy-2)] p-5 sm:p-6">
              <a href={WHATSAPP} target="_blank" rel="noopener"
                className="flex items-center gap-3.5 rounded-2xl bg-white/5 p-4 transition hover:bg-white/10 active:scale-[.99]">
                <WhatsAppIcon size={44} />
                <span className="min-w-0 leading-tight">
                  <span className="block text-sm font-bold text-white/60">موبايل وواتساب</span>
                  <span className="block text-xl font-black tracking-wide text-white" dir="ltr">{PHONE_DISPLAY}</span>
                </span>
                <span className="ms-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25d366] px-4 py-2 text-sm font-black text-[#06351b]">
                  <Phone size={15} /> واتساب
                </span>
              </a>

              <a href={FACEBOOK} target="_blank" rel="noopener"
                className="mt-3 flex items-center gap-3.5 rounded-2xl bg-white/5 p-4 transition hover:bg-white/10 active:scale-[.99]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1877f2] text-white">
                  <Facebook size={24} fill="currentColor" />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block text-sm font-bold text-white/60">صفحة فيسبوك</span>
                  <span className="block truncate text-lg font-black text-white" dir="ltr">E-MARKETING PROS</span>
                </span>
                <ArrowUpLeft className="ms-auto shrink-0 text-white/60" size={20} />
              </a>

              <a href={BEHANCE} target="_blank" rel="noopener"
                className="mt-3 flex items-center gap-3.5 rounded-2xl bg-white/5 p-4 transition hover:bg-white/10 active:scale-[.99]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-sm font-black text-[var(--navy)]" dir="ltr">Be</span>
                <span className="min-w-0 leading-tight">
                  <span className="block text-sm font-bold text-white/60">بيهانس</span>
                  <span className="block truncate text-lg font-black text-white">أعمالي على بيهانس</span>
                </span>
                <ArrowUpLeft className="ms-auto shrink-0 text-white/60" size={20} />
              </a>

              <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="لينكدإن mahmoudmoez"
                className="mt-3 flex items-center gap-3.5 rounded-2xl bg-white/5 p-4 transition hover:bg-white/10 active:scale-[.99]">
                <LinkedInIcon size={44} />
                <span className="min-w-0 leading-tight">
                  <span className="block text-sm font-bold text-white/60">لينكدإن</span>
                  <span className="block truncate text-lg font-black text-white" dir="ltr">mahmoudmoez</span>
                </span>
                <ArrowUpLeft className="ms-auto shrink-0 text-white/60" size={20} />
              </a>

              <a href={FACEBOOK_PERSONAL} target="_blank" rel="noopener" aria-label="فيسبوك M.MO3Z"
                className="mt-3 flex items-center gap-3.5 rounded-2xl bg-white/5 p-4 transition hover:bg-white/10 active:scale-[.99]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1877f2] text-white">
                  <Facebook size={24} fill="currentColor" />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block text-sm font-bold text-white/60">فيسبوك</span>
                  <span className="block truncate text-lg font-black text-white" dir="ltr">M.MO3Z</span>
                </span>
                <ArrowUpLeft className="ms-auto shrink-0 text-white/60" size={20} />
              </a>

              <a href={TELEGRAM} target="_blank" rel="noopener" aria-label="تلجرام M_mo3z"
                className="mt-3 flex items-center gap-3.5 rounded-2xl bg-white/5 p-4 transition hover:bg-white/10 active:scale-[.99]">
                <TelegramIcon size={44} />
                <span className="min-w-0 leading-tight">
                  <span className="block text-sm font-bold text-white/60">تلجرام</span>
                  <span className="block truncate text-lg font-black text-white" dir="ltr">M_mo3z</span>
                </span>
                <ArrowUpLeft className="ms-auto shrink-0 text-white/60" size={20} />
              </a>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-[var(--navy-2)] p-5 sm:p-6">
            <h3 className="text-lg font-black text-white">سجّل طلب خدمة</h3>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <label className="min-w-0 flex-1 text-sm font-bold text-white/70">
                اسمك أو اسم المحل
                <input value={requestName} onChange={(e) => setRequestName(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 font-bold text-white outline-none placeholder:text-white/35 focus:border-[var(--orange)]"
                  placeholder="مثال: محلات النور" />
              </label>
              <label className="min-w-0 flex-1 text-sm font-bold text-white/70">
                الخدمة المطلوبة
                <select value={requestService} onChange={(e) => setRequestService(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[var(--navy)] px-4 py-3 font-bold text-white outline-none focus:border-[var(--orange)]">
                  {services.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                </select>
              </label>
              <button type="button" onClick={addRequest} disabled={requestBusy}
                className="self-end rounded-full bg-[var(--orange)] px-6 py-3.5 font-extrabold text-white transition active:scale-[.98] disabled:opacity-60">
                {requestBusy ? "بيتسجل…" : "سجّل الطلب"}
              </button>
            </div>
            {requestStatus && <p className="mt-3 font-bold text-white/80" role="status">{requestStatus}</p>}
            {requests.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {requests.map((r) => (
                  <li key={r.id} className="max-w-full rounded-full bg-white/5 px-3.5 py-1.5 text-sm font-bold text-white/85 [overflow-wrap:anywhere]">
                    {r.value?.name} — {r.value?.service}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <footer className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-6 text-sm font-bold text-white/55">
            <span>moez</span>
            <span className="inline-flex items-center gap-1"><MapPin size={14} /> القاهرة</span>
            <a href={WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white">
              <WhatsAppIcon size={18} /> <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
            <a href={FACEBOOK} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white">
              <Facebook size={15} fill="currentColor" /> <span dir="ltr">E-MARKETING PROS</span>
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="لينكدإن mahmoudmoez" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white">
              <LinkedInIcon size={18} /> لينكدإن
            </a>
            <a href={FACEBOOK_PERSONAL} target="_blank" rel="noopener" aria-label="فيسبوك M.MO3Z" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white">
              <Facebook size={15} fill="currentColor" /> فيسبوك <span dir="ltr">M.MO3Z</span>
            </a>
            <a href={TELEGRAM} target="_blank" rel="noopener" aria-label="تلجرام M_mo3z" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white">
              <TelegramIcon size={18} /> تلجرام
            </a>
            <a href={BEHANCE} target="_blank" rel="noopener" className="ms-auto inline-flex items-center gap-1 text-white/80 hover:text-white" dir="ltr">
              Behance <ArrowUpLeft size={15} />
            </a>
          </footer>
        </div>
      </section>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"
      className="mt-1 shrink-0 text-[var(--orange)]">
      <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

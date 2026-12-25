/* =========================================================
   PEARL Laptop - السكربت المشترك للصفحتين
   ========================================================= */

/* ---------- 1) الإعدادات ---------- */
const CONFIG = {
  whatsapp: "963988701803",            // 0988701803 بالصيغة الدولية
  phone: "0988701803",
  facebook: "https://www.facebook.com/profile.php?id=100063507293638",   // صفحة المحل الرسمية
  address: "السويداء - الشارع المحوري، مقابل حلويات خضير، فوق بيت الغوفر"
};

/* ---------- 2) الأجهزة ----------
   price: السعر بالدولار (رقم فقط، مثل 250) - عدّله بسهولة؛ اتركه 0 لإظهار "السعر عند الاستفسار"
   أول 6 أجهزة تظهر في الصفحة الرئيسية، والكل يظهر في all-laptops.html
   images: ألبوم صور الجهاز (مصفوفة، من 1 إلى أي عدد). ضع صورك في مجلد images بجانب الملفات
           واستبدل المسارات أو احتفظ بنفس الأسماء. أي صورة غير موجودة يظهر مكانها رسم تجريبي.
           (يمكن أيضاً استخدام image:"..." لصورة واحدة)
   category: study | design | gaming */
const CATEGORIES = { all:"الكل", gaming:"ألعاب", design:"تصميم ومونتاج", study:"دراسة وأعمال" };

const LAPTOPS = [
  // === أول 6 أجهزة تظهر في الصفحة الرئيسية ===

  { name:"ASUS TUF Gaming FX505", price:700, category:"gaming", images:["Image/AZUZ-TUF.jpeg", "Image/AZUZ-TUF-F.jpeg", "Image/AZUZ-TUF-N.jpeg"],
    summary:"لابتوب ألعاب ومونتاج ثقيل بأداء عالي وتبريد احترافي",
    cpu:"Intel Core i7-9750H (الجيل التاسع)", ram:"16GB", storage:"512GB SSD",
    gpu:"NVIDIA GeForce GTX 1650 4GB + Intel HD 2GB", screen:"15.6 إنش Full HD IPS",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Dell Precision 3561 - 9NV7JQB", price:550, category:"design", images:["Image/dell-cori-i5-th11-H.jpeg", "Image/dell-cori-i5-th11-H-F.jpeg", "Image/dell-cori-i5-th11-H-N.jpeg"],
    summary:"محطة عمل قوية للتصميم الهندسي والمونتاج الاحترافي",
    cpu:"Intel Core i5-11500H (الجيل الحادي عشر)", ram:"16GB", storage:"256GB SSD",
    gpu:"NVIDIA T600 4GB + Intel UHD Graphics", screen:"15.6 إنش Full HD (1920 × 1080)",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Lenovo ThinkPad E15 - AT91TC3", price:380, category:"design", images:["Image/LENOVO-cori-i5-th11.jpeg", "Image/LENOVO-thinkpad-F.jpeg", "Image/LENOVO-cori-i5-th11-N.jpeg"],
    summary:"خيار مثالي للمصممين والطلاب بشاشة واسعة وكرت جرافيك سلس",
    cpu:"Intel Core i5 (الجيل الحادي عشر)", ram:"8GB", storage:"256GB SSD",
    gpu:"Intel Iris Xe Graphics", screen:"15.6 إنش Full HD (1920 × 1080)",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Lenovo IdeaPad 320", price:475, category:"design", images:["Image/LENOVO-cori-i7-th7.jpeg", "Image/LENOVO-cori-i7-th7-F.jpeg", "Image/LENOVO-cori-i7-th7-N.jpeg"],
    summary:"أداء قوي للتصميم الجرافيكي وتعدد المهام بذاكرة 16 جيجا",
    cpu:"Intel Core i7-7500U (الجيل السابع)", ram:"16GB", storage:"256GB SSD",
    gpu:"NVIDIA GeForce 940MX 4GB + Intel HD 2GB", screen:"15.6 إنش Full HD",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Dell Vostro - AT91TC3 (10th Gen)", price:280, category:"design", images:["Image/dell-cori-i5-th10.jpeg", "Image/dell-cori-i5-th10-F.jpeg", "images/dell-latitude-e5470-3.jpg"],
    summary:"أداء حديث من الجيل العاشر مع كرت شاشة منفصل للتصميم",
    cpu:"Intel Core i5-10210U (الجيل العاشر)", ram:"8GB", storage:"256GB SSD",
    gpu:"AMD Radeon RX 640 + Intel UHD Graphics", screen:"15.6 إنش Full HD",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Dell Latitude 3500", price:260, category:"study", images:["Image/dell-cori-i5-th8.jpeg", "images/dell-latitude-e5470-2.jpg", "Image/dell-cori-i5-th8-N.jpeg"],
    summary:"لابتوب موثوق وسريع للطلاب والأعمال اليومية",
    cpu:"Intel Core i5-8265U (الجيل الثامن)", ram:"8GB", storage:"240GB SSD",
    gpu:"Intel UHD Graphics 620 (2GB)", screen:"15.6 إنش Full HD",
    condition:"اوبن يوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  // === باقي الأجهزة تظهر في صفحة عرض الكل (View All) ===

  { name:"Lenovo IdeaPad 3 - ARCN35WW", price:360, category:"design", images:["Image/LENOVO-AMD.jpeg", "Image/LENOVO-AMD-RADEON-F.jpeg", "images/dell-latitude-e5470-3.jpg"],
    summary:"سرعة عالية في المعالجة والتصميم بمعالج Ryzen 7",
    cpu:"AMD Ryzen 7", ram:"8GB", storage:"256GB SSD",
    gpu:"AMD Radeon RX Graphics", screen:"15.6 إنش Full HD",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"مع كرتونة الاصلية" },

  { name:"Lenovo IdeaPad L340 - 81LW", price:270, category:"design", images:["Image/Gemini_Generated_Image-1.jpeg", "Image/LENOVO-AMD-F.jpeg", "Image/LENOVO-RYZEN-5-N.jpeg"],
    summary:"أداء متوازن للتصميم والعمل اليومي بشاشة واسعة",
    cpu:"AMD Ryzen 5 (الجيل التاسع)", ram:"8GB", storage:"256GB SSD",
    gpu:"AMD Radeon Graphics 2GB", screen:"15.6 إنش Full HD",
    condition:"مستعمل - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Dell Inspiron 15 3000", price:300, category:"study", images:["Image/dell-cori-i5-th8-AMD.jpeg", "images/dell-latitude-e5470-2.jpg", "images/dell-latitude-e5470-3.jpg"],
    summary:"شاشة واسعة للاستخدام اليومي والدراسة والعمل المكتبي",
    cpu:"Intel Core i5 (الجيل الثامن)", ram:"8GB", storage:"240GB SSD",
    gpu:"AMD Radeon R5 + Intel HD 620", screen:"15.6 إنش HD",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"HP ProBook 650 G2", price:280, category:"study", images:["Image/HB-cori-i7-th6.jpeg", "images/dell-latitude-e5470-2.jpg", "images/dell-latitude-e5470-3.jpg"],
    summary:"جهاز أعمال قوي بمعالج i7 وشاشة مريحة للمحاسبة والدراسة",
    cpu:"Intel Core i7-6600U (الجيل السادس)", ram:"8GB", storage:"256GB SSD",
    gpu:"AMD Radeon 2GB + Intel HD 2GB", screen:"15.6 إنش Full HD",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Dell Vostro - AT91TC3 (8th Gen)", price:270, category:"study", images:["Image/dell-cori-i5-th8.jpeg", "images/dell-latitude-e5470-2.jpg", "images/dell-latitude-e5470-3.jpg"],
    summary:"لابتوب عملي للدراسة والأعمال المكتبية بكرت شاشة إضافي",
    cpu:"Intel Core i5 (الجيل الثامن)", ram:"8GB", storage:"256GB SSD",
    gpu:"AMD Radeon 540 + Intel HD Graphics", screen:"14.3 إنش HD",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"مع كرتونة الاصلية" },

  { name:"HP ProBook 450", price:260, category:"study", images:["Image/Gemini_Generated_Image-3.jpeg", "images/dell-latitude-e5470-2.jpg", "Image/HP-cori-i5-th7-N.jpeg"],
    summary:"جهاز أعمال متين للدراسة والمكتب",
    cpu:"Intel Core i5-7200U (الجيل السابع)", ram:"8GB", storage:"256GB SSD",
    gpu:"Intel HD 2GB", screen:"15.6 إنش HD",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Dell Latitude 5480", price:300, category:"study", images:["Image/dell-cori-i5-th7.jpeg", "images/dell-latitude-e5470-2.jpg", "Image/dell-cori-i5-th7-N.jpeg"],
    summary:"جهاز أعمال متين وخفيف للتنقل والدراسة بكرت شاشة منفصل",
    cpu:"Intel Core i5 (الجيل السابع)", ram:"8GB", storage:"256GB SSD",
    gpu:"NVIDIA GeForce 930MX + Intel HD 620", screen:"14 إنش Full HD",
    condition:"مستعمل - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Dell Latitude E5470", price:260, category:"study", images:["Image/dell.jpeg", "Image/dell-cori-i7-th6-F.jpeg", "Image/dell-cori-i7-th6-N.jpeg"],
    summary:"خفيف الوزن وعالي الاعتمادية للطلاب والتنقل اليومي",
    cpu:"Intel Core i7-6600U (الجيل السادس)", ram:"8GB", storage:"256GB SSD",
    gpu:"Intel HD 2GB", screen:"14 إنش Full HD",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Toshiba Satellite R50", price:220, category:"study", images:["Image/TOSHIBA.jpeg", "Image/TOSHIBA-N.jpeg", "images/dell-latitude-e5470-3.jpg"],
    summary:"خيار اقتصادي عملي للدراسة والتصفح والأعمال المكتبية",
    cpu:"Intel Core i5-6200U (الجيل السادس)", ram:"8GB", storage:"256GB SSD",
    gpu:"Intel HD Graphics 520", screen:"15.6 إنش HD",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },

  { name:"Dynabook Satellite Pro (Touch)", price:150, category:"study", images:["images/dell-latitude-e5470-1.jpg", "images/dell-latitude-e5470-2.jpg", "images/dell-latitude-e5470-3.jpg"],
    summary:"جهاز مدمج بشاشة لمس خفيف جداً للتنقل والدراسة",
    cpu:"Intel Celeron th(10)", ram:"4GB", storage:"120GB SSD",
    gpu:"Intel HD 2GB", screen:"11.6 إنش تاتش (شاشة لمس)",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"شاشة لمس (Touch)" },

  { name:"Fujitsu - OHR", price:260, category:"gaming", images:["Image/Gemini_Generated_Image.jpeg", "Image/FIJTSZO-F.jpeg", "Image/FUJETSO-N.jpeg"],
    summary:"لابتوب ألعاب ومونتاج ثقيل بأداء عالي وتبريد احترافي",
    cpu:"Intel Core i7-6820 HQ (الجيل السادس)", ram:"8GB", storage:"256GB SSD",
    gpu:"NVIDIA QUADRO 4GB + Intel HD 2GB", screen:"15.6 إنش Full HD IPS",
    condition:"اوبن بوكس - بحالة ممتازة", extras:"شاحن أوريجينال + حقيبة", note:"" },


];

const ACCESSORIES = [
  { name:"حقائب لابتوب", desc:"حقائب يد وظهر بمقاسات متعددة تحمي جهازك.",
    icon:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>' },
  { name:"شواحن أصلية", desc:"شواحن أصلية مناسبة لمختلف أنواع الأجهزة.",
    icon:'<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>' },
  { name:"ماوسات", desc:"ماوسات سلكية ولاسلكية للعمل والألعاب.",
    icon:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>' },
  { name:"فلاشات", desc:"ذواكر فلاش بسعات متنوعة لحفظ ونقل ملفاتك.",
    icon:'<rect x="7" y="9" width="10" height="12" rx="2"/><path d="M9 9V3h6v6M11 6h.01M13 6h.01"/>' }
];

/* ---------- عروض الكريسماس والأعياد ----------
   base: اسم جهاز موجود في LAPTOPS تماماً (تؤخذ منه المواصفات)
   newPrice: السعر بعد الخصم (رقم). السعر القديم يؤخذ تلقائياً من سعر الجهاز في LAPTOPS (أو ضع oldPrice يدوياً)
   badge: الشارة الذهبية على البطاقة | gift: الهدية (تُضاف إلى الملحقات) */
const OFFER_CURRENCY = "$";
const OFFERS = [
  { base:"Dell Latitude E5470", newPrice:220,
    badge:"خصم خاص + حقيبة وماوس هدية", gift:"حقيبة وماوس هدية" },
  { base:"ASUS TUF Gaming FX505", newPrice:660,
    badge:"خصم العيد + ماوس ألعاب هدية", gift:"ماوس ألعاب هدية" },
  { base:"Lenovo IdeaPad 320", newPrice:430,
    badge:"خصم خاص + حقيبة وماوس هدية", gift:"حقيبة وماوس هدية" }
].map(o => {
  const b = LAPTOPS.find(l => l.name === o.base) ||
    { name:o.base, category:"study", images:[], summary:"", cpu:"-", ram:"-", storage:"-", gpu:"-", screen:"-", condition:"-", extras:"" };
  return { ...b, ...o,
    oldPrice: o.oldPrice ?? b.price,
    title: `عرض الكريسماس - ${b.name}`,
    extras: [b.extras, o.gift].filter(Boolean).join(" + "),
    note: "عرض لفترة محدودة وحتى نفاد الكمية. الأسعار قابلة للتأكيد عبر واتساب." };
});

// احذف أي خدمة لا يقدمها المركز أو أضف غيرها
const SERVICES = [
  { icon:"🔍", name:"فحص وتشخيص الأعطال", desc:"تحديد سبب المشكلة قبل البدء بالإصلاح." },
  { icon:"🖥️", name:"تبديل الشاشات", desc:"استبدال الشاشات المكسورة أو المتضررة." },
  { icon:"⚡", name:"ترقية الرام والهارد", desc:"تسريع جهازك بتركيب SSD وزيادة الذاكرة." },
  { icon:"🌀", name:"تنظيف وتبريد", desc:"تنظيف المراوح وتغيير المعجون الحراري." },
  { icon:"💿", name:"أنظمة وبرامج", desc:"تثبيت أنظمة التشغيل والتعريفات والبرامج." },
  { icon:"🔋", name:"بطاريات ولوحات مفاتيح", desc:"تبديل البطاريات ولوحات المفاتيح ومداخل الشحن." }
];

/* ---------- 3) أدوات ---------- */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const waLink = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const priceMsg = l => `مرحباً مركز اللؤلؤة، أريد طلب اللابتوب: ${l.name}\n${l.price ? "السعر المعروض: " + l.price + OFFER_CURRENCY + "\n" : ""}هل هو متوفر حالياً؟`;
const waIcon = '<svg><use href="#i-wa"/></svg>';
const money = n => `<bdi class="en">${n}${OFFER_CURRENCY}</bdi>`;
const offPct = o => Math.round((1 - o.newPrice / o.oldPrice) * 100);
const offerMsg = o => `مرحباً مركز اللؤلؤة، أريد الاستفادة من ${o.title}\nالسعر بعد الخصم: ${o.newPrice}${OFFER_CURRENCY} (بدل ${o.oldPrice}${OFFER_CURRENCY})\n${o.gift ? "مع " + o.gift + "\n" : ""}هل العرض ما زال متوفراً؟`;
const msgFor = (l, kind) => kind === "o" ? offerMsg(l) : priceMsg(l);
const priceBlock = l => l.price ? `<span class="lbl">السعر</span> <b class="amount">${money(l.price)}</b>` : `<span class="lbl">السعر عند الاستفسار</span>`;

/* الأيقونات والتدرجات المشتركة */
document.body.insertAdjacentHTML("afterbegin", `
<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">
  <defs>
    <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d7d7dc"/><stop offset="1" stop-color="#4a4a52"/></linearGradient>
    <radialGradient id="glowR" cx=".5" cy=".5" r=".6"><stop stop-color="#ff1e27" stop-opacity=".9"/><stop offset="1" stop-color="#ff1e27" stop-opacity="0"/></radialGradient>
  </defs>
  <symbol id="i-wa" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8Z"/><path fill="currentColor" d="M8.6 7.3c.4 0 .6 0 .8.5l.9 2.1c.1.3 0 .5-.2.8l-.6.7c.9 1.7 2.2 2.9 4 3.7l.7-.9c.2-.3.5-.3.8-.2l2 1c.3.1.4.3.4.5 0 1.1-.9 2.1-2 2.2-1.2.2-3.2-.2-5.5-2.1-2.1-1.9-3.1-3.7-3-5.2.1-1.5 1.1-3.1 1.7-3.1Z"/></symbol>
  <symbol id="i-fb" viewBox="0 0 24 24"><path fill="currentColor" d="M14 22v-8h3l.5-3.5H14V8.3c0-1 .4-1.8 1.9-1.8h1.8V3.3S16.3 3 15 3c-2.8 0-4.5 1.7-4.5 4.7v2.8h-3V14h3v8Z"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5" fill="currentColor"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></g></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></symbol>
</svg>`);

/* رسم بديل للجهاز (يظهر عند عدم وجود صورة) */
function keyboardSVG(){
  let keys = "";
  for(let r = 0; r < 5; r++){
    const y = 56 + r * 16.5, left = 80 - (y - 50) * .28, width = 160 + (y - 50) * .56, cw = width / 12;
    for(let c = 0; c < 12; c++){
      const hot = (r === 4 && c === 5) || (r === 1 && c === 0);
      keys += `<rect x="${(left + c * cw + 1).toFixed(1)}" y="${y.toFixed(1)}" width="${(cw - 2).toFixed(1)}" height="12" rx="2" fill="${hot ? "#e50914" : "#fff"}" opacity="${hot ? 1 : .17}"/>`;
    }
  }
  return `<svg class="laptop" viewBox="0 0 320 200" aria-hidden="true">
    <path d="M72 36h176l40 136H32Z" fill="url(#metal)"/>
    <path d="M80 48h160l32 118H48Z" fill="#0b0b0e"/>
    ${keys}
    <rect x="130" y="142" width="60" height="20" rx="3" fill="#1d1d22" stroke="#3b3b42"/>
  </svg>`;
}
function sideSVG(){
  return `<svg class="laptop" viewBox="0 0 320 200" aria-hidden="true">
    <path d="M20 130h280l-6 18c-1 3-4 5-7 5H33c-3 0-6-2-7-5Z" fill="url(#metal)"/>
    <rect x="62" y="26" width="9" height="108" rx="3.5" fill="url(#metal)" transform="rotate(12 66 130)"/>
    <rect x="190" y="136" width="16" height="5" rx="2" fill="#0b0b0e"/>
    <rect x="214" y="136" width="16" height="5" rx="2" fill="#0b0b0e"/>
    <rect x="238" y="136" width="30" height="5" rx="2" fill="#0b0b0e"/>
    <circle cx="282" cy="139" r="2.5" fill="#ff1e27"/>
  </svg>`;
}
function laptopSVG(cat, v = 0){
  if(v === 1) return keyboardSVG();
  if(v === 2) return sideSVG();
  const scenes = {
    gaming:`<circle cx="160" cy="84" r="46" fill="url(#glowR)"/><path d="M78 118l34-34 30 20 38-44 34 34 22-14" fill="none" stroke="#ff1e27" stroke-width="3.5" stroke-linejoin="round"/><circle cx="160" cy="84" r="7" fill="#fff"/>`,
    design:`<rect x="82" y="44" width="30" height="82" rx="4" fill="#e50914"/><rect x="122" y="66" width="30" height="60" rx="4" fill="#fff"/><rect x="162" y="52" width="30" height="74" rx="4" fill="#8b8b94"/><circle cx="224" cy="68" r="17" fill="none" stroke="#ff1e27" stroke-width="5"/><rect x="204" y="100" width="40" height="8" rx="4" fill="#ff1e27"/>`,
    study:`<rect x="80" y="36" width="160" height="12" rx="3" fill="#e50914"/><rect x="80" y="62" width="120" height="7" rx="3" fill="#fff" opacity=".85"/><rect x="80" y="80" width="150" height="7" rx="3" fill="#8b8b94"/><rect x="80" y="98" width="100" height="7" rx="3" fill="#8b8b94"/><rect x="80" y="116" width="135" height="7" rx="3" fill="#8b8b94"/>`
  };
  const led = cat === "gaming" ? `<rect x="40" y="178" width="240" height="2.5" rx="1.2" fill="#ff1e27"/>` : "";
  return `<svg class="laptop" viewBox="0 0 320 200" aria-hidden="true">
    <rect x="48" y="12" width="224" height="150" rx="10" fill="url(#metal)"/>
    <rect x="55" y="19" width="210" height="136" rx="5" fill="#0b0b0e"/>
    ${scenes[cat] || scenes.study}
    <path d="M18 162h284l-8 13c-2 3-5 5-9 5H35c-4 0-7-2-9-5Z" fill="url(#metal)"/>
    <rect x="132" y="162" width="56" height="5" rx="2.5" fill="#3b3b42"/>${led}
  </svg>`;
}

/* ألبوم صور الجهاز: مصفوفة images (أو image واحدة) وإلا 3 رسوم تجريبية */
const imgsOf = l => {
  const a = Array.isArray(l.images) ? l.images : [];
  if(a.length) return a;
  return l.image ? [l.image] : ["", "", ""];
};
const CHEV = {
  prev: '<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>'
};
function thumb(l){
  const imgs = imgsOf(l), n = imgs.length;
  const slides = imgs.map((src, i) => `<div class="car-slide">${src
    ? `<img class="photo" src="${esc(src)}" alt="${esc(l.name)} - صورة ${i + 1}" loading="lazy" draggable="false" onerror="this.outerHTML=window.__art('${l.category}',${i})">`
    : laptopSVG(l.category, i)}</div>`).join("");
  const nav = n > 1 ? `
    <button type="button" class="car-nav prev" aria-label="الصورة السابقة">${CHEV.prev}</button>
    <button type="button" class="car-nav next" aria-label="الصورة التالية">${CHEV.next}</button>
    <div class="car-dots">${imgs.map((_, i) => `<button type="button" class="dot${i ? "" : " active"}" data-go="${i}" aria-label="الصورة ${i + 1} من ${n}"></button>`).join("")}</div>` : "";
  return `<div class="carousel at-start${n > 1 ? "" : " at-end"}" data-n="${n}" data-i="0"><div class="car-track">${slides}</div>${nav}</div>`;
}

/* تحكم الكاروسيل: الأسهم والنقاط (تفويض أحداث) + مزامنة السحب */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function carGo(car, i){
  const t = car.querySelector(".car-track"), n = +car.dataset.n;
  i = Math.max(0, Math.min(n - 1, i));
  t.scrollTo({ left: i * t.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
}
function carSync(car){
  const t = car.querySelector(".car-track"), n = +car.dataset.n;
  const i = Math.max(0, Math.min(n - 1, Math.round(t.scrollLeft / (t.clientWidth || 1))));
  car.dataset.i = i;
  car.querySelectorAll(".dot").forEach((d, k) => d.classList.toggle("active", k === i));
  car.classList.toggle("at-start", i === 0);
  car.classList.toggle("at-end", i === n - 1);
}
document.addEventListener("click", e => {
  const nav = e.target.closest(".car-nav"), dot = e.target.closest(".dot");
  if(!nav && !dot) return;
  e.preventDefault();
  const car = (nav || dot).closest(".carousel");
  carGo(car, dot ? +dot.dataset.go : (+car.dataset.i || 0) + (nav.classList.contains("next") ? 1 : -1));
});
document.addEventListener("scroll", e => {
  const t = e.target;
  if(!(t instanceof Element) || !t.classList.contains("car-track") || t._raf) return;
  t._raf = requestAnimationFrame(() => { t._raf = 0; carSync(t.parentElement); });
}, true);
window.__art = laptopSVG;

/* ---------- 4) الشعار ---------- */
$$(".brand-logo, .logo-img").forEach(img => {
  const fail = () => {
    if(img.classList.contains("logo-img")) img.closest(".logo-wrap").classList.add("no-logo");
    img.style.display = "none";
  };
  img.addEventListener("error", fail);
  if(img.complete && img.naturalWidth === 0) fail();
});

/* ---------- 5) بطاقات الأجهزة ---------- */
const page = document.body.dataset.page;
const gridEl = $("#grid");
let activeCat = "all";

function cardHTML(l, i, kind = "l"){
  const o = kind === "o";
  return `
  <article class="card${o ? " offer" : ""}" data-i="${i}" data-kind="${kind}">
    <div class="thumb">
      <span class="tag">${esc(CATEGORIES[l.category] || "")}</span>
      ${o ? `<span class="off" aria-label="خصم ${offPct(l)} بالمئة">-${offPct(l)}%</span>` : ""}
      ${thumb(l)}
      ${o ? `<span class="ribbon">🎁 ${esc(l.badge)}</span>` : ""}
    </div>
    <div class="card-body">
      <h3><bdi>${esc(l.name)}</bdi></h3>
      ${o ? `<div class="price-row"><span class="new">${money(l.newPrice)}</span><s class="old">${money(l.oldPrice)}</s></div>`
          : `<div class="price-tag">${priceBlock(l)}</div>`}
      <ul class="specs">
        <li>المعالج <b><bdi>${esc(l.cpu)}</bdi></b></li>
        <li>الرام <b><bdi>${esc(l.ram)}</bdi></b></li>
        <li>الهارد <b><bdi>${esc(l.storage)}</bdi></b></li>
      </ul>
      <div class="card-actions">
        <button class="btn btn-outline" type="button" aria-label="تفاصيل ${esc(l.name)}">التفاصيل</button>
        <a class="btn btn-wa" target="_blank" rel="noopener" href="${esc(waLink(msgFor(l, kind)))}">${waIcon} ${o ? "اطلب العرض عبر واتساب" : "اطلب الآن عبر واتساب"}</a>
      </div>
    </div>
  </article>`;
}

function renderLaptops(){
  if(!gridEl) return;
  if(page === "home"){
    gridEl.innerHTML = LAPTOPS.slice(0,6).map(cardHTML).join("");
    return;
  }
  const q = ($("#search")?.value || "").trim().toLowerCase();
  const list = LAPTOPS.map((l,i) => ({l,i})).filter(({l}) =>
    (activeCat === "all" || l.category === activeCat) &&
    [l.name,l.cpu,l.ram,l.storage,l.gpu,l.screen,l.summary].join(" ").toLowerCase().includes(q));
  gridEl.innerHTML = list.map(({l,i}) => cardHTML(l,i)).join("");
  $("#empty").hidden = list.length > 0;
  $("#count").textContent = `عدد الأجهزة المعروضة: ${list.length}`;
}

const offersEl = $("#offersGrid");
if(offersEl){
  try { offersEl.innerHTML = OFFERS.map((o,i) => cardHTML(o, i, "o")).join(""); }
  catch(err){ console.error(err); }
}

try { renderLaptops(); }
catch(err){ console.error(err); if(gridEl) gridEl.innerHTML = '<p class="empty">تعذّر تحميل الأجهزة، حدّث الصفحة.</p>'; }

if($("#chips")){
  $("#chips").innerHTML = Object.entries(CATEGORIES).map(([k,v]) =>
    `<button class="chip${k==="all"?" active":""}" data-cat="${k}" aria-pressed="${k==="all"}">${v}</button>`).join("");
  const setCat = cat => {
    activeCat = CATEGORIES[cat] ? cat : "all";
    $$(".chip").forEach(c => { const on = c.dataset.cat === activeCat; c.classList.toggle("active", on); c.setAttribute("aria-pressed", on); });
    renderLaptops();
  };
  $("#chips").addEventListener("click", e => { const c = e.target.closest(".chip"); if(c) setCat(c.dataset.cat); });
  $("#search")?.addEventListener("input", renderLaptops);
  setCat(location.hash.slice(1));   // مثال: all-laptops.html#gaming
}

/* ---------- 6) النافذة المنبثقة ---------- */
const overlay = $("#overlay");
let lastFocus = null;

function openModal(l, opener, kind = "l", startIdx = 0){
  lastFocus = opener;
  const o = kind === "o";
  const pb = $("#mPrice");
  if(pb){
    pb.hidden = false;
    pb.classList.toggle("regular", !o);
    pb.innerHTML = !o ? priceBlock(l) : `<span class="new">${money(l.newPrice)}</span> <s class="old">${money(l.oldPrice)}</s> <span class="off-pill">خصم ${offPct(l)}%</span><div class="gift">🎁 ${esc(l.badge)}</div>`;
  }
  if($("#mWaText")) $("#mWaText").textContent = o ? "اطلب العرض عبر واتساب" : "اطلب الآن عبر واتساب";
  $("#mTitle").textContent = l.name;
  $("#mSummary").textContent = l.summary;
  $("#mThumb").innerHTML = thumb(l);
  $("#mNote").textContent = l.note;
  $("#mNote").hidden = !l.note;
  const rows = [["المعالج",l.cpu],["الرام",l.ram],["الهارد",l.storage],["كرت الشاشة",l.gpu],["الشاشة",l.screen],["الحالة",l.condition],["الملحقات",l.extras]];
  $("#mSpecs").innerHTML = rows.map(([k,v]) => `<div class="row"><dt>${k}</dt><dd><bdi>${esc(v)}</bdi></dd></div>`).join("");
  $("#mWa").href = waLink(msgFor(l, kind));
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden","false");
  document.body.classList.add("locked");
  $("#modal").scrollTop = 0;
  const mt = $("#mThumb .car-track");
  if(mt && startIdx){ mt.scrollTo({ left: startIdx * mt.clientWidth, behavior: "auto" }); }
  setTimeout(() => $("#close").focus(), 60);
}
function closeModal(){
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden","true");
  document.body.classList.remove("locked");
  if(lastFocus) lastFocus.focus({preventScroll:true});
}
[gridEl, offersEl].forEach(g => g?.addEventListener("click", e => {
  if(e.target.closest("a, .car-nav, .dot")) return;   // واتساب والأسهم والنقاط لا تفتح النافذة
  const card = e.target.closest(".card");
  if(!card) return;
  const kind = card.dataset.kind;
  const car = card.querySelector(".carousel");
  openModal((kind === "o" ? OFFERS : LAPTOPS)[card.dataset.i], card.querySelector("button"), kind, car ? +car.dataset.i || 0 : 0);
}));
$("#close")?.addEventListener("click", closeModal);
overlay?.addEventListener("click", e => { if(e.target === overlay) closeModal(); });

/* ---------- 7) الإكسسوارات والخدمات (الصفحة الرئيسية) ---------- */
if($("#accList")){
  $("#accList").innerHTML = ACCESSORIES.map(a => `
    <div class="item">
      <div class="icon"><svg viewBox="0 0 24 24">${a.icon}</svg></div>
      <h3>${a.name}</h3>
      <p>${a.desc}</p>
      <a class="btn btn-outline" target="_blank" rel="noopener" href="${esc(waLink(`مرحباً مركز اللؤلؤة، أود السؤال عن سعر وتوفر: ${a.name}`))}">${waIcon} اسأل عن السعر</a>
    </div>`).join("");
}
if($("#srvList")){
  $("#srvList").innerHTML = SERVICES.map(s => `
    <div class="service">
      <i>${s.icon}</i><h3>${s.name}</h3><p>${s.desc}</p>
      <a class="btn btn-wa" target="_blank" rel="noopener" href="${esc(waLink(`مرحباً مركز اللؤلؤة، أحتاج خدمة: ${s.name}\nأرجو التواصل معي لتحديد موعد وتكلفة الصيانة.`))}">${waIcon} اطلب الخدمة عبر واتساب</a>
    </div>`).join("");
  $("#srvSelect").innerHTML = SERVICES.map(s => `<option>${s.name}</option>`).join("") + "<option>خدمة أخرى</option>";
}
$("#form")?.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const msg = `مرحباً مركز اللؤلؤة، طلب صيانة:\nالاسم: ${d.name}\nالجهاز: ${d.device}\nالخدمة: ${d.service}\nالمشكلة: ${d.issue}`;
  const url = waLink(msg);
  const w = window.open(url, "_blank");
  if(w) w.opener = null; else location.href = url;
});

/* ---------- 8) الروابط العامة ---------- */
function external(a, url){ a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
$$("[data-wa]").forEach(a => external(a, waLink(a.dataset.wa)));
$$("[data-fb]").forEach(a => external(a, CONFIG.facebook));
$$("[data-map]").forEach(a => external(a, "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("الشارع المحوري، السويداء، سوريا")));
$$("[data-tel]").forEach(a => { a.href = "tel:" + CONFIG.phone; });
$$("[data-phone]").forEach(el => { el.textContent = CONFIG.phone; });
$$("[data-address]").forEach(el => { el.textContent = CONFIG.address; });
$$("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

/* ---------- 9) القوائم والتمرير ---------- */
const header = $("#header"), burger = $("#burger"), dropdown = $("#dropdown"), dropBtn = $("#dropBtn");
function setNav(open){
  header.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
}
function setDrop(open){ dropdown.classList.toggle("open", open); dropBtn.setAttribute("aria-expanded", open); }
burger.addEventListener("click", () => { setDrop(false); setNav(!header.classList.contains("open")); });
dropBtn.addEventListener("click", () => { setNav(false); setDrop(!dropdown.classList.contains("open")); });
$("#links").addEventListener("click", e => { if(e.target.closest("a")) setNav(false); });
$("#contactMenu").addEventListener("click", e => { if(e.target.closest("a")) setDrop(false); });
document.addEventListener("click", e => {
  if(!dropdown.contains(e.target)) setDrop(false);
  if(!header.contains(e.target)) setNav(false);
});

$("#copyAddr").addEventListener("click", async e => {
  const label = e.currentTarget.querySelector("span");
  let ok = false;
  try { await navigator.clipboard.writeText(CONFIG.address); ok = true; }
  catch {
    const t = document.createElement("textarea");
    t.value = CONFIG.address; document.body.appendChild(t); t.select();
    try { ok = document.execCommand("copy"); } catch {}
    t.remove();
  }
  label.textContent = ok ? "تم النسخ ✓" : "تعذّر النسخ";
  setTimeout(() => label.textContent = "نسخ العنوان", 2000);
});

document.addEventListener("keydown", e => {
  if(e.key === "Escape"){
    if(overlay?.classList.contains("open")) closeModal();
    setNav(false); setDrop(false);
  }
  if(e.key === "Tab" && overlay?.classList.contains("open")){
    const f = [...$("#modal").querySelectorAll("a[href],button")];
    const first = f[0], last = f[f.length-1];
    if(!$("#modal").contains(document.activeElement)){ e.preventDefault(); first.focus(); }
    else if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
});

const spy = page === "home" ? ["home","offers","laptops","accessories","services","contact"].map(id => document.getElementById(id)).filter(Boolean) : [];
function onScroll(){
  header.classList.toggle("scrolled", scrollY > 20);
  $("#toTop").classList.toggle("show", scrollY > 500);
  if(!spy.length) return;
  let current = "home";
  spy.forEach(s => { if(s.getBoundingClientRect().top <= 140) current = s.id; });
  if(innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
  $$(".links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
addEventListener("scroll", onScroll, {passive:true});
onScroll();
$("#toTop").addEventListener("click", () => scrollTo({top:0, behavior:"smooth"}));

/* ---------- 10) تساقط الثلج (خفيف ولا يعيق النقر) ---------- */
(function snow(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const KEY = "pearl-snow";
  let on = true;
  try { on = localStorage.getItem(KEY) !== "off"; } catch {}

  const canvas = document.createElement("canvas");
  canvas.className = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if(!ctx) return;

  const btn = document.createElement("button");
  btn.className = "snow-toggle";
  btn.type = "button";
  btn.textContent = "❄";
  document.body.appendChild(btn);

  let W = 0, H = 0, flakes = [], raf = 0;
  function resize(){
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(80, Math.round(W / 18));
    while(flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  }
  function make(anywhere){
    return { x:Math.random()*W, y:anywhere ? Math.random()*H : -8,
             r:1+Math.random()*2.4, vy:.35+Math.random()*.9,
             ph:Math.random()*6.28, a:.3+Math.random()*.5 };
  }
  function frame(){
    ctx.clearRect(0, 0, W, H);
    for(const f of flakes){
      f.y += f.vy; f.ph += .012;
      f.x += Math.sin(f.ph) * .35;
      if(f.y > H + 6){ Object.assign(f, make(false)); }
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${f.a})`;
      ctx.arc(f.x, f.y, f.r, 0, 6.283);
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function apply(){
    btn.setAttribute("aria-pressed", on);
    btn.setAttribute("aria-label", on ? "إيقاف تساقط الثلج" : "تشغيل تساقط الثلج");
    btn.title = btn.getAttribute("aria-label");
    btn.classList.toggle("is-off", !on);
    cancelAnimationFrame(raf);
    if(on && !document.hidden) raf = requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, W, H);
  }
  btn.addEventListener("click", () => {
    on = !on;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {}
    apply();
  });
  document.addEventListener("visibilitychange", apply);
  addEventListener("resize", resize);
  resize(); apply();
})();

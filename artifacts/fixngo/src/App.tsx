import { useState, useRef, useEffect, createContext, useContext } from "react";

// ─── Site language context ────────────────────────────────────────────────────
type SiteLang = "en" | "es";
const SiteLangCtx = createContext<{ lang: SiteLang; setLang: (l: SiteLang) => void }>({
  lang: "en",
  setLang: () => {},
});
function useSiteLang() { return useContext(SiteLangCtx); }

// ─── Full site translation table ──────────────────────────────────────────────
const T = {
  en: {
    topbar: {
      location: "📍 Rochester, MN · Local Handyman Service",
      hours: "Mon–Fri 8:00 AM – 5:00 PM · Weekend appts limited",
    },
    navbar: { requestService: "Request Service" },
    hero: {
      badge: "Local Handyman Services · Rochester, MN",
      h1a: "Small Home Repairs",
      h1b: "Done Right in Rochester",
      sub: "Tony handles the repairs Rochester homeowners need — professionally, cleanly, and with clear communication every step of the way.",
      callBtn: "📞 Call Tony",
      textBtn: "💬 Send a Text",
      tagline: "Fast response · Clear pricing · Local Rochester service",
    },
    serviceVisit: {
      priceLabel: "Service Visit",
      title: "How the service visit works",
      items: [
        "Tony comes to your home, evaluates the job, and discusses options with you",
        "Covers travel, troubleshooting, and minor repair work during the visit",
        "If you approve the repair, this fee may be applied toward your total",
        "Materials are not included — Tony can pick them up for you or you can provide them",
      ],
    },
    maxBanner: {
      title: "Chat with Max",
      sub: "Questions? Max can help you get started — fast.",
      btn: "Start Chat →",
    },
    howItWorks: {
      badge: "Simple & Transparent",
      title: "How It Works",
      sub: "Getting a repair done shouldn't be complicated. Here's what to expect when you work with Tony.",
      steps: [
        { title: "Call, Text, or Request Online", desc: "Reach out however is easiest for you. A quick text or call is all it takes to get started. Photos or short videos of the issue are always helpful — they let Tony come fully prepared." },
        { title: "Tony Reviews Your Request Personally", desc: "No bots, no call centers. Tony looks at every request himself and follows up directly. You'll always know who you're talking to." },
        { title: "Fast Scheduling for Your On-Site Visit", desc: "Tony works around your schedule. Same-day or next-day availability is common. He'll confirm the visit time directly with you." },
        { title: "Clear Pricing Before Work Begins", desc: "On-site visits start at $120. That covers travel, evaluation, and troubleshooting — plus minor repair work when possible. If a larger job is needed, Tony walks you through the options and cost before anything begins." },
      ],
      proTipLabel: "Pro tip:",
      proTip: "A quick photo or video of the issue helps Tony understand the job before he arrives — and often speeds up scheduling. You can text photos directly to",
    },
    smallJobs: {
      badge: "Rochester, MN · Fast Local Service",
      title: "Small Jobs Welcome",
      sub: "Most handymen skip the small stuff. Tony doesn't.",
      highlightTitle: "Honey-Do List Help",
      highlightSub: "— multiple tasks, one visit",
      highlightBadge: "Popular",
      callBtn: "📞 Call Tony",
      textBtn: "💬 Send a Text",
      footerNote: "Don't see your job? Just ask — Tony handles most small home tasks.",
      jobs: [
        { icon: "🔄", label: "Ceiling Fans" }, { icon: "💡", label: "Light Fixtures" },
        { icon: "📺", label: "TV Mounting" }, { icon: "🔑", label: "Door Hardware" },
        { icon: "🚰", label: "Faucet Repairs" }, { icon: "🖼️", label: "Drywall Patches" },
        { icon: "🪵", label: "Flooring Touch-Ups" }, { icon: "🪑", label: "Furniture Assembly" },
        { icon: "📦", label: "Small Moving Help" }, { icon: "🔧", label: "Minor Home Repairs" },
      ],
    },
    services: {
      badge: "Serving Rochester Homeowners",
      title: "Small Home Repairs in Rochester",
      sub: "All services start with a",
      subHighlight: "$120 on-site visit",
      subEnd: "— covers travel, evaluation, and minor work when possible.",
      honeyDoTitle: "Honey-Do List Help",
      honeyDoBadge: "Popular",
      honeyDoDesc: "Have a list of small things piling up around the house? Tony can work through multiple tasks in a single visit — saving you time and multiple service calls.",
      honeyDoBtn: "💬 Ask About This",
      seniorNote: "🤝 Senior customers welcome — patient, respectful communication always. Discounts may be available.",
      footerNote: "Don't see your job listed? Just ask — Tony handles most small home tasks.",
      callBtn: "📞 Call Tony — 956-771-3338",
      textBtn: "💬 Send a Text",
      groups: [
        { label: "Installations", items: [{ icon: "🔄", name: "Ceiling Fans" }, { icon: "💡", name: "Light Fixtures" }, { icon: "📺", name: "TV Mounting" }, { icon: "🔑", name: "Door Hardware" }] },
        { label: "Repairs", items: [{ icon: "🖼️", name: "Drywall Patches" }, { icon: "🚰", name: "Faucet Repairs" }, { icon: "🪵", name: "Flooring Touch-Ups" }, { icon: "🔧", name: "Minor Home Repairs" }] },
        { label: "Home Help", items: [{ icon: "🪑", name: "Furniture Assembly" }, { icon: "📦", name: "Small Moving Help" }, { icon: "🗂️", name: "Shelving & Removal" }, { icon: "🧰", name: "Odd Jobs" }] },
      ],
    },
    quickRequest: {
      badge: "No Account Needed",
      title: "Send Tony a Quick Request",
      sub: "Prefer to keep it simple? Just describe what you need — Tony will follow up directly.",
      placeholder: "Tell Tony what you need help with…",
      namePlaceholder: "Your name*",
      phonePlaceholder: "Phone Number*",
      checkboxLabel: "Receive occasional service updates or seasonal specials from FIX N GO.",
      photoNote: "📷 Photos help speed things up — you can text them to Tony directly after submitting.",
      btn: "💬 Send Request to Tony",
      footerNote: "Opens your text message app — no signup, no forms.",
    },
    whyChoose: {
      badge: "Trusted by Rochester Homeowners",
      title: "Why Customers Choose FIX N GO",
      points: [
        { icon: "⚡", title: "Fast Response Times", desc: "Tony responds quickly. Same-day or next-day visits available most days." },
        { icon: "🏠", title: "Small Jobs Welcome", desc: "No job is too small. Every repair gets the same professional attention." },
        { icon: "✅", title: "Clean & Respectful Work", desc: "Tony treats your home with care — clean, careful, and professional." },
        { icon: "🤝", title: "Honest Communication", desc: "Clear pricing before any work begins. No surprises, ever." },
        { icon: "📱", title: "Modern Scheduling", desc: "Call, text, or email — Tony works around your schedule." },
        { icon: "📍", title: "Local Rochester Service", desc: "Rochester-based and focused on your community." },
      ],
    },
    projects: {
      badge: "Real Work, Real Results",
      title: "Recent Projects",
      sub: "Every job — big or small — gets Tony's full attention. Here's a look at recent work around Rochester.",
      ctaTitle: "Have a similar project?",
      ctaSub: "Text Tony a photo of what you need fixed — he'll respond personally and let you know what's involved.",
      ctaTextBtn: "💬 Text Tony a Photo",
      ctaCallBtn: "📞 Call 956-771-3338",
      items: [
        { title: "Ceiling Fan Installation", tag: "Electrical" },
        { title: "Light Fixture Install", tag: "Electrical" },
        { title: "Flooring Repair", tag: "Flooring" },
        { title: "TV Mounting", tag: "Installation" },
        { title: "Faucet Replacement", tag: "Plumbing" },
        { title: "Drywall Patch", tag: "Drywall" },
      ],
    },
    serviceArea: {
      badge: "Where Tony Works",
      title: "Serving Rochester, MN",
      sub: "FIX N GO is based in Rochester and focused on serving homeowners right here in the community — fast, local, and reliable.",
      pill: "📍 Rochester, Minnesota",
      footerNote: "Outside Rochester? Just send a text — Tony will let you know if he can help.",
    },
    footer: {
      quote: "\"I take care of the small things — so you don't have to.\"",
      hours: "🕐 Monday – Friday · 8:00 AM – 5:00 PM · Weekend appointments limited",
      copyright: "© 2026 FIX N GO Handyman Services · Rochester, MN",
    },
  },
  es: {
    topbar: {
      location: "📍 Rochester, MN · Servicio Local de Mantenimiento",
      hours: "Lun–Vie 8:00 AM – 5:00 PM · Citas de fin de semana limitadas",
    },
    navbar: { requestService: "Solicitar Servicio" },
    hero: {
      badge: "Servicios de Mantenimiento · Rochester, MN",
      h1a: "Reparaciones del Hogar",
      h1b: "Bien Hechas en Rochester",
      sub: "Tony se encarga de las reparaciones que los propietarios de Rochester necesitan — con profesionalismo, limpieza y comunicación clara en cada paso.",
      callBtn: "📞 Llamar a Tony",
      textBtn: "💬 Enviar Mensaje",
      tagline: "Respuesta rápida · Precios claros · Servicio local en Rochester",
    },
    serviceVisit: {
      priceLabel: "Visita de Servicio",
      title: "Cómo funciona la visita de servicio",
      items: [
        "Tony va a tu casa, evalúa el trabajo y habla contigo sobre las opciones",
        "Incluye el traslado, diagnóstico y reparaciones menores durante la visita",
        "Si apruebas la reparación, este costo puede aplicarse al total",
        "Los materiales no están incluidos — Tony puede comprarlos o tú los provees",
      ],
    },
    maxBanner: {
      title: "Chatea con Max",
      sub: "¿Preguntas? Max puede ayudarte a comenzar — rápido.",
      btn: "Iniciar Chat →",
    },
    howItWorks: {
      badge: "Simple y Transparente",
      title: "Cómo Funciona",
      sub: "Hacer una reparación no debería ser complicado. Esto es lo que puedes esperar al trabajar con Tony.",
      steps: [
        { title: "Llama, Escribe o Solicita en Línea", desc: "Contáctanos como más te convenga. Un mensaje rápido o una llamada es todo lo que necesitas. Las fotos o videos del problema siempre ayudan — le permiten a Tony llegar preparado." },
        { title: "Tony Revisa tu Solicitud Personalmente", desc: "Sin bots ni centros de llamadas. Tony revisa cada solicitud él mismo y te responde directamente. Siempre sabrás con quién estás hablando." },
        { title: "Programación Rápida para tu Visita", desc: "Tony trabaja según tu horario. La disponibilidad el mismo día o al día siguiente es común. Él confirmará la hora directamente contigo." },
        { title: "Precios Claros Antes de Empezar", desc: "Las visitas a domicilio comienzan desde $120. Eso incluye el traslado, evaluación y diagnóstico — más reparaciones menores cuando es posible. Si se necesita más trabajo, Tony te explica el costo antes de comenzar." },
      ],
      proTipLabel: "Consejo:",
      proTip: "Una foto o video del problema ayuda a Tony a entender el trabajo antes de llegar — y agiliza la programación. Puedes enviar fotos directamente al",
    },
    smallJobs: {
      badge: "Rochester, MN · Servicio Local Rápido",
      title: "Trabajos Pequeños Bienvenidos",
      sub: "La mayoría de los técnicos ignoran los trabajos pequeños. Tony no.",
      highlightTitle: "Lista de Pendientes del Hogar",
      highlightSub: "— múltiples tareas, una sola visita",
      highlightBadge: "Popular",
      callBtn: "📞 Llamar a Tony",
      textBtn: "💬 Enviar Mensaje",
      footerNote: "¿No ves tu trabajo? Solo pregunta — Tony se encarga de la mayoría de las tareas del hogar.",
      jobs: [
        { icon: "🔄", label: "Ventiladores de Techo" }, { icon: "💡", label: "Lámparas y Luces" },
        { icon: "📺", label: "Montaje de TV" }, { icon: "🔑", label: "Cerraduras y Manijas" },
        { icon: "🚰", label: "Reparación de Llaves" }, { icon: "🖼️", label: "Parches de Drywall" },
        { icon: "🪵", label: "Pisos y Laminados" }, { icon: "🪑", label: "Ensamble de Muebles" },
        { icon: "📦", label: "Mudanzas Pequeñas" }, { icon: "🔧", label: "Reparaciones Menores" },
      ],
    },
    services: {
      badge: "Sirviendo a Propietarios de Rochester",
      title: "Reparaciones del Hogar en Rochester",
      sub: "Todos los servicios comienzan con una",
      subHighlight: "visita a domicilio de $120",
      subEnd: "— incluye traslado, evaluación y trabajo menor cuando es posible.",
      honeyDoTitle: "Lista de Pendientes del Hogar",
      honeyDoBadge: "Popular",
      honeyDoDesc: "¿Tienes una lista de pequeñas cosas acumuladas en casa? Tony puede trabajar en múltiples tareas en una sola visita — ahorrándote tiempo y múltiples llamadas de servicio.",
      honeyDoBtn: "💬 Preguntar sobre esto",
      seniorNote: "🤝 Clientes mayores bienvenidos — comunicación siempre paciente y respetuosa. Descuentos pueden estar disponibles.",
      footerNote: "¿No ves tu trabajo? Solo pregunta — Tony se encarga de la mayoría de las tareas del hogar.",
      callBtn: "📞 Llamar a Tony — 956-771-3338",
      textBtn: "💬 Enviar Mensaje",
      groups: [
        { label: "Instalaciones", items: [{ icon: "🔄", name: "Ventiladores de Techo" }, { icon: "💡", name: "Lámparas y Luces" }, { icon: "📺", name: "Montaje de TV" }, { icon: "🔑", name: "Cerraduras y Manijas" }] },
        { label: "Reparaciones", items: [{ icon: "🖼️", name: "Parches de Drywall" }, { icon: "🚰", name: "Reparación de Llaves" }, { icon: "🪵", name: "Pisos y Laminados" }, { icon: "🔧", name: "Reparaciones Menores" }] },
        { label: "Ayuda en Casa", items: [{ icon: "🪑", name: "Ensamble de Muebles" }, { icon: "📦", name: "Mudanzas Pequeñas" }, { icon: "🗂️", name: "Estantes y Desmontaje" }, { icon: "🧰", name: "Trabajos Varios" }] },
      ],
    },
    quickRequest: {
      badge: "Sin Registro Necesario",
      title: "Envíale a Tony tu Solicitud Rápida",
      sub: "¿Prefieres algo sencillo? Solo describe lo que necesitas — Tony te responderá directamente.",
      placeholder: "Dile a Tony con qué necesitas ayuda…",
      namePlaceholder: "Tu nombre*",
      phonePlaceholder: "Número de teléfono*",
      checkboxLabel: "Recibir actualizaciones ocasionales de servicio o promociones de FIX N GO.",
      photoNote: "📷 Las fotos ayudan a agilizar las cosas — puedes enviárselas a Tony directamente después.",
      btn: "💬 Enviar Solicitud a Tony",
      footerNote: "Abre tu app de mensajes — sin registro, sin formularios.",
    },
    whyChoose: {
      badge: "De Confianza entre Propietarios de Rochester",
      title: "Por Qué los Clientes Eligen FIX N GO",
      points: [
        { icon: "⚡", title: "Respuesta Rápida", desc: "Tony responde rápido. Visitas el mismo día o al día siguiente disponibles la mayoría de los días." },
        { icon: "🏠", title: "Trabajos Pequeños Bienvenidos", desc: "Ningún trabajo es demasiado pequeño. Cada reparación recibe la misma atención profesional." },
        { icon: "✅", title: "Trabajo Limpio y Respetuoso", desc: "Tony trata tu hogar con cuidado — limpio, cuidadoso y profesional." },
        { icon: "🤝", title: "Comunicación Honesta", desc: "Precios claros antes de comenzar cualquier trabajo. Sin sorpresas, siempre." },
        { icon: "📱", title: "Programación Moderna", desc: "Llama, escribe o envía un correo — Tony trabaja según tu horario." },
        { icon: "📍", title: "Servicio Local en Rochester", desc: "Con base en Rochester y enfocado en tu comunidad." },
      ],
    },
    projects: {
      badge: "Trabajo Real, Resultados Reales",
      title: "Proyectos Recientes",
      sub: "Cada trabajo — grande o pequeño — recibe la atención completa de Tony. Un vistazo al trabajo reciente en Rochester.",
      ctaTitle: "¿Tienes un proyecto similar?",
      ctaSub: "Envíale a Tony una foto de lo que necesitas arreglar — él responderá personalmente y te dirá qué implica.",
      ctaTextBtn: "💬 Enviarle una Foto a Tony",
      ctaCallBtn: "📞 Llamar al 956-771-3338",
      items: [
        { title: "Instalación de Ventilador de Techo", tag: "Eléctrico" },
        { title: "Instalación de Lámpara", tag: "Eléctrico" },
        { title: "Reparación de Piso", tag: "Pisos" },
        { title: "Montaje de TV", tag: "Instalación" },
        { title: "Cambio de Llave", tag: "Plomería" },
        { title: "Parche de Drywall", tag: "Drywall" },
      ],
    },
    serviceArea: {
      badge: "Dónde Trabaja Tony",
      title: "Sirviendo Rochester, MN",
      sub: "FIX N GO tiene base en Rochester y se enfoca en servir a los propietarios de la comunidad — rápido, local y confiable.",
      pill: "📍 Rochester, Minnesota",
      footerNote: "¿Fuera de Rochester? Solo envía un mensaje — Tony te dirá si puede ayudarte.",
    },
    footer: {
      quote: "\"Me encargo de los detalles — para que tú no tengas que hacerlo.\"",
      hours: "🕐 Lunes – Viernes · 8:00 AM – 5:00 PM · Citas de fin de semana limitadas",
      copyright: "© 2026 FIX N GO Handyman Services · Rochester, MN",
    },
  },
};
import ceilingFanPhoto from "@assets/FIXNGO_ceilingfan_geotagged_rochester_1779990879047.jpg";

async function submitLead(data: {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  notes?: string;
  preferredContact?: string;
  source: "Chat" | "Form" | "Text" | "Call";
  updatesOptIn?: boolean;
}) {
  try {
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } catch {
    // Silent — lead capture should never interrupt the user
  }
}

const SERVICE_GROUPS = [
  {
    label: "Installations",
    color: "bg-blue-50 border-blue-100",
    labelColor: "text-blue-700",
    items: [
      { icon: "🔄", name: "Ceiling Fans" },
      { icon: "💡", name: "Light Fixtures" },
      { icon: "📺", name: "TV Mounting" },
      { icon: "🔑", name: "Door Hardware" },
    ],
  },
  {
    label: "Repairs",
    color: "bg-green-50 border-green-100",
    labelColor: "text-green-700",
    items: [
      { icon: "🖼️", name: "Drywall Patches" },
      { icon: "🚰", name: "Faucet Repairs" },
      { icon: "🪵", name: "Flooring Touch-Ups" },
      { icon: "🔧", name: "Minor Home Repairs" },
    ],
  },
  {
    label: "Home Help",
    color: "bg-amber-50 border-amber-100",
    labelColor: "text-amber-700",
    items: [
      { icon: "🪑", name: "Furniture Assembly" },
      { icon: "📦", name: "Small Moving Help" },
      { icon: "🗂️", name: "Shelving & Removal" },
      { icon: "🧰", name: "Odd Jobs" },
    ],
  },
];

const WHY_POINTS = [
  { icon: "⚡", title: "Fast Response Times", desc: "Tony responds quickly. Same-day or next-day visits available most days." },
  { icon: "🏠", title: "Small Jobs Welcome", desc: "No job is too small. Every repair gets the same professional attention." },
  { icon: "✅", title: "Clean & Respectful Work", desc: "Tony treats your home with care — clean, careful, and professional." },
  { icon: "🤝", title: "Honest Communication", desc: "Clear pricing before any work begins. No surprises, ever." },
  { icon: "📱", title: "Modern Scheduling", desc: "Call, text, or email — Tony works around your schedule." },
  { icon: "📍", title: "Local Rochester Service", desc: "Rochester-based and focused on your community." },
];



function BrandIcon({ size = 32 }: { size?: number }) {
  return (
    <div
      className="bg-blue-900 rounded-xl flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size * 0.62}
        height={size * 0.62}
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </svg>
    </div>
  );
}

function TopBar() {
  const { lang } = useSiteLang();
  const t = T[lang].topbar;
  return (
    <div className="bg-blue-950 text-white py-1.5 px-4 text-xs">
      <div className="max-w-6xl mx-auto flex justify-between items-center gap-2">
        <span className="text-blue-300">{t.location}</span>
        <div className="flex items-center gap-3">
          <span className="text-blue-400 hidden sm:inline">{t.hours}</span>
          <a href="tel:9567713338" className="text-green-400 font-semibold hover:text-green-300 transition">956-771-3338</a>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const { lang, setLang } = useSiteLang();
  const t = T[lang].navbar;
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-2 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <BrandIcon size={34} />
          <span className="text-2xl font-black text-blue-900 tracking-tighter">
            FIX<span className="bg-green-500 text-white px-1.5 py-0.5 rounded mx-1 text-xl font-bold">N</span>GO
          </span>
        </div>
        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <div className="flex items-center gap-0.5 bg-slate-100 rounded-lg p-0.5">
            <button
              onClick={() => setLang("en")}
              className={`text-xs font-bold px-2.5 py-1 rounded-md transition ${lang === "en" ? "bg-white text-blue-900 shadow-sm" : "text-slate-400 hover:text-blue-900"}`}
            >
              🇺🇸 EN
            </button>
            <button
              onClick={() => setLang("es")}
              className={`text-xs font-bold px-2.5 py-1 rounded-md transition ${lang === "es" ? "bg-white text-blue-900 shadow-sm" : "text-slate-400 hover:text-blue-900"}`}
            >
              🇲🇽 ES
            </button>
          </div>
          <a
            href="tel:9567713338"
            className="text-blue-900 font-bold hidden md:flex items-center gap-1.5 hover:text-blue-700 transition text-sm"
          >
            📞 956-771-3338
          </a>
          <a
            href="#services"
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-xl text-sm transition shadow-sm"
          >
            {t.requestService}
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const { lang } = useSiteLang();
  const t = T[lang].hero;
  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-900 to-blue-950 text-white py-12 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-center mb-4">
          <BrandIcon size={56} />
        </div>
        <span className="inline-block bg-green-600 text-white font-bold py-1 px-4 rounded-full text-xs uppercase tracking-widest mb-4">
          {t.badge}
        </span>
        <h1 className="text-4xl md:text-5xl font-black leading-tight mb-3 tracking-tight">
          {t.h1a}<br />
          <span className="text-green-400">{t.h1b}</span>
        </h1>
        <p className="text-blue-200 text-base max-w-xl mx-auto mb-6 leading-relaxed">{t.sub}</p>
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-3 max-w-sm sm:max-w-none mx-auto">
          <a href="tel:9567713338" className="bg-green-500 hover:bg-green-600 text-white font-bold text-base px-7 py-3.5 rounded-2xl transition shadow-lg flex items-center justify-center gap-2">
            {t.callBtn}
          </a>
          <a href="sms:+19567713338" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-base px-7 py-3.5 rounded-2xl transition flex items-center justify-center gap-2">
            {t.textBtn}
          </a>
        </div>
        <p className="text-blue-300 text-sm mt-4">{t.tagline}</p>
      </div>
    </section>
  );
}

function ServiceVisitBanner() {
  const { lang } = useSiteLang();
  const t = T[lang].serviceVisit;
  return (
    <section className="bg-blue-50 border-y border-blue-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl border-2 border-blue-900 p-6 md:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="shrink-0 text-center">
              <div className="text-5xl font-black text-blue-900">$120</div>
              <div className="text-xs font-bold text-blue-700 uppercase tracking-wide mt-1">{t.priceLabel}</div>
            </div>
            <div className="border-t md:border-t-0 md:border-l border-blue-100 pt-4 md:pt-0 md:pl-6">
              <h3 className="text-lg font-black text-blue-900 mb-3">{t.title}</h3>
              <ul className="space-y-2 text-slate-700 text-sm font-medium">
                {t.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className={`mt-0.5 shrink-0 ${i === 3 ? "text-blue-600" : "text-green-600"}`}>{i === 3 ? "ℹ️" : "✅"}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MaxBanner() {
  const { lang } = useSiteLang();
  const t = T[lang].maxBanner;
  function openChat() {
    const btn = document.querySelector<HTMLButtonElement>("[data-chat-trigger]");
    if (btn) btn.click();
  }
  return (
    <div className="bg-orange-500 px-4 py-3">
      <div className="max-w-3xl mx-auto flex items-center gap-3">
        <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-lg shrink-0">💬</div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-sm leading-tight">{t.title}</p>
          <p className="text-orange-100 text-xs leading-tight">{t.sub}</p>
        </div>
        <button onClick={openChat} className="shrink-0 bg-white text-orange-600 font-bold text-xs px-3.5 py-2 rounded-xl hover:bg-orange-50 transition">
          {t.btn}
        </button>
      </div>
    </div>
  );
}

function HowItWorks() {
  const { lang } = useSiteLang();
  const t = T[lang].howItWorks;
  const icons = ["📲", "👤", "📅", "✅"];
  return (
    <section className="py-16 px-4 bg-white border-t border-slate-100">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-600 font-bold text-xs uppercase tracking-widest">{t.badge}</span>
          <h2 className="text-3xl md:text-4xl font-black text-blue-900 mt-2">{t.title}</h2>
          <p className="text-slate-500 mt-3 max-w-md mx-auto text-sm leading-relaxed">{t.sub}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {t.steps.map((s, i) => (
            <div key={i} className="flex gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-5 hover:border-blue-200 transition">
              <div className="shrink-0 flex flex-col items-center gap-1 pt-0.5">
                <div className="w-9 h-9 bg-blue-900 text-white rounded-full flex items-center justify-center font-black text-sm">{i + 1}</div>
                <span className="text-2xl">{icons[i]}</span>
              </div>
              <div>
                <h3 className="font-bold text-blue-900 text-base leading-snug mb-1.5">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4">
          <span className="text-3xl shrink-0">💡</span>
          <p className="text-slate-700 text-sm leading-relaxed">
            <strong className="text-green-800">{t.proTipLabel}</strong>{" "}{t.proTip}{" "}
            <a href="sms:+19567713338" className="text-green-700 font-bold underline underline-offset-2">956-771-3338</a>.
          </p>
        </div>
      </div>
    </section>
  );
}

function SmallJobsWelcome() {
  const { lang } = useSiteLang();
  const t = T[lang].smallJobs;
  return (
    <section className="py-10 px-4 bg-blue-50 border-t border-blue-100">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <span className="text-green-600 font-bold text-xs uppercase tracking-widest">{t.badge}</span>
          <h2 className="text-3xl font-black text-blue-900 mt-2">{t.title}</h2>
          <p className="text-slate-500 mt-2 text-sm">{t.sub}</p>
        </div>
        <div className="flex items-center gap-3 bg-blue-900 text-white rounded-xl px-4 py-3 mb-3">
          <span className="text-xl shrink-0">📋</span>
          <div className="flex-1 min-w-0">
            <span className="font-bold text-sm">{t.highlightTitle}</span>
            <span className="text-blue-300 text-xs ml-2">{t.highlightSub}</span>
          </div>
          <span className="shrink-0 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">{t.highlightBadge}</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {t.jobs.map((j) => (
            <div key={j.label} className="bg-white border border-blue-100 rounded-xl px-3 py-2.5 flex items-center gap-2.5 hover:border-blue-300 hover:shadow-sm transition">
              <span className="text-base shrink-0">{j.icon}</span>
              <span className="text-sm font-semibold text-blue-900 leading-tight">{j.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-col sm:flex-row gap-2.5 justify-center">
          <a href="tel:9567713338" className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow">
            {t.callBtn}
          </a>
          <a href="sms:+19567713338?body=Hi%20Tony!%20I%20have%20a%20small%20repair%20I%20need%20help%20with." className="bg-blue-900 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm">
            {t.textBtn}
          </a>
        </div>
        <p className="text-center text-slate-400 text-xs mt-3">{t.footerNote}</p>
      </div>
    </section>
  );
}

function Services() {
  const { lang } = useSiteLang();
  const t = T[lang].services;
  const groupColors = [
    { color: "bg-blue-50 border-blue-100", labelColor: "text-blue-700" },
    { color: "bg-green-50 border-green-100", labelColor: "text-green-700" },
    { color: "bg-amber-50 border-amber-100", labelColor: "text-amber-700" },
  ];
  return (
    <section id="services" className="py-12 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-green-600 font-bold text-xs uppercase tracking-widest">{t.badge}</span>
          <h2 className="text-3xl md:text-4xl font-black text-blue-900 mt-2">{t.title}</h2>
          <p className="text-slate-500 mt-2 max-w-lg mx-auto text-sm">
            {t.sub} <strong className="text-blue-900">{t.subHighlight}</strong> {t.subEnd}
          </p>
        </div>
        <div className="mb-6 bg-blue-900 text-white rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="text-4xl shrink-0">📋</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-black text-lg leading-tight">{t.honeyDoTitle}</h3>
              <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">{t.honeyDoBadge}</span>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">{t.honeyDoDesc}</p>
          </div>
          <a href="sms:+19567713338?body=Hi%20Tony!%20I%20have%20a%20Honey-Do%20list%20I%20need%20help%20with." className="shrink-0 bg-green-500 hover:bg-green-400 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition flex items-center justify-center gap-2">
            {t.honeyDoBtn}
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {t.groups.map((group, idx) => (
            <div key={group.label} className={`rounded-2xl border ${groupColors[idx].color} p-4`}>
              <div className={`text-xs font-black uppercase tracking-widest mb-3 ${groupColors[idx].labelColor}`}>{group.label}</div>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-center gap-2.5 text-slate-700 text-sm font-medium">
                    <span className="text-base shrink-0">{item.icon}</span>
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-center text-slate-400 text-xs mb-6">{t.seniorNote}</p>
        <div className="text-center">
          <p className="text-slate-500 text-sm mb-4">{t.footerNote}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:9567713338" className="bg-green-600 hover:bg-green-700 text-white font-bold px-7 py-3 rounded-2xl transition flex items-center justify-center gap-2 text-sm shadow">
              {t.callBtn}
            </a>
            <a href="sms:+19567713338?body=Hi%20Tony!%20I%20have%20a%20repair%20question." className="bg-blue-900 hover:bg-blue-800 text-white font-bold px-7 py-3 rounded-2xl transition flex items-center justify-center gap-2 text-sm">
              {t.textBtn}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuickRequest() {
  const { lang } = useSiteLang();
  const t = T[lang].quickRequest;
  const [desc, setDesc] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [updates, setUpdates] = useState(false);

  function handleSend() {
    const nameTrim = name.trim();
    const phoneTrim = phone.trim();
    const descTrim = desc.trim();
    submitLead({ name: nameTrim, phone: phoneTrim, service: descTrim, notes: descTrim, source: "Form", updatesOptIn: updates });
    const parts = [`Request: ${descTrim}`];
    if (nameTrim) parts.push(`Name: ${nameTrim}`);
    if (phoneTrim) parts.push(`Phone: ${phoneTrim}`);
    parts.push("Sent via FIX N GO website.");
    const body = encodeURIComponent(parts.join("\n"));
    window.location.href = `sms:+19567713338?body=${body}`;
  }

  return (
    <section className="py-12 px-4 bg-slate-50 border-t border-slate-100">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-6">
          <span className="text-green-600 font-bold text-xs uppercase tracking-widest">{t.badge}</span>
          <h2 className="text-2xl font-black text-blue-900 mt-2">{t.title}</h2>
          <p className="text-slate-500 text-sm mt-2">{t.sub}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
          <textarea rows={3} placeholder={t.placeholder} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 resize-none" />
          <div className="grid grid-cols-2 gap-3">
            <input type="text" placeholder={t.namePlaceholder} value={name} onChange={(e) => setName(e.target.value)} className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-900" />
            <input type="tel" placeholder={t.phonePlaceholder} value={phone} onChange={(e) => setPhone(e.target.value)} className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-900" />
          </div>
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={updates}
              onChange={(e) => setUpdates(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded accent-blue-900 shrink-0"
            />
            <span className="text-slate-500 text-xs leading-relaxed">{t.checkboxLabel}</span>
          </label>
          <p className="text-slate-400 text-xs">{t.photoNote}</p>
          <button onClick={handleSend} disabled={!desc.trim() || !name.trim() || !phone.trim()} className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2">
            {t.btn}
          </button>
          <p className="text-center text-slate-400 text-xs">{t.footerNote}</p>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const { lang } = useSiteLang();
  const t = T[lang].whyChoose;
  return (
    <section className="bg-blue-900 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-400 font-bold text-xs uppercase tracking-widest">{t.badge}</span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">{t.title}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.points.map((p) => (
            <div key={p.title} className="bg-white/10 hover:bg-white/15 transition rounded-2xl p-6 flex gap-4">
              <div className="text-3xl shrink-0">{p.icon}</div>
              <div>
                <h3 className="font-bold text-white mb-1">{p.title}</h3>
                <p className="text-blue-200 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    id: "ceiling_fan",
    title: "Ceiling Fan Installation",
    desc: "Old pull-chain fixture swapped for a modern remote-control ceiling fan. Done in under 2 hours.",
    tag: "Electrical",
    compositeImg: ceilingFanPhoto,
    before: { img: "", label: "" },
    after:  { img: "", label: "" },
  },
  {
    id: "light_fixture",
    title: "Light Fixture Install",
    desc: "Builder-grade fixture replaced with a brushed nickel pendant light in the dining area.",
    tag: "Electrical",
    before: { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=75", label: "Builder-grade" },
    after:  { img: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&q=75", label: "New pendant" },
  },
  {
    id: "flooring",
    title: "Flooring Repair",
    desc: "Squeaky, lifting laminate planks re-secured and a cracked tile replaced in the entryway.",
    tag: "Flooring",
    before: { img: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=400&q=75", label: "Worn planks" },
    after:  { img: "https://images.unsplash.com/photo-1515263487990-61b07816b324?w=400&q=75", label: "Solid & level" },
  },
  {
    id: "tv_mount",
    title: "TV Mounting",
    desc: "65\" TV wall-mounted on drywall with studs located, cables managed behind the wall.",
    tag: "Installation",
    before: { img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=75", label: "On the stand" },
    after:  { img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=75", label: "Wall mounted" },
  },
  {
    id: "faucet",
    title: "Faucet Replacement",
    desc: "Leaking kitchen faucet removed and new pull-down sprayer installed. No mess, no drips.",
    tag: "Plumbing",
    before: { img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=75", label: "Old faucet" },
    after:  { img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=75", label: "New fixture" },
  },
  {
    id: "drywall",
    title: "Drywall Patch",
    desc: "Door handle hole patched, textured, and primed to match the existing wall surface.",
    tag: "Drywall",
    before: { img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=75", label: "Wall damage" },
    after:  { img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=75", label: "Smooth finish" },
  },
];

function RecentProjects() {
  const { lang } = useSiteLang();
  const t = T[lang].projects;
  return (
    <section className="py-16 px-4 bg-slate-50 border-t border-slate-200" id="projects">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-600 font-bold text-xs uppercase tracking-widest">{t.badge}</span>
          <h2 className="text-3xl md:text-4xl font-black text-blue-900 mt-2">{t.title}</h2>
          <p className="text-slate-500 mt-3 max-w-md mx-auto text-sm leading-relaxed">{t.sub}</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {PROJECTS.map((p, i) => {
            const ti = t.items[i];
            return (
              <div key={p.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                <div className="flex h-36 md:h-44 shrink-0">
                  {p.compositeImg ? (
                    <div className="flex-1 relative overflow-hidden">
                      <img src={p.compositeImg} alt={ti.title} className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 relative overflow-hidden">
                        <img src={p.before.img} alt={p.before.label} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="w-px bg-slate-200 shrink-0" />
                      <div className="flex-1 relative overflow-hidden">
                        <img src={p.after.img} alt={p.after.label} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                    </>
                  )}
                </div>
                <div className="p-3 md:p-4 flex flex-col gap-1.5 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-black text-blue-900 text-sm md:text-base leading-tight">{ti.title}</h3>
                    <span className="shrink-0 bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100">{ti.tag}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-10 bg-blue-900 rounded-2xl p-6 md:p-8 text-center text-white">
          <p className="font-bold text-base md:text-lg mb-1">{t.ctaTitle}</p>
          <p className="text-blue-200 text-sm mb-5">{t.ctaSub}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="sms:+19567713338?body=Hi%20Tony!%20I%20have%20a%20project%20I%27d%20like%20your%20help%20with." className="bg-green-500 hover:bg-green-600 text-white font-bold px-7 py-3.5 rounded-xl transition flex items-center justify-center gap-2">
              {t.ctaTextBtn}
            </a>
            <a href="tel:9567713338" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-7 py-3.5 rounded-xl transition flex items-center justify-center gap-2">
              {t.ctaCallBtn}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceArea() {
  const { lang } = useSiteLang();
  const t = T[lang].serviceArea;
  return (
    <section className="py-12 px-4 bg-white border-t border-slate-100">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-green-600 font-bold text-xs uppercase tracking-widest">{t.badge}</span>
        <h2 className="text-2xl font-black text-blue-900 mt-2 mb-4">{t.title}</h2>
        <p className="text-slate-500 text-sm leading-relaxed max-w-md mx-auto mb-6">{t.sub}</p>
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-900 font-semibold text-sm px-6 py-3 rounded-full">
          {t.pill}
        </div>
        <p className="text-slate-400 text-xs mt-4">{t.footerNote}</p>
      </div>
    </section>
  );
}

function Footer() {
  const { lang } = useSiteLang();
  const t = T[lang].footer;
  return (
    <footer className="bg-blue-950 text-slate-400 py-14 px-4 border-t border-blue-900">
      <div className="max-w-4xl mx-auto text-center space-y-5">
        <span className="text-3xl font-black text-white tracking-tighter">
          FIX<span className="bg-green-500 text-white px-2 py-0.5 rounded mx-1 text-2xl font-bold">N</span>GO
        </span>
        <p className="text-white text-lg font-semibold">{t.quote}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
          <a href="tel:9567713338" className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2 text-base">
            📞 956-771-3338
          </a>
          <a href="mailto:fixngotoday@gmail.com" className="bg-white/10 hover:bg-white/15 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2 text-base border border-white/10">
            ✉️ fixngotoday@gmail.com
          </a>
        </div>
        <p className="text-sm text-slate-400 pt-2">{t.hours}</p>
        <p className="text-xs text-slate-500 pt-1">{t.copyright}</p>
      </div>
    </footer>
  );
}

type Lang = "en" | "es";
type ChatMsg = { sender: "bot" | "user"; text: string };
type ActionMsg = { type: "action"; smsHref: string; emailHref: string; lang?: Lang };
type MsgItem = ChatMsg | ActionMsg;

function isAfterHours(): boolean {
  // Convert current time to America/Chicago (Central Time, handles DST automatically)
  const now = new Date();
  const chicagoStr = now.toLocaleString("en-US", { timeZone: "America/Chicago" });
  const chicagoDate = new Date(chicagoStr);
  const day = chicagoDate.getDay();   // 0 = Sunday … 6 = Saturday
  const hour = chicagoDate.getHours(); // 0–23
  const isWeekend = day === 0 || day === 6;
  const isOutsideHours = hour < 8 || hour >= 17; // before 8 AM or at/after 5 PM
  return isWeekend || isOutsideHours;
}

function detectSpanish(text: string): boolean {
  const lower = text.toLowerCase();
  const spanishChars = /[áéíóúüñ¿¡]/;
  const spanishWords = /\b(hola|necesito|quiero|tengo|puedes|puede|ayuda|reparar|reparación|instalar|instalación|arreglar|casa|baño|cocina|pared|techo|piso|gracias|por favor|buenos|buenas|días|tardes|noches|sí|cómo|qué|cuándo|dónde|cuánto|mi|me|es|un|una|hay|esto|ese|esa|necesito|problema|roto|arreglo|favor|nombre|zona|área)\b/;
  return spanishChars.test(text) || spanishWords.test(lower);
}

// ─── Smart extraction helpers ─────────────────────────────────────────────────
const PHONE_RE = /\b(\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g;

function extractPhone(text: string): string {
  const m = text.match(PHONE_RE);
  return m ? m[0].replace(/\D/g, "").slice(-10) : "";
}

// Strips common "my name is …" / "soy …" prefixes then returns up to 2 name words,
// stopping before prepositions or location words.
function extractName(text: string, _lang: Lang): string {
  let s = text.replace(PHONE_RE, "").trim();
  // EN + ES intro phrases (strip regardless of detected lang — people mix)
  s = s.replace(/^(hola\s+)?(soy|me llamo|mi nombre es|me dicen)\s+/i, "");
  s = s.replace(/^(my name is|i'?m\s+(?!from\b|in\b|at\b|near\b|on\b)|i am|call me|it'?s|this is|they call me|name'?s?|hi[,\s]+i'?m|hey[,\s]+i'?m)\s*/i, "");
  s = s.replace(/^[,;\s.]+|[,;\s.]+$/g, "").trim();
  if (!s) return "";
  // Collect name words; stop at prepositions or location indicators
  const stopWord = /^(from|in|at|near|by|on|off|of|and|next|across|around|the|and|i'm|im|is)$/i;
  const locationStart = /^(north|south|east|west|ne|nw|se|sw|northwest|northeast|southwest|southeast|downtown|rochester|mn|mayo|near|by)/i;
  const words = s.split(/\s+/);
  const nameWords: string[] = [];
  for (const w of words) {
    if (stopWord.test(w)) break;
    if (nameWords.length > 0 && locationStart.test(w)) break;
    nameWords.push(w);
    if (nameWords.length >= 2) break;
  }
  // If the first "word" looks like a location itself, bail out
  if (nameWords.length === 1 && locationStart.test(nameWords[0])) return "";
  return nameWords.join(" ");
}

// Returns true when the entire message is just a greeting — no service in it.
function isGreeting(text: string): boolean {
  const t = text.trim().toLowerCase().replace(/[!¡?¿.,\s]+$/, "").replace(/^[¡¿]/, "");
  const greetRe = /^(hi|hey|hello|hola|buenas|buenos|buen día|buen dia|buenos días|buenos dias|good morning|good afternoon|good evening|good day|yo|sup|howdy|hiya|heya|salut|alo|aló)(\s+(there|everyone|all|folks|guys|tony|max))?$/;
  return greetRe.test(t);
}

// Returns true when the user's answer looks like just a neighbourhood / location
// with no name — e.g. "SW Rochester", "near Costco", "55902"
function looksLikeLocationOnly(text: string): boolean {
  const clean = text.replace(PHONE_RE, "").replace(/^[,;\s.]+|[,;\s.]+$/g, "").trim();
  if (!clean) return false;
  const locationLeads = /^(north|south|east|west|ne|nw|se|sw|northwest|northeast|southwest|southeast|downtown|near|by|off|next to|across|around|in |on the|rochester|mn\b|\d{5})/i;
  return locationLeads.test(clean) && clean.split(/\s+/).length <= 6;
}

// Returns true for one-word or very short acknowledgement messages.
function isShortAck(text: string): boolean {
  const t = text.trim().toLowerCase().replace(/[!?.,¡¿\s]+$/g, "");
  if (t.length <= 3) return true;
  const acks = /^(ok|okay|sure|yes|yeah|yep|yup|alright|great|got it|sounds good|thanks|thank you|sí|si|dale|bueno|claro|listo|perfecto|gracias|mhm|uh huh)$/;
  return acks.test(t);
}

// Returns true when the customer is asking about price or cost.
function isPricingQuestion(text: string): boolean {
  return /\b(how much|price|cost|fee|charge|rate|estimate|quote|pricing|cuánto|cuanto|costo|precio|cobras?|cobran?|cuesta|vale)\b/i.test(text);
}

// Returns a smart clarifying question tailored to the service type.
function getClarifyingQuestion(svc: string, lang: Lang): string {
  const s = svc.toLowerCase();
  if (lang === "en") {
    if (/door|hinge|knob|lock/.test(s))      return "Is it sticking, not closing right, or something with the hardware?";
    if (/fan|ceiling fan/.test(s))            return "Is it not spinning, making noise, or does it need installing?";
    if (/faucet|sink|leak|drip|plumb/.test(s)) return "Is it dripping, leaking under the sink, or something else?";
    if (/drywall|hole|patch|wall/.test(s))    return "Is it a small hole or a larger section that needs work?";
    if (/tv|mount|hang/.test(s))              return "What size TV, and do you already have a mount?";
    if (/floor|tile/.test(s))                 return "Is it a few tiles or a larger area?";
    if (/light|fixture|switch/.test(s))       return "Is it not working, or does it need replacing entirely?";
    if (/furniture|assembl/.test(s))          return "Something that came in a box, or does it need repair?";
    return "Can you tell me a bit more about what's going on?";
  } else {
    if (/puerta|bisagra|cerradura|manija/.test(s)) return "¿Está atascada, no cierra bien, o es el picaporte?";
    if (/ventilador|abanico/.test(s))              return "¿No funciona, hace ruido, o hay que instalarlo?";
    if (/llave|grifo|fuga|gotera|plomería|plomeria/.test(s)) return "¿Está goteando, hay fuga bajo el lavabo, o algo distinto?";
    if (/pared|drywall|hoyo|hueco/.test(s))        return "¿Es un hoyo pequeño o hay más área afectada?";
    if (/televisión|television|tv|pantalla/.test(s)) return "¿De qué tamaño es y ya tienes el soporte?";
    if (/piso|baldosa|azulejo/.test(s))            return "¿Son pocas piezas o un área mayor?";
    if (/luz|foco|interruptor/.test(s))            return "¿No funciona o hay que reemplazarla?";
    if (/mueble|closet/.test(s))                   return "¿Hay que armarlo o es una reparación?";
    return "¿Puedes contarme un poco más sobre el problema?";
  }
}

const REPLIES: Record<Lang, {
  afterHoursNote: string;
  greeting: string;
  step0: (svc: string) => string;
  step0Short: string;
  step1: string;
  step1Short: string;
  step2: (name: string) => string;
  step3ready: string;
  stepDone: string;
  askName: string;
  pricingInfo: string;
  actionSms: string;
  actionEmail: string;
  placeholder0: string;
  placeholderN: string;
}> = {
  en: {
    afterHoursNote: "Just a heads-up — Tony's office hours are Mon–Fri, 8 AM–5 PM Central. He still checks messages regularly and will get back to you as soon as he can.",
    greeting: "Hi, I'm Max with FIX N GO.\n\nWhat can Tony help you with today?",
    step0: (svc) => getClarifyingQuestion(svc, "en"),
    step0Short: "Can you tell me a bit more about what's going on?",
    step1: "Tony can take care of that. If you want him to follow up directly, drop your name and a good number to reach you.",
    step1Short: "Sure — if you want Tony to call you back, just share your name and best number.",
    step2: (name) => `Got it, ${name}. What part of Rochester are you in, and when's a good time to reach you?`,
    step3ready: "Quick note: the visit starts at $120 — covers the trip, evaluation, and small work when possible. If it's a bigger repair, Tony walks you through the cost before starting anything.",
    stepDone: "Tony will follow up soon. You can also text him directly at 956-771-3338.",
    askName: "Got it — what name should Tony put on the request?",
    pricingInfo: "The visit starts at $120. That covers travel, a full look at the job, and minor work when possible. If the repair is bigger, Tony goes over the cost with you before touching anything.",
    actionSms: "💬 Text to Tony",
    actionEmail: "✉️ Send by Email",
    placeholder0: "Describe what you need...",
    placeholderN: "Your answer...",
  },
  es: {
    afterHoursNote: "Solo un aviso — el horario de Tony es lunes a viernes, 8 AM–5 PM hora central. Aun así revisa mensajes y te responde en cuanto pueda.",
    greeting: "Hola, soy Max de FIX N GO.\n\n¿Con qué puede ayudarte Tony hoy?",
    step0: (svc) => getClarifyingQuestion(svc, "es"),
    step0Short: "¿Puedes contarme un poco más sobre el problema?",
    step1: "Tony puede encargarse de eso. Si quieres que te contacte directo, deja tu nombre y el mejor número para llamarte.",
    step1Short: "Claro — si quieres que Tony te llame, deja tu nombre y número.",
    step2: (name) => `Perfecto, ${name}. ¿En qué parte de Rochester estás y cuándo es buen momento para llamarte?`,
    step3ready: "Un dato: la visita comienza desde $120 — incluye el traslado, revisión y arreglos menores si es posible. Si es mayor, Tony te explica el costo antes de empezar.",
    stepDone: "Tony te contactará pronto. También puedes escribirle al 956-771-3338.",
    askName: "Perfecto. ¿A qué nombre le pongo la solicitud a Tony?",
    pricingInfo: "La visita comienza desde $120. Eso incluye el traslado, una revisión completa y arreglos menores cuando es posible. Si el trabajo es mayor, Tony te explica el costo antes de empezar.",
    actionSms: "💬 Enviar texto a Tony",
    actionEmail: "✉️ Enviar por correo",
    placeholder0: "Describe lo que necesitas...",
    placeholderN: "Tu respuesta...",
  },
};

// ─── Voice input hook (Web Speech API) ───────────────────────────────────────
function useSpeechInput(lang: Lang, onResult: (text: string) => void) {
  const [listening, setListening] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const RecAPI = typeof window !== "undefined" ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition) : null;
  const supported = !!RecAPI;

  function start() {
    if (!RecAPI) return;
    try { recRef.current?.abort(); } catch { /* ignore */ }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec: any = new RecAPI();
    rec.lang = lang === "es" ? "es-US" : "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.continuous = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (e: any) => {
      const transcript: string = e.results[0][0].transcript;
      onResult(transcript);
      setListening(false);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    try { rec.start(); setListening(true); } catch { setListening(false); }
  }

  function stop() {
    try { recRef.current?.stop(); } catch { /* ignore */ }
    setListening(false);
  }

  useEffect(() => {
    if (recRef.current) recRef.current.lang = lang === "es" ? "es-US" : "en-US";
  }, [lang]);

  return { listening, start, stop, supported };
}

// ─── Voice output hook (SpeechSynthesis) ─────────────────────────────────────
function useSpeechOutput() {
  const [muted, setMuted] = useState(true); // opt-in: starts muted
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  function speak(text: string, lang: Lang) {
    if (!supported || muted) return;
    window.speechSynthesis.cancel();
    // Keep spoken text short — first sentence only
    const short = text.split(/[.\n]/)[0]?.trim() ?? text;
    const utt = new SpeechSynthesisUtterance(short.length > 120 ? short.slice(0, 120) + "…" : short);
    utt.lang = lang === "es" ? "es-US" : "en-US";
    utt.rate = 1.0;
    utt.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const target = lang === "es" ? "es" : "en";
    const voice = voices.find(v => v.lang.startsWith(target) && v.localService)
               || voices.find(v => v.lang.startsWith(target));
    if (voice) utt.voice = voice;
    window.speechSynthesis.speak(utt);
  }

  function cancel() { if (supported) window.speechSynthesis.cancel(); }

  return { speak, cancel, muted, setMuted, supported };
}

// ─── SVG icons ────────────────────────────────────────────────────────────────
function MicIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
      <line x1="12" y1="19" x2="12" y2="23"/>
      <line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  );
}
function SpeakerIcon({ muted, className }: { muted: boolean; className?: string }) {
  return muted ? (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
    </svg>
  ) : (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    </svg>
  );
}

function Chatbot() {
  const { lang: siteLang } = useSiteLang();
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>(siteLang);
  const afterHours = isAfterHours();
  const [messages, setMessages] = useState<MsgItem[]>(() => {
    const initLang = siteLang;
    return afterHours
      ? [
          { sender: "bot", text: REPLIES[initLang].afterHoursNote },
          { sender: "bot", text: REPLIES[initLang].greeting },
        ]
      : [{ sender: "bot", text: REPLIES[initLang].greeting }];
  });
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [langLocked, setLangLocked] = useState(false);
  const [lead, setLead] = useState({ service: "", name: "", phone: "", callbackTime: "" });
  const scrollRef = useRef<HTMLDivElement>(null);

  const speech = useSpeechOutput();
  const mic = useSpeechInput(lang, (text) => {
    setInput(text);
  });

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  // Close mic when chat closes
  useEffect(() => { if (!open) mic.stop(); }, [open]);

  function addMsg(msg: MsgItem) {
    setMessages((prev) => [...prev, msg]);
  }

  function addBotMsg(text: string, spokenLang: Lang) {
    addMsg({ sender: "bot", text });
    speech.speak(text, spokenLang);
  }

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    mic.stop();
    speech.cancel();
    addMsg({ sender: "user", text });
    setInput("");

    // Detect language on first message; lock it so a later message can't flip it
    const activeLang: Lang = !langLocked ? (detectSpanish(text) ? "es" : "en") : lang;
    if (!langLocked) { setLang(activeLang); setLangLocked(true); }
    const r = REPLIES[activeLang];

    setTimeout(() => {
      // Pricing question at any point — answer inline and don't advance the step
      if (step <= 3 && isPricingQuestion(text)) {
        addBotMsg(r.pricingInfo, activeLang);
        return;
      }

      if (step === 0) {
        if (isGreeting(text)) {
          const greetBack = activeLang === "es"
            ? "¡Hola! 👋 ¿Qué tipo de reparación necesitas?"
            : "Hey! 👋 What can Tony help you with today?";
          addBotMsg(greetBack, activeLang);
          // Stay at step 0 — wait for the actual service description
        } else {
          // Service received — silently capture any contact info already in the message
          const silentPhone = extractPhone(text);
          const silentName = extractName(text, activeLang);
          setLead(l => ({
            ...l,
            service: text,
            name: silentName || l.name,
            phone: silentPhone || l.phone,
          }));
          const afterHoursPrefix = afterHours && activeLang === "es"
            ? REPLIES.es.afterHoursNote + "\n\n" : "";
          // Ask a smart clarifying question about the specific job type
          addBotMsg(afterHoursPrefix + (isShortAck(text) ? r.step0Short : r.step0(text)), activeLang);
          setStep(1);
        }

      } else if (step === 1) {
        // Job discussion — user answered the clarifying question
        // Silently capture any contact info they happened to share
        const phone = extractPhone(text);
        const name = extractName(text, activeLang);
        setLead(l => ({
          ...l,
          name: name || l.name,
          phone: phone || l.phone,
        }));
        // Acknowledge the job context, then casually invite contact info
        addBotMsg(isShortAck(text) ? r.step1Short : r.step1, activeLang);
        setStep(2);

      } else if (step === 2) {
        // Contact collection — extract name + phone from natural input
        const phone = extractPhone(text);
        const name = extractName(text, activeLang);

        if (!name && !lead.name) {
          // Got location or number only — ask for name specifically
          setLead(l => ({ ...l, phone: phone || l.phone }));
          addBotMsg(r.askName, activeLang);
          // Stay at step 2
        } else {
          const finalName = name || lead.name;
          const firstName = finalName.split(/\s+/)[0] || (activeLang === "es" ? "allí" : "there");
          setLead(l => ({ ...l, name: finalName, phone: phone || l.phone }));
          addBotMsg(r.step2(firstName), activeLang);
          setStep(3);
        }

      } else if (step === 3) {
        // Area + callback time received — submit lead, show $120 note, display action buttons
        const updatedLead = { ...lead, callbackTime: text };
        setLead(updatedLead);
        submitLead({
          name: updatedLead.name,
          phone: updatedLead.phone,
          service: updatedLead.service,
          notes: `Area & Callback: ${text}`,
          source: "Chat",
        });
        const smsBody = encodeURIComponent(
          `FIX N GO Lead:\nService: ${updatedLead.service}\nName: ${updatedLead.name}\nPhone: ${updatedLead.phone}\nArea & Callback: ${text}\n\nSent via website assistant.`
        );
        const emailBody = encodeURIComponent(
          `Hi Tony,\n\nNew request from the website assistant:\n\nService: ${updatedLead.service}\nName: ${updatedLead.name}\nPhone: ${updatedLead.phone}\nArea & Callback: ${text}\n\nPlease follow up!`
        );
        addBotMsg(r.step3ready, activeLang);
        setTimeout(() => addMsg({
          type: "action",
          smsHref: `sms:+19567713338?body=${smsBody}`,
          emailHref: `mailto:fixngotoday@gmail.com?subject=New%20Service%20Request%20-%20FIX%20N%20GO&body=${emailBody}`,
          lang: activeLang,
        }), 300);
        setStep(4);

      } else {
        // After action buttons — wrap up
        addBotMsg(r.stepDone, activeLang);
      }
    }, 600);
  }

  const r = REPLIES[lang];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {!open && (
        <div className="bg-orange-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow animate-bounce">
          Questions? Chat with Max →
        </div>
      )}
      <button
        data-chat-trigger
        onClick={() => setOpen((o) => !o)}
        className="bg-orange-500 hover:bg-orange-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105 text-2xl"
        title="Chat with Max"
      >
        {open ? "✕" : "💬"}
      </button>

      {open && (
        <div className="bg-white w-[320px] md:w-[380px] h-[500px] rounded-2xl shadow-2xl flex flex-col border border-slate-200 absolute bottom-16 right-0 overflow-hidden">
          {/* Header */}
          <div className="bg-blue-900 text-white px-4 py-3.5 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
              <div>
                <div className="font-bold text-sm leading-none">Max — FIX N GO</div>
                <div className="text-blue-200 text-xs mt-0.5">Rochester, MN · Service Coordinator</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Voice output toggle */}
              {speech.supported && (
                <button
                  onClick={() => { speech.setMuted(m => !m); speech.cancel(); }}
                  title={speech.muted ? "Unmute Max's voice" : "Mute Max's voice"}
                  className="text-blue-300 hover:text-white transition p-1 rounded-lg hover:bg-white/10"
                >
                  <SpeakerIcon muted={speech.muted} className="w-4 h-4" />
                </button>
              )}
              <button onClick={() => setOpen(false)} className="text-blue-200 hover:text-white text-lg transition leading-none ml-1">
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
            {messages.map((msg, i) => {
              if ("type" in msg && msg.type === "action") {
                const btnLang = (msg as ActionMsg).lang ?? "en";
                const btnR = REPLIES[btnLang];
                return (
                  <div key={i} className="flex flex-col gap-2 pt-1">
                    <a href={msg.smsHref} className="bg-green-600 hover:bg-green-700 text-white text-center py-3 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2">
                      {btnR.actionSms}
                    </a>
                    <a href={msg.emailHref} className="bg-blue-900 hover:bg-blue-800 text-white text-center py-3 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2">
                      {btnR.actionEmail}
                    </a>
                  </div>
                );
              }
              const m = msg as ChatMsg;
              return (
                <div key={i} className={`flex ${m.sender === "user" ? "justify-end" : "items-start"}`}>
                  <div className={`px-4 py-3 rounded-2xl max-w-[85%] leading-relaxed whitespace-pre-line ${
                    m.sender === "user"
                      ? "bg-blue-900 text-white rounded-br-sm"
                      : "bg-slate-100 text-slate-800 rounded-bl-sm"
                  }`}>
                    {m.text}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input area */}
          <div className="p-3 border-t border-slate-100 flex gap-2 bg-slate-50 shrink-0">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder={mic.listening ? (lang === "es" ? "Escuchando…" : "Listening…") : (step === 0 ? r.placeholder0 : r.placeholderN)}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="w-full pl-3.5 pr-10 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 text-sm bg-white"
              />
              {mic.supported && (
                <button
                  onPointerDown={(e) => { e.preventDefault(); mic.listening ? mic.stop() : mic.start(); }}
                  title={mic.listening ? "Stop listening" : "Speak to Max"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center justify-center"
                >
                  {mic.listening ? (
                    <span className="relative flex items-center justify-center w-6 h-6">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-60 animate-ping" />
                      <MicIcon className="relative w-4 h-4 text-red-500" />
                    </span>
                  ) : (
                    <MicIcon className="w-4 h-4 text-slate-400 hover:text-blue-900 transition-colors" />
                  )}
                </button>
              )}
            </div>
            <button
              onClick={handleSend}
              className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2.5 rounded-xl transition font-bold"
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [siteLang, setSiteLang] = useState<SiteLang>("en");
  return (
    <SiteLangCtx.Provider value={{ lang: siteLang, setLang: setSiteLang }}>
      <div className="min-h-screen">
        <TopBar />
        <Navbar />
        <Hero />
        <MaxBanner />
        <HowItWorks />
        <SmallJobsWelcome />
        <Services />
        <QuickRequest />
        <WhyChoose />
        <RecentProjects />
        <ServiceArea />
        <Footer />
        <Chatbot />
      </div>
    </SiteLangCtx.Provider>
  );
}

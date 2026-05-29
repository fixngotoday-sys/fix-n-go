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
      h1b: "No Hassle.",
      bullets: ["Fast Response", "Fair Pricing", "Small Jobs Welcome"] as const,
      callLine: "Owner-Operated • Direct Communication • Local Service",
      formTitle: "Request Service",
      formSub: "Tell us what you need and we'll get back to you.",
      namePlaceholder: "Your name*",
      phonePlaceholder: "Phone number*",
      emailPlaceholder: "Email address*",
      areaPlaceholder: "Your neighborhood or area*",
      descPlaceholder: "Describe your project…",
      photoLabel: "Attach photos (optional)",
      photoSelected: "photo(s) selected",
      formBtn: "Get My Estimate",
      sending: "Sending…",
      requiredNote: "* Required fields",
      errorMsg: "Something went wrong — please try again or call 507-580-5815.",
      successTitle: "Request Sent!",
      successMsg: "Tony will follow up after reviewing your request.",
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
    howItWorks: {
      badge: "Simple & Transparent",
      title: "How It Works",
      sub: "Getting a repair done shouldn't be complicated. Here's what to expect when you work with Tony.",
      steps: [
        { title: "Call, Text, or Request Online", desc: "Reach out however is easiest for you. A quick text or call is all it takes to get started. Photos or short videos of the issue are always helpful — they let Tony come fully prepared." },
        { title: "Every Request Gets Personal Review", desc: "Requests are reviewed before scheduling so Tony can understand the project, gather details if needed, and arrive fully prepared. You'll always know who you're working with." },
        { title: "Scheduling Your On-Site Visit", desc: "Scheduling depends on workload, project size, and availability. After reviewing your request, Tony will discuss available appointment times and confirm directly with you." },
        { title: "Clear Pricing Before Work Begins", desc: "On-site visits start at $120. That covers travel, evaluation, and troubleshooting — plus minor repair work when possible. If a larger job is needed, Tony walks you through the options and cost before anything begins." },
      ],
      proTipLabel: "Pro tip:",
      proTip: "A quick photo or video of the issue helps Tony understand the job before he arrives and come fully prepared. You can text photos directly to",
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
      callBtn: "📞 Call Tony — 507-580-5815",
      textBtn: "💬 Send a Text",
      groups: [
        { label: "Installations", items: [{ icon: "🔄", name: "Ceiling Fans" }, { icon: "💡", name: "Light Fixtures" }, { icon: "📺", name: "TV Mounting" }, { icon: "🔑", name: "Door Hardware" }] },
        { label: "Repairs", items: [{ icon: "🖼️", name: "Drywall Patches" }, { icon: "🚰", name: "Faucet Repairs" }, { icon: "🪵", name: "Flooring Touch-Ups" }, { icon: "🔧", name: "Minor Home Repairs" }] },
        { label: "Home Help", items: [{ icon: "🪑", name: "Furniture Assembly" }, { icon: "📦", name: "Small Moving Help" }, { icon: "🗂️", name: "Shelving & Removal" }, { icon: "🧰", name: "Odd Jobs" }] },
      ],
    },
    quickRequest: {
      badge: "Fast Local Response · Small Jobs Welcome",
      title: "Tell Tony What You Need Help With",
      sub: "Include photos and project details — Tony personally reviews every request and follows up after reviewing the information.",
      placeholder: "Describe what you need help with… a few details or measurements go a long way.",
      namePlaceholder: "Your name*",
      phonePlaceholder: "Phone number*",
      areaPlaceholder: "Area or neighborhood (SW Rochester, Byron, NW…)",
      emailPlaceholder: "Email address (optional)",
      contactLabel: "Preferred contact method",
      contactOptions: ["Text", "Call", "Email"] as const,
      timePlaceholder: "Best time to reach you (optional)",
      photoLabel: "Attach photos (optional)",
      photoSelected: "photo(s) selected",
      photoNote: "Photos help Tony understand the project faster — you can also text them to 507-580-5815 after submitting.",
      btn: "Send Request to Tony",
      sending: "Sending…",
      successTitle: "Request Sent!",
      successMsg: "Tony will follow up directly. Got photos? Text them to 507-580-5815.",
      successSub: "Tony reviews requests and follows up as soon as possible.",
      textPhotoBtn: "Text Photos to Tony",
      errorMsg: "Something went wrong — please try again or text Tony at 507-580-5815.",
      requiredNote: "* Required fields",
    },
    whyChoose: {
      badge: "Trusted by Rochester Homeowners",
      title: "Why Customers Choose FIX N GO",
      points: [
        { icon: "⚡", title: "Prompt, Personal Response", desc: "Tony personally reviews every request and follows up as quickly as his schedule allows. Every request gets his attention." },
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
      ctaCallBtn: "📞 Call 507-580-5815",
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
      h1b: "Sin Complicaciones.",
      bullets: ["Respuesta Rápida", "Precios Justos", "Trabajos Pequeños Bienvenidos"] as const,
      callLine: "Negocio Propio • Comunicación Directa • Servicio Local",
      formTitle: "Solicitar Servicio",
      formSub: "Cuéntanos qué necesitas y te responderemos pronto.",
      namePlaceholder: "Tu nombre*",
      phonePlaceholder: "Teléfono*",
      emailPlaceholder: "Correo electrónico*",
      areaPlaceholder: "Tu colonia o área*",
      descPlaceholder: "Describe tu proyecto…",
      photoLabel: "Adjuntar fotos (opcional)",
      photoSelected: "foto(s) seleccionada(s)",
      formBtn: "Solicitar Presupuesto",
      sending: "Enviando…",
      requiredNote: "* Campos requeridos",
      errorMsg: "Algo salió mal — inténtalo de nuevo o llama al 507-580-5815.",
      successTitle: "¡Solicitud Enviada!",
      successMsg: "Tony revisará tu solicitud y te contactará pronto.",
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
    howItWorks: {
      badge: "Simple y Transparente",
      title: "Cómo Funciona",
      sub: "Hacer una reparación no debería ser complicado. Esto es lo que puedes esperar al trabajar con Tony.",
      steps: [
        { title: "Llama, Escribe o Solicita en Línea", desc: "Contáctanos como más te convenga. Un mensaje rápido o una llamada es todo lo que necesitas. Las fotos o videos del problema siempre ayudan — le permiten a Tony llegar preparado." },
        { title: "Cada Solicitud Recibe Revisión Personal", desc: "Las solicitudes se revisan antes de programar para que Tony pueda entender el proyecto, recopilar detalles si es necesario, y llegar completamente preparado. Siempre sabrás con quién estás trabajando." },
        { title: "Programación de tu Visita a Domicilio", desc: "La programación depende de la carga de trabajo, el tamaño del proyecto y la disponibilidad. Después de revisar tu solicitud, Tony hablará sobre los horarios disponibles y confirmará directamente contigo." },
        { title: "Precios Claros Antes de Empezar", desc: "Las visitas a domicilio comienzan desde $120. Eso incluye el traslado, evaluación y diagnóstico — más reparaciones menores cuando es posible. Si se necesita más trabajo, Tony te explica el costo antes de comenzar." },
      ],
      proTipLabel: "Consejo:",
      proTip: "Una foto o video del problema ayuda a Tony a entender el trabajo antes de llegar y prepararse mejor. Puedes enviar fotos directamente al",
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
      callBtn: "📞 Llamar a Tony — 507-580-5815",
      textBtn: "💬 Enviar Mensaje",
      groups: [
        { label: "Instalaciones", items: [{ icon: "🔄", name: "Ventiladores de Techo" }, { icon: "💡", name: "Lámparas y Luces" }, { icon: "📺", name: "Montaje de TV" }, { icon: "🔑", name: "Cerraduras y Manijas" }] },
        { label: "Reparaciones", items: [{ icon: "🖼️", name: "Parches de Drywall" }, { icon: "🚰", name: "Reparación de Llaves" }, { icon: "🪵", name: "Pisos y Laminados" }, { icon: "🔧", name: "Reparaciones Menores" }] },
        { label: "Ayuda en Casa", items: [{ icon: "🪑", name: "Ensamble de Muebles" }, { icon: "📦", name: "Mudanzas Pequeñas" }, { icon: "🗂️", name: "Estantes y Desmontaje" }, { icon: "🧰", name: "Trabajos Varios" }] },
      ],
    },
    quickRequest: {
      badge: "Respuesta Local Rápida · Trabajos Pequeños Bienvenidos",
      title: "Dile a Tony Con Qué Necesitas Ayuda",
      sub: "Incluye fotos y detalles del proyecto — Tony revisa personalmente cada solicitud y responde después de revisar la información.",
      placeholder: "Describe con qué necesitas ayuda… unos detalles o medidas ayudan mucho.",
      namePlaceholder: "Tu nombre*",
      phonePlaceholder: "Número de teléfono*",
      areaPlaceholder: "Zona o vecindario (SW Rochester, Byron, NW…)",
      emailPlaceholder: "Correo electrónico (opcional)",
      contactLabel: "Método de contacto preferido",
      contactOptions: ["Mensaje de texto", "Llamada", "Correo"] as const,
      timePlaceholder: "Mejor hora para llamarte (opcional)",
      photoLabel: "Adjuntar fotos (opcional)",
      photoSelected: "foto(s) seleccionada(s)",
      photoNote: "Las fotos ayudan a Tony a entender el trabajo — también puedes enviárselas al 507-580-5815 después de enviar.",
      btn: "Enviar Solicitud a Tony",
      sending: "Enviando…",
      successTitle: "¡Solicitud Enviada!",
      successMsg: "Tony te contactará directamente. ¿Tienes fotos? Envíalas al 507-580-5815.",
      successSub: "Tony revisa las solicitudes y responde tan pronto como sea posible.",
      textPhotoBtn: "Enviar Fotos a Tony",
      errorMsg: "Algo salió mal — inténtalo de nuevo o escríbele a Tony al 507-580-5815.",
      requiredNote: "* Campos requeridos",
    },
    whyChoose: {
      badge: "De Confianza entre Propietarios de Rochester",
      title: "Por Qué los Clientes Eligen FIX N GO",
      points: [
        { icon: "⚡", title: "Respuesta Pronta y Personal", desc: "Tony revisa personalmente cada solicitud y responde tan pronto como su agenda lo permite. Cada solicitud recibe su atención." },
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
      ctaCallBtn: "📞 Llamar al 507-580-5815",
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
import officialLogo from "@assets/LOGO2_1780081417831.png";

async function submitLead(data: {
  name: string;
  phone: string;
  email?: string;
  area?: string;
  service?: string;
  notes?: string;
  preferredContact?: string;
  source: "Chat" | "Form" | "Text" | "Call";
  updatesOptIn?: boolean;
}): Promise<void> {
  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Lead submission failed: ${res.status}`);
}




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
          <a href="tel:5075805815" className="text-green-400 font-semibold hover:text-green-300 transition">507-580-5815</a>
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
        <div className="flex items-center">
          <img src={officialLogo} alt="FIX N GO Handyman" className="h-[90px] w-auto" />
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
            href="tel:5075805815"
            className="text-blue-900 font-bold hidden md:flex items-center gap-1.5 hover:text-blue-700 transition text-sm"
          >
            📞 507-580-5815
          </a>
          <a
            href="#request"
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
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [desc, setDesc] = useState("");
  const [photoNames, setPhotoNames] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    try {
      await submitLead({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        area: area.trim(),
        service: desc.trim(),
        source: "Form",
      });
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = "w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white";

  return (
    <section id="request" className="bg-gradient-to-br from-blue-900 via-blue-900 to-blue-950 text-white py-10 md:py-14 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">

          {/* ── LEFT: headline + bullets ── */}
          <div className="text-center lg:text-left">
            <span className="inline-block bg-green-600 text-white font-bold py-1 px-4 rounded-full text-xs uppercase tracking-widest mb-5">
              {t.badge}
            </span>
            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight mb-1">
              {t.h1a}
            </h1>
            <p className="text-3xl md:text-4xl font-black text-green-400 leading-tight tracking-tight mb-7">
              {t.h1b}
            </p>
            <ul className="space-y-3 mb-5 inline-block text-left">
              {(t.bullets as readonly string[]).map((b) => (
                <li key={b} className="flex items-center gap-3 text-base font-semibold text-white">
                  <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shrink-0 text-white text-[11px] font-black">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <p className="text-blue-300/80 text-xs font-medium tracking-wide">{t.callLine}</p>
          </div>

          {/* ── RIGHT: form card ── */}
          <div className="bg-white rounded-2xl shadow-2xl p-5 md:p-6">
            {submitted ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">✅</span>
                </div>
                <h3 className="text-xl font-black text-blue-900 mb-1">{t.successTitle}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{t.successMsg}</p>
                {photoNames.length > 0 && (
                  <a href="sms:+15075805815" className="inline-flex items-center gap-2 mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl transition text-sm">
                    📷 Text Photos Now
                  </a>
                )}
              </div>
            ) : (
              <>
                <h2 className="text-lg font-black text-blue-900 mb-0.5">{t.formTitle}</h2>
                <p className="text-slate-500 text-xs mb-3 leading-relaxed">{t.formSub}</p>
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <input required type="text" placeholder={t.namePlaceholder} value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                    <input required type="tel" placeholder={t.phonePlaceholder} value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
                  </div>
                  <input required type="email" placeholder={t.emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                  <input required type="text" placeholder={t.areaPlaceholder} value={area} onChange={(e) => setArea(e.target.value)} className={inputClass} />
                  <textarea required rows={2} placeholder={t.descPlaceholder} value={desc} onChange={(e) => setDesc(e.target.value)} className={`${inputClass} resize-none`} />
                  <label className="flex items-center gap-2 border border-dashed border-slate-300 hover:border-blue-400 rounded-xl px-3 py-2 cursor-pointer transition w-full">
                    <span className="text-sm shrink-0">📷</span>
                    <span className={`text-sm ${photoNames.length > 0 ? "text-blue-900 font-medium" : "text-slate-400"}`}>
                      {photoNames.length > 0 ? `${photoNames.length} ${t.photoSelected}` : t.photoLabel}
                    </span>
                    <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => setPhotoNames(Array.from(e.target.files ?? []).map((f) => f.name))} />
                  </label>
                  {error && (
                    <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-3 py-2">{t.errorMsg}</p>
                  )}
                  <button type="submit" disabled={submitting || !name.trim() || !phone.trim() || !email.trim() || !area.trim() || !desc.trim()} className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl text-sm transition shadow-lg">
                    {submitting ? t.sending : t.formBtn}
                  </button>
                  <p className="text-center text-slate-400 text-xs">{t.requiredNote}</p>
                </form>
              </>
            )}
          </div>

        </div>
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
            <a href="sms:+15075805815" className="text-green-700 font-bold underline underline-offset-2">507-580-5815</a>.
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
          <h2 className="text-3xl font-black text-blue-900 mt-2">
            {t.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="text-orange-500">{t.title.split(' ').slice(-1)[0]}</span>
          </h2>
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
          <a href="tel:5075805815" className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow">
            {t.callBtn}
          </a>
          <a href="sms:+15075805815?body=Hi%20Tony!%20I%20have%20a%20small%20repair%20I%20need%20help%20with." className="bg-blue-900 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm">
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
          <a href="sms:+15075805815?body=Hi%20Tony!%20I%20have%20a%20Honey-Do%20list%20I%20need%20help%20with." className="shrink-0 bg-green-500 hover:bg-green-400 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition flex items-center justify-center gap-2">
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
            <a href="tel:5075805815" className="bg-green-600 hover:bg-green-700 text-white font-bold px-7 py-3 rounded-2xl transition flex items-center justify-center gap-2 text-sm shadow">
              {t.callBtn}
            </a>
            <a href="sms:+15075805815?body=Hi%20Tony!%20I%20have%20a%20repair%20question." className="bg-blue-900 hover:bg-blue-800 text-white font-bold px-7 py-3 rounded-2xl transition flex items-center justify-center gap-2 text-sm">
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
  const [area, setArea] = useState("");
  const [email, setEmail] = useState("");
  const [contactPref, setContactPref] = useState("");
  const [bestTime, setBestTime] = useState("");
  const [photoNames, setPhotoNames] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    const noteParts: string[] = [];
    if (area.trim()) noteParts.push(`Area: ${area.trim()}`);
    if (bestTime.trim()) noteParts.push(`Best time: ${bestTime.trim()}`);
    if (photoNames.length > 0) noteParts.push(`Photos pending: ${photoNames.join(", ")}`);
    try {
      await submitLead({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        service: desc.trim(),
        notes: noteParts.join(" | ") || undefined,
        preferredContact: contactPref || undefined,
        source: "Form",
      });
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = "w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white";
  const hasPhotos = photoNames.length > 0;

  if (submitted) {
    return (
      <section id="request" className="py-12 px-4 bg-white">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <span className="text-3xl">✅</span>
          </div>
          <h2 className="text-2xl font-black text-blue-900 mb-2">{t.successTitle}</h2>
          <p className="text-slate-700 leading-relaxed mb-1">{t.successMsg}</p>
          <p className="text-slate-400 text-sm">{t.successSub}</p>
          {hasPhotos && (
            <a
              href="sms:+15075805815"
              className="inline-flex items-center gap-2 mt-6 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl transition text-sm"
            >
              📷 {t.textPhotoBtn}
            </a>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id="request" className="py-10 px-4 bg-white border-b border-slate-100">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-6">
          <span className="text-green-600 font-bold text-xs uppercase tracking-widest">{t.badge}</span>
          <h2 className="text-2xl font-black text-blue-900 mt-2">{t.title}</h2>
          <p className="text-slate-500 text-sm mt-1.5 max-w-sm mx-auto leading-relaxed">{t.sub}</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          {/* What do you need help with */}
          <textarea
            rows={5}
            required
            placeholder={t.placeholder}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className={`${inputClass} resize-none`}
          />

          {/* Name + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              required
              type="text"
              placeholder={t.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
            <input
              required
              type="tel"
              placeholder={t.phonePlaceholder}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Area / neighborhood */}
          <input
            type="text"
            placeholder={t.areaPlaceholder}
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className={inputClass}
          />

          {/* Email */}
          <input
            type="email"
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />

          {/* Preferred contact + best time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={contactPref}
              onChange={(e) => setContactPref(e.target.value)}
              className={`${inputClass} ${contactPref ? "text-slate-800" : "text-slate-400"}`}
            >
              <option value="">{t.contactLabel}</option>
              {t.contactOptions.map((o) => (
                <option key={o} value={o} className="text-slate-800">{o}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder={t.timePlaceholder}
              value={bestTime}
              onChange={(e) => setBestTime(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Photo attachment */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 cursor-pointer">
              <div className="flex items-center gap-2.5 border border-dashed border-slate-300 hover:border-blue-400 rounded-xl px-4 py-3 text-sm transition w-full">
                <span className="text-lg shrink-0">📷</span>
                <span className={hasPhotos ? "text-blue-900 font-medium" : "text-slate-400"}>
                  {hasPhotos ? `${photoNames.length} ${t.photoSelected}` : t.photoLabel}
                </span>
              </div>
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => setPhotoNames(Array.from(e.target.files ?? []).map((f) => f.name))}
              />
            </label>
            <p className="text-slate-400 text-xs leading-relaxed px-1">{t.photoNote}</p>
          </div>

          {/* Error state */}
          {error && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              {t.errorMsg}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting || !desc.trim() || !name.trim() || !phone.trim()}
            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl text-sm transition"
          >
            {submitting ? t.sending : t.btn}
          </button>

          <p className="text-center text-slate-400 text-xs">{t.requiredNote}</p>
        </form>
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
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">
            {t.title.split('FIX N GO')[0]}
            <span className="text-orange-400">FIX N GO</span>
          </h2>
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
          <h2 className="text-3xl md:text-4xl font-black text-blue-900 mt-2">
            <span className="text-orange-500">{t.title.split(' ')[0]}</span>{' '}
            {t.title.split(' ').slice(1).join(' ')}
          </h2>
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
            <a href="sms:+15075805815?body=Hi%20Tony!%20I%20have%20a%20project%20I%27d%20like%20your%20help%20with." className="bg-green-500 hover:bg-green-600 text-white font-bold px-7 py-3.5 rounded-xl transition flex items-center justify-center gap-2">
              {t.ctaTextBtn}
            </a>
            <a href="tel:5075805815" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-7 py-3.5 rounded-xl transition flex items-center justify-center gap-2">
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
          <a href="tel:5075805815" className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2 text-base">
            📞 507-580-5815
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



export default function App() {
  const [siteLang, setSiteLang] = useState<SiteLang>("en");
  return (
    <SiteLangCtx.Provider value={{ lang: siteLang, setLang: setSiteLang }}>
      <div className="min-h-screen">
        <TopBar />
        <Navbar />
        <Hero />
        <HowItWorks />
        <SmallJobsWelcome />
        <Services />
        <WhyChoose />
        <RecentProjects />
        <ServiceArea />
        <Footer />
      </div>
    </SiteLangCtx.Provider>
  );
}

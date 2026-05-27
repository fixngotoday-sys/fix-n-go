import { useState, useRef, useEffect } from "react";

const SERVICES = [
  {
    id: "ceiling_fan",
    icon: "🔄",
    name: "Ceiling Fan Installation",
    desc: "Install or replace ceiling fans in any room.",
    starting: 120,
  },
  {
    id: "light_fixture",
    icon: "💡",
    name: "Light Fixtures",
    desc: "Swap out old fixtures for new ones — safely done right.",
    starting: 120,
  },
  {
    id: "faucet",
    icon: "🚰",
    name: "Faucet Replacement",
    desc: "Kitchen or bathroom faucet swaps and minor plumbing fixes.",
    starting: 120,
  },
  {
    id: "tv_mounting",
    icon: "📺",
    name: "TV Mounting",
    desc: "Wall-mount your TV securely, any size, any wall type.",
    starting: 120,
  },
  {
    id: "drywall",
    icon: "🖼️",
    name: "Drywall Patches",
    desc: "Holes, cracks, and small drywall repairs done cleanly.",
    starting: 120,
  },
  {
    id: "flooring",
    icon: "🪵",
    name: "Flooring Repairs",
    desc: "Loose planks, squeaky floors, small tile or vinyl fixes.",
    starting: 120,
  },
  {
    id: "door_hardware",
    icon: "🔑",
    name: "Door Hardware",
    desc: "Lock sets, handles, hinges, and door adjustments.",
    starting: 120,
  },
  {
    id: "furniture",
    icon: "🪑",
    name: "Furniture Assembly",
    desc: "IKEA or flat-pack furniture assembled quickly and correctly.",
    starting: 120,
  },
  {
    id: "misc",
    icon: "🔧",
    name: "Small Home Repairs",
    desc: "Odd jobs and miscellaneous fixes around the house.",
    starting: 120,
  },
];

const WHY_POINTS = [
  { icon: "⚡", title: "Fast Response", desc: "Same-day or next-day availability most days." },
  { icon: "✅", title: "Clean Work", desc: "Tony leaves every job tidy and done right the first time." },
  { icon: "🤝", title: "Honest Communication", desc: "No surprises. Tony explains everything upfront." },
  { icon: "🏠", title: "Small Jobs Welcome", desc: "No job too minor. All repairs are taken seriously." },
  { icon: "📍", title: "Local Rochester Service", desc: "Rochester based and community trusted since day one." },
  { icon: "📱", title: "Modern Scheduling", desc: "Text, call, or email — respond on your own terms." },
];

function requestSMS(service: string) {
  const text = encodeURIComponent(
    `Hi Tony! I'd like to schedule a service visit for: ${service}. What's your availability?`
  );
  window.location.href = `sms:+19567713338?body=${text}`;
}

function TopBar() {
  return (
    <div className="bg-blue-950 text-white py-2 px-4 text-xs md:text-sm">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-3 flex-wrap">
          <span>📍 Rochester, MN</span>
          <span className="hidden sm:inline text-blue-500">|</span>
          <span className="hidden sm:inline text-blue-200">🛡️ Trusted · Professional · Local</span>
        </div>
        <span className="text-green-400 font-semibold">👍 Satisfaction Guaranteed</span>
      </div>
    </div>
  );
}

function Navbar() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <span className="text-3xl font-black text-blue-900 tracking-tighter">
          FIX<span className="bg-green-500 text-white px-2 py-0.5 rounded mx-1 text-2xl font-bold">N</span>GO
        </span>
        <div className="flex items-center gap-3">
          <a
            href="tel:9567713338"
            className="text-blue-900 font-bold hidden md:flex items-center gap-1.5 hover:text-blue-700 transition text-sm"
          >
            📞 956-771-3338
          </a>
          <a
            href="#services"
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition shadow-sm"
          >
            Request Service
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-900 to-blue-950 text-white py-20 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <span className="inline-block bg-green-600 text-white font-bold py-1.5 px-5 rounded-full text-xs uppercase tracking-widest mb-6">
          Small Home Repairs — Done Right
        </span>
        <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4 tracking-tight">
          Your Reliable<br />
          <span className="text-green-400">Rochester Handyman</span>
        </h1>
        <p className="text-blue-200 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          Tony handles the small repairs that matter — quickly, cleanly, and with clear communication every step of the way.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-4 max-w-sm sm:max-w-none mx-auto">
          <a
            href="tel:9567713338"
            className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-2xl transition shadow-lg flex items-center justify-center gap-3"
          >
            📞 Call Tony Now
          </a>
          <a
            href="sms:+19567713338"
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-lg px-8 py-4 rounded-2xl transition flex items-center justify-center gap-3"
          >
            💬 Send a Text
          </a>
        </div>

        <p className="text-green-400 font-semibold text-sm mt-6">
          📅 Same-day or next-day available — call or text to check
        </p>
      </div>
    </section>
  );
}

function ServiceVisitBanner() {
  return (
    <section className="bg-blue-50 border-y border-blue-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl border-2 border-blue-900 p-6 md:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="shrink-0 text-center">
              <div className="text-5xl font-black text-blue-900">$120</div>
              <div className="text-xs font-bold text-blue-700 uppercase tracking-wide mt-1">Service Visit</div>
            </div>
            <div className="border-t md:border-t-0 md:border-l border-blue-100 pt-4 md:pt-0 md:pl-6">
              <h3 className="text-lg font-black text-blue-900 mb-3">How the service visit works</h3>
              <ul className="space-y-2 text-slate-700 text-sm font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="text-green-600 mt-0.5 shrink-0">✅</span>
                  <span>Tony comes to your home, evaluates the job, and discusses options with you</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-green-600 mt-0.5 shrink-0">✅</span>
                  <span>Covers travel, troubleshooting, and minor repair work during the visit</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-green-600 mt-0.5 shrink-0">✅</span>
                  <span>If you approve the repair, this fee may be applied toward your total</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-600 mt-0.5 shrink-0">ℹ️</span>
                  <span>Materials are not included — Tony can pick them up for you or you can provide them</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-600 font-bold text-xs uppercase tracking-widest">What Tony Does</span>
          <h2 className="text-3xl md:text-4xl font-black text-blue-900 mt-2">Services</h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            All services start with a <strong className="text-blue-900">$120 on-site visit</strong>. Tony will evaluate the job, give you an honest assessment, and get to work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((svc) => (
            <div
              key={svc.id}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col gap-4 hover:border-blue-200 hover:shadow-sm transition group"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center text-2xl shrink-0">
                  {svc.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 leading-tight">{svc.name}</h3>
                  <span className="text-xs text-green-700 font-semibold">Starting at ${svc.starting}</span>
                </div>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed flex-1">{svc.desc}</p>
              <button
                onClick={() => requestSMS(svc.name)}
                className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-xl text-sm transition flex items-center justify-center gap-2 group-hover:bg-green-600"
              >
                💬 Request This Service
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-slate-500 text-sm mb-4">Don't see your repair listed? Tony handles most small home jobs.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:9567713338"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2 text-base shadow"
            >
              📞 Call Tony — 956-771-3338
            </a>
            <a
              href="sms:+19567713338?body=Hi%20Tony!%20I%20have%20a%20repair%20question."
              className="bg-blue-900 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2 text-base"
            >
              💬 Send a Text
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="bg-blue-900 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-400 font-bold text-xs uppercase tracking-widest">Trusted by Rochester Homeowners</span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">Why Customers Choose FIX N GO</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_POINTS.map((p) => (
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
    before: { bg: "from-amber-100 to-orange-100", icon: "💡", label: "Old fixture" },
    after: { bg: "from-blue-50 to-cyan-100", icon: "🔄", label: "New fan" },
    accent: "border-amber-200",
  },
  {
    id: "light_fixture",
    title: "Light Fixture Install",
    desc: "Builder-grade fixture replaced with a brushed nickel pendant light in the dining area.",
    tag: "Electrical",
    before: { bg: "from-yellow-50 to-yellow-100", icon: "🔦", label: "Builder-grade" },
    after: { bg: "from-blue-50 to-indigo-100", icon: "💡", label: "New pendant" },
    accent: "border-yellow-200",
  },
  {
    id: "flooring",
    title: "Flooring Repair",
    desc: "Squeaky, lifting laminate planks re-secured and a cracked tile replaced in the entryway.",
    tag: "Flooring",
    before: { bg: "from-orange-50 to-red-100", icon: "⚠️", label: "Loose planks" },
    after: { bg: "from-green-50 to-emerald-100", icon: "🪵", label: "Solid & level" },
    accent: "border-orange-200",
  },
  {
    id: "tv_mount",
    title: "TV Mounting",
    desc: "65\" TV wall-mounted on drywall with studs located, cables managed behind the wall.",
    tag: "Installation",
    before: { bg: "from-slate-100 to-slate-200", icon: "📦", label: "On the stand" },
    after: { bg: "from-blue-50 to-blue-100", icon: "📺", label: "Clean wall mount" },
    accent: "border-slate-200",
  },
  {
    id: "faucet",
    title: "Faucet Replacement",
    desc: "Leaking kitchen faucet removed and new pull-down sprayer installed. No mess, no drips.",
    tag: "Plumbing",
    before: { bg: "from-red-50 to-rose-100", icon: "💧", label: "Dripping faucet" },
    after: { bg: "from-teal-50 to-cyan-100", icon: "🚰", label: "New fixture" },
    accent: "border-red-200",
  },
  {
    id: "drywall",
    title: "Drywall Patch",
    desc: "Door handle hole patched, textured, and primed to match the existing wall surface.",
    tag: "Drywall",
    before: { bg: "from-stone-100 to-stone-200", icon: "🕳️", label: "Hole in wall" },
    after: { bg: "from-slate-50 to-blue-50", icon: "🖼️", label: "Smooth finish" },
    accent: "border-stone-200",
  },
];

function RecentProjects() {
  return (
    <section className="py-16 px-4 bg-slate-50 border-t border-slate-200" id="projects">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-600 font-bold text-xs uppercase tracking-widest">Real Work, Real Results</span>
          <h2 className="text-3xl md:text-4xl font-black text-blue-900 mt-2">Recent Projects</h2>
          <p className="text-slate-500 mt-3 max-w-md mx-auto text-sm leading-relaxed">
            Every job — big or small — gets Tony's full attention. Here's a look at recent work around Rochester.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className={`bg-white rounded-2xl border ${p.accent} shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col`}
            >
              <div className="flex h-32 md:h-40 shrink-0">
                <div className={`flex-1 bg-gradient-to-br ${p.before.bg} flex flex-col items-center justify-center gap-1 relative`}>
                  <span className="text-3xl md:text-4xl">{p.before.icon}</span>
                  <span className="text-[10px] md:text-xs font-semibold text-slate-500 px-1 text-center leading-tight">
                    {p.before.label}
                  </span>
                  <span className="absolute top-2 left-2 bg-slate-700/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">
                    Before
                  </span>
                </div>
                <div className="w-px bg-slate-200 shrink-0" />
                <div className={`flex-1 bg-gradient-to-br ${p.after.bg} flex flex-col items-center justify-center gap-1 relative`}>
                  <span className="text-3xl md:text-4xl">{p.after.icon}</span>
                  <span className="text-[10px] md:text-xs font-semibold text-slate-500 px-1 text-center leading-tight">
                    {p.after.label}
                  </span>
                  <span className="absolute top-2 right-2 bg-green-600/85 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">
                    After
                  </span>
                </div>
              </div>

              <div className="p-3 md:p-4 flex flex-col gap-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-black text-blue-900 text-sm md:text-base leading-tight">{p.title}</h3>
                  <span className="shrink-0 bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100">
                    {p.tag}
                  </span>
                </div>
                <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-blue-900 rounded-2xl p-6 md:p-8 text-center text-white">
          <p className="font-bold text-base md:text-lg mb-1">Have a similar project?</p>
          <p className="text-blue-200 text-sm mb-5">
            Text Tony a photo of what you need fixed — he'll respond personally and let you know what's involved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="sms:+19567713338?body=Hi%20Tony!%20I%20have%20a%20project%20I%27d%20like%20your%20help%20with."
              className="bg-green-500 hover:bg-green-600 text-white font-bold px-7 py-3.5 rounded-xl transition flex items-center justify-center gap-2"
            >
              💬 Text Tony a Photo
            </a>
            <a
              href="tel:9567713338"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-7 py-3.5 rounded-xl transition flex items-center justify-center gap-2"
            >
              📞 Call 956-771-3338
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceArea() {
  const areas = ["Rochester", "Byron", "Stewartville", "Kasson", "Mantorville", "Eyota", "Olmsted County"];
  return (
    <section className="py-12 px-4 bg-white border-t border-slate-100">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-green-600 font-bold text-xs uppercase tracking-widest">Coverage</span>
        <h2 className="text-2xl font-black text-blue-900 mt-2 mb-6">Service Areas</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {areas.map((a) => (
            <span
              key={a}
              className="bg-blue-50 border border-blue-100 text-blue-900 font-semibold text-sm px-4 py-2 rounded-full"
            >
              📍 {a}
            </span>
          ))}
        </div>
        <p className="text-slate-400 text-xs mt-5">Not sure if Tony covers your area? Just send a text — he'll let you know.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-blue-950 text-slate-400 py-14 px-4 border-t border-blue-900">
      <div className="max-w-4xl mx-auto text-center space-y-5">
        <span className="text-3xl font-black text-white tracking-tighter">
          FIX<span className="bg-green-500 text-white px-2 py-0.5 rounded mx-1 text-2xl font-bold">N</span>GO
        </span>
        <p className="text-white text-lg font-semibold">
          "I take care of the small things — so you don't have to."
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
          <a
            href="tel:9567713338"
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2 text-base"
          >
            📞 956-771-3338
          </a>
          <a
            href="mailto:allmedia2@gmail.com"
            className="bg-white/10 hover:bg-white/15 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center justify-center gap-2 text-base border border-white/10"
          >
            ✉️ allmedia2@gmail.com
          </a>
        </div>
        <p className="text-xs text-slate-500 pt-4">
          &copy; 2026 FIX N GO Handyman Services · Rochester, MN
        </p>
      </div>
    </footer>
  );
}

type ChatMsg = { sender: "bot" | "user"; text: string };
type ActionMsg = { type: "action"; smsHref: string; emailHref: string };
type MsgItem = ChatMsg | ActionMsg;

const CHAT_STEPS = [
  // 0 → waiting for service description
  (input: string) => ({
    next: 1,
    reply: `Got it — "${input}" is something Tony can help with. If you have a photo or short video of the issue, you can text it directly to Tony after we send your request. That really helps him come prepared.\n\nWhat's your name and the best neighborhood or zip code in Rochester?`,
  }),
  // 1 → waiting for name + location
  (input: string) => ({
    next: 2,
    reply: `Thanks, ${input.split(" ")[0] || "there"}! What day or time window works best for a callback from Tony?`,
  }),
  // 2 → waiting for preferred time
  (input: string) => ({
    next: 3,
    reply: `Perfect. One thing to know: Tony personally reviews every request. On-site service visits start at $120 — that covers the trip, evaluation, and any minor work he can handle right then.\n\nIf a bigger job is needed, he'll walk you through options before anything is started. Ready to send your request?`,
    data: { time: input },
  }),
];

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<MsgItem[]>([
    {
      sender: "bot",
      text: "Hi! I'm Tony's assistant for FIX N GO. What repair or home project can I help you with today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [lead, setLead] = useState({ service: "", nameLocation: "", callbackTime: "" });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  function addMsg(msg: MsgItem) {
    setMessages((prev) => [...prev, msg]);
  }

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    addMsg({ sender: "user", text });
    setInput("");

    setTimeout(() => {
      if (step === 0) {
        setLead((l) => ({ ...l, service: text }));
        addMsg({ sender: "bot", text: CHAT_STEPS[0](text).reply });
        setStep(1);
      } else if (step === 1) {
        setLead((l) => ({ ...l, nameLocation: text }));
        addMsg({ sender: "bot", text: CHAT_STEPS[1](text).reply });
        setStep(2);
      } else if (step === 2) {
        const updatedLead = { ...lead, callbackTime: text };
        setLead(updatedLead);
        addMsg({ sender: "bot", text: CHAT_STEPS[2](text).reply });
        setStep(3);
      } else if (step === 3) {
        const smsBody = encodeURIComponent(
          `FIX N GO Lead:\nService: ${lead.service}\nContact/Location: ${lead.nameLocation}\nBest time: ${lead.callbackTime}\n\nSent via website assistant.`
        );
        const emailBody = encodeURIComponent(
          `Hi Tony,\n\nNew request from the website assistant:\n\nService: ${lead.service}\nContact/Location: ${lead.nameLocation}\nBest callback time: ${lead.callbackTime}\n\nPlease follow up!`
        );
        addMsg({
          sender: "bot",
          text: "Your request is ready to send. Choose how you'd like to reach Tony:",
        });
        setTimeout(
          () =>
            addMsg({
              type: "action",
              smsHref: `sms:+19567713338?body=${smsBody}`,
              emailHref: `mailto:allmedia2@gmail.com?subject=New%20Service%20Request%20-%20FIX%20N%20GO&body=${emailBody}`,
            }),
          200
        );
        setStep(4);
      } else {
        addMsg({
          sender: "bot",
          text: "Tony will be in touch soon. You can always call or text directly at 956-771-3338.",
        });
      }
    }, 600);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {!open && (
        <div className="bg-blue-900 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow animate-bounce">
          Questions? Ask Tony's assistant →
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="bg-green-600 hover:bg-green-700 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105 text-2xl"
        title="Chat with Tony's assistant"
      >
        {open ? "✕" : "💬"}
      </button>

      {open && (
        <div className="bg-white w-[320px] md:w-[380px] h-[480px] rounded-2xl shadow-2xl flex flex-col border border-slate-200 absolute bottom-16 right-0 overflow-hidden">
          <div className="bg-blue-900 text-white px-4 py-3.5 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
              <div>
                <div className="font-bold text-sm leading-none">Tony's Assistant</div>
                <div className="text-blue-200 text-xs mt-0.5">FIX N GO · Rochester, MN</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-blue-200 hover:text-white text-lg transition leading-none">
              ✕
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
            {messages.map((msg, i) => {
              if ("type" in msg && msg.type === "action") {
                return (
                  <div key={i} className="flex flex-col gap-2 pt-1">
                    <a
                      href={msg.smsHref}
                      className="bg-green-600 hover:bg-green-700 text-white text-center py-3 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2"
                    >
                      💬 Send as Text to Tony
                    </a>
                    <a
                      href={msg.emailHref}
                      className="bg-blue-900 hover:bg-blue-800 text-white text-center py-3 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2"
                    >
                      ✉️ Send as Email
                    </a>
                  </div>
                );
              }
              const m = msg as ChatMsg;
              return (
                <div key={i} className={`flex ${m.sender === "user" ? "justify-end" : "items-start"}`}>
                  <div
                    className={`px-4 py-3 rounded-2xl max-w-[85%] leading-relaxed whitespace-pre-line ${
                      m.sender === "user"
                        ? "bg-blue-900 text-white rounded-br-sm"
                        : "bg-slate-100 text-slate-800 rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 border-t border-slate-100 flex gap-2 bg-slate-50 shrink-0">
            <input
              type="text"
              placeholder={step === 0 ? "E.g.: Ceiling fan installation..." : "Your answer..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 text-sm bg-white"
            />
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
  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />
      <Hero />
      <ServiceVisitBanner />
      <Services />
      <WhyChoose />
      <RecentProjects />
      <ServiceArea />
      <Footer />
      <Chatbot />
    </div>
  );
}

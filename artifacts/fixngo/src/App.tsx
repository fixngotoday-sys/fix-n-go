import { useState, useRef, useEffect } from "react";

const SERVICES = [
  { id: "ceiling_fan", icon: "💨", name: "Ceiling Fan Install", sub: "Install & Replace", min: 220, max: 275 },
  { id: "tv_mounting", icon: "📺", name: "TV Mounting", sub: "Any size", min: 120, max: 180 },
  { id: "faucet_replace", icon: "🚰", name: "Faucet Replace", sub: "Install & Replace", min: 150, max: 220 },
  { id: "toilet_replace", icon: "🚽", name: "Toilet Replace", sub: "Install & Replace", min: 180, max: 250 },
  { id: "drywall_patch", icon: "🖌️", name: "Drywall Patch (Small)", sub: "Patches & Hole Repair", min: 250, max: 350 },
  { id: "door_locks", icon: "🔑", name: "Door Lock Install", sub: "Locks & Small Repairs", min: 100, max: 150 },
  { id: "light_fixture", icon: "💡", name: "Light Fixture Install", sub: "Install & Replace", min: 120, max: 180 },
  { id: "misc_repairs", icon: "🔧", name: "Misc. Small Repairs", sub: "Other small tasks", min: 120, max: null },
];

type SelectedService = { name: string; min: number; max: number | null };

function TopBar() {
  return (
    <div className="bg-blue-950 text-white py-2 px-4 text-xs md:text-sm">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-3">
          <span>📍 Rochester, MN</span>
          <span className="hidden sm:inline text-blue-400">|</span>
          <span className="hidden sm:inline text-blue-200">🛡️ Trusted • Professional • Local</span>
        </div>
        <div className="flex items-center gap-2">
          <span>👍 Satisfaction Guaranteed</span>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-1">
          <span className="text-3xl font-black text-blue-900 tracking-tighter">
            FIX<span className="bg-green-500 text-white px-2 py-0.5 rounded mx-1 text-2xl font-bold">N</span>GO
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="tel:9567713338"
            className="text-blue-900 font-bold hidden md:flex items-center gap-1 hover:text-blue-700 transition"
          >
            📞 956-771-3338
          </a>
          <a
            href="#estimator"
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded-lg text-sm transition shadow"
          >
            Get Estimate
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-900 to-blue-950 text-white py-20 px-4 text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <span className="bg-green-600 text-white font-bold py-1 px-4 rounded-full text-xs uppercase tracking-widest">
          Small Home Repairs — Done Right
        </span>
        <h1 className="text-4xl md:text-6xl font-black mt-5 mb-4 tracking-tight leading-tight">
          Fast, Clean &amp; Reliable<br />
          <span className="text-green-400">Home Repairs</span>
        </h1>
        <p className="text-lg md:text-xl text-blue-200 max-w-2xl mx-auto mb-8 font-medium">
          "No big projects. Just <span className="text-green-400 font-bold">simple jobs</span> done properly."
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="tel:9567713338"
            className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-xl transition flex items-center justify-center gap-3 shadow-lg"
          >
            📞 Call Tony
          </a>
          <a
            href="sms:+19567713338"
            className="w-full sm:w-auto bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white font-bold text-lg px-8 py-4 rounded-xl transition flex items-center justify-center gap-3"
          >
            💬 Send a Text
          </a>
        </div>
        <p className="text-sm text-green-400 font-bold mt-5">
          📅 SAME DAY OR NEXT DAY AVAILABLE!
        </p>
      </div>
    </section>
  );
}

function InfoCards() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-blue-50 border-2 border-blue-900 rounded-2xl p-7 shadow-sm flex flex-col justify-between">
          <div>
            <span className="bg-blue-900 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              Important
            </span>
            <h3 className="text-2xl font-black text-blue-900 mt-3 mb-1">SERVICE CALL (MINIMUM)</h3>
            <div className="text-5xl font-black text-blue-900 my-4">$120</div>
            <ul className="space-y-2 text-slate-700 text-sm font-medium">
              <li>✅ Includes trip &amp; diagnosis</li>
              <li>✅ Up to 30–45 mins of small repair work</li>
              <li>✅ Applied toward the job if approved</li>
            </ul>
          </div>
        </div>
        <div className="bg-white border-2 border-green-500 rounded-2xl p-7 shadow-sm flex flex-col justify-between">
          <div>
            <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              Materials
            </span>
            <h3 className="text-2xl font-black text-green-700 mt-3 mb-3">How do we handle materials?</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed">
              Materials for repairs are not included in the service price. You have two options:
            </p>
            <ul className="space-y-3 text-slate-700 text-sm font-medium">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">🛒</span>
                <span>You can provide the materials yourself.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">🚛</span>
                <span>Tony can pick them up at Home Depot for you (cost + 10–20% pickup fee).</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Estimator() {
  const [selected, setSelected] = useState<Record<string, SelectedService>>({});
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function toggleService(svc: (typeof SERVICES)[0]) {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[svc.id]) {
        delete next[svc.id];
      } else {
        next[svc.id] = { name: svc.name, min: svc.min, max: svc.max };
      }
      return next;
    });
  }

  const keys = Object.keys(selected);
  const totalMin = keys.reduce((acc, k) => acc + selected[k].min, 0);
  const totalMax = keys.reduce((acc, k) => acc + (selected[k].max ?? selected[k].min), 0);

  let estimateText = "$0";
  let estimateNote = "No services selected";
  if (keys.length > 0) {
    if (totalMin < 120) {
      estimateText = "$120 (Minimum)";
      estimateNote = `${keys.length} task(s) selected. Minimum service call applies.`;
    } else {
      const hasOpenEnded = keys.some((k) => selected[k].max === null);
      estimateText = hasOpenEnded
        ? `From $${totalMin}`
        : `$${totalMin} – $${totalMax}`;
      estimateNote = `${keys.length} task(s) selected (Base estimate)`;
    }
  }

  function getSummary() {
    if (keys.length === 0) return "No specific service selected.";
    return (
      "Services selected:\n" +
      keys
        .map((k) => {
          const s = selected[k];
          return `- ${s.name} ($${s.min}${s.max ? ` - $${s.max}` : "+"})`;
        })
        .join("\n")
    );
  }

  function sendEmail() {
    const n = name || "Interested Customer";
    const p = phone || "Not provided";
    const subject = encodeURIComponent(`Job Request - FIX N GO (From: ${n})`);
    const body = encodeURIComponent(
      `Hi Tony,\n\nI used the FIX N GO estimator and would like a quote.\n\nContact:\n- Name: ${n}\n- Phone: ${p}\n\n${getSummary()}\n\nEstimated range: ${estimateText}\n\nPlease contact me to schedule. Thank you!`
    );
    window.location.href = `mailto:allmedia2@gmail.com?subject=${subject}&body=${body}`;
  }

  function sendSMS() {
    const n = name || "Interested Customer";
    const p = phone || "Not provided";
    const brief = keys.map((k) => selected[k].name).join(", ") || "Miscellaneous";
    const text = encodeURIComponent(
      `FIX N GO: Hi Tony, I'm ${n} (Phone: ${p}). I need: ${brief}. Estimate: ${estimateText}. When are you available?`
    );
    window.location.href = `sms:+19567713338?body=${text}`;
  }

  return (
    <section id="estimator" className="bg-white border-y border-slate-200 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-blue-900">Estimate Calculator</h2>
          <p className="text-slate-500 mt-2 text-sm">
            Click the services you need to get an instant estimate.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {SERVICES.map((svc) => {
            const isSelected = !!selected[svc.id];
            return (
              <button
                key={svc.id}
                onClick={() => toggleService(svc)}
                className={`w-full border-2 rounded-xl p-4 cursor-pointer transition text-left flex justify-between items-center ${
                  isSelected
                    ? "border-blue-900 bg-blue-50 shadow-sm"
                    : "border-slate-200 bg-slate-50 hover:border-blue-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl shrink-0">
                    {svc.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{svc.name}</h4>
                    <p className="text-xs text-slate-500">{svc.sub}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <span className="font-bold text-blue-900 block text-sm">
                    {svc.max ? `$${svc.min} – $${svc.max}` : `From $${svc.min}`}
                  </span>
                  <span
                    className={`text-xs font-bold uppercase ${
                      isSelected ? "text-green-600" : "text-slate-400"
                    }`}
                  >
                    {isSelected ? "✓ Selected" : "Click to add"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-slate-100 rounded-2xl p-6 border border-slate-200">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Selected Services Estimate:</h3>
              <p className="text-xs text-slate-500 mt-1">Subject to verification. Does not include materials.</p>
            </div>
            <div className="text-center sm:text-right">
              <div className="text-3xl md:text-4xl font-black text-blue-900">{estimateText}</div>
              <div
                className={`text-xs font-semibold mt-1 ${
                  keys.length > 0 ? "text-blue-900" : "text-green-600"
                }`}
              >
                {estimateNote}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200">
            <h4 className="font-bold mb-4 text-blue-900">✉️ Send your request to Tony:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
              />
              <input
                type="text"
                placeholder="Your Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={sendEmail}
                className="flex-1 bg-blue-900 hover:bg-blue-950 text-white font-bold py-3 px-6 rounded-xl transition flex items-center justify-center gap-2"
              >
                ✉️ Email to Tony
              </button>
              <button
                onClick={sendSMS}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl transition flex items-center justify-center gap-2"
              >
                💬 Text Tony
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-blue-950 text-slate-400 py-14 px-4 text-center border-t border-blue-900">
      <div className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-white text-xl font-bold">
          "I take care of the small things – so you don't have to."
        </h2>
        <div className="text-sm space-y-1">
          <p>
            Call or Text Tony:{" "}
            <a href="tel:9567713338" className="text-white underline font-bold">
              956-771-3338
            </a>
          </p>
          <p>
            Email:{" "}
            <a href="mailto:allmedia2@gmail.com" className="text-white underline font-bold">
              allmedia2@gmail.com
            </a>
          </p>
        </div>
        <p className="text-xs text-slate-500 pt-4">
          &copy; 2026 FIX N GO Handyman Services. Rochester, MN.
        </p>
      </div>
    </footer>
  );
}

type ChatMsg = { text: string; sender: "bot" | "user" };

type ActionMsg = {
  type: "action";
  smsHref: string;
  emailHref: string;
};

type MsgItem = ChatMsg | ActionMsg;

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<MsgItem[]>([
    { text: "Hi! I'm Tony's virtual assistant for FIX N GO. What small repair do you need at home today?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [chatState, setChatState] = useState(0);
  const [leadData, setLeadData] = useState({ service: "", location: "", contact: "" });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  function addBot(text: string) {
    setMessages((prev) => [...prev, { text, sender: "bot" }]);
  }

  function addUser(text: string) {
    setMessages((prev) => [...prev, { text, sender: "user" }]);
  }

  function addAction(smsHref: string, emailHref: string) {
    setMessages((prev) => [...prev, { type: "action", smsHref, emailHref }]);
  }

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    addUser(text);
    setInput("");

    setTimeout(() => {
      if (chatState === 0) {
        setLeadData((d) => ({ ...d, service: text }));
        addBot("Got it! Tony handles that type of repair in Rochester. Could you share your name and zip code so we can confirm coverage?");
        setChatState(1);
      } else if (chatState === 1) {
        setLeadData((d) => ({ ...d, location: text }));
        addBot("Great — we cover that area! Last step: what's your phone number or email so Tony can reach you with a final estimate?");
        setChatState(2);
      } else if (chatState === 2) {
        const contact = text;
        setLeadData((d) => {
          const updated = { ...d, contact };
          const smsText = encodeURIComponent(
            `FIX N GO Lead: Hi Tony, I need: ${updated.service}. Location/Zip: ${updated.location}. Contact: ${updated.contact}`
          );
          const emailBody = encodeURIComponent(
            `Hi Tony,\n\nNew lead from the chatbot:\n\nService: ${updated.service}\nLocation/Zip: ${updated.location}\nContact: ${updated.contact}\n\nPlease follow up!`
          );
          const smsHref = `sms:+19567713338?body=${smsText}`;
          const emailHref = `mailto:allmedia2@gmail.com?subject=New%20Quote%20Request&body=${emailBody}`;

          addBot("Your info has been saved. Use the buttons below to send it directly to Tony:");
          setTimeout(() => addAction(smsHref, emailHref), 100);
          return updated;
        });
        setChatState(3);
      } else {
        addBot("Thanks for reaching out! Tony will get back to you as soon as possible.");
      }
    }, 700);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setOpen((o) => !o)}
        className="bg-green-600 hover:bg-green-700 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 text-2xl"
        title="Chat with Tony's assistant"
      >
        💬
      </button>

      {open && (
        <div className="bg-white w-80 md:w-96 h-[450px] rounded-2xl shadow-2xl flex flex-col border border-slate-200 absolute bottom-16 right-0 overflow-hidden">
          <div className="bg-blue-900 text-white p-4 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
              <span className="font-bold text-sm">Tony's Assistant (FIX N GO)</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-white hover:text-slate-200 text-lg">
              ✕
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-3 text-xs md:text-sm">
            {messages.map((msg, i) => {
              if ("type" in msg && msg.type === "action") {
                return (
                  <div key={i} className="flex gap-2 pt-1">
                    <a
                      href={msg.smsHref}
                      className="bg-green-600 text-white text-center py-2 px-3 rounded text-xs font-bold flex-1"
                    >
                      💬 Text Tony
                    </a>
                    <a
                      href={msg.emailHref}
                      className="bg-blue-900 text-white text-center py-2 px-3 rounded text-xs font-bold flex-1"
                    >
                      ✉️ Email
                    </a>
                  </div>
                );
              }
              const m = msg as ChatMsg;
              return (
                <div key={i} className={`flex ${m.sender === "user" ? "justify-end" : "items-start"}`}>
                  <div
                    className={`p-3 rounded-lg max-w-[85%] ${
                      m.sender === "user"
                        ? "bg-blue-900 text-white"
                        : "bg-slate-100 text-slate-800"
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
              placeholder="E.g.: Install a ceiling fan..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-900 text-sm bg-white"
            />
            <button
              onClick={handleSend}
              className="bg-blue-900 text-white px-3 py-2 rounded-lg hover:bg-blue-950 transition"
            >
              ➤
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
      <InfoCards />
      <Estimator />
      <Footer />
      <Chatbot />
    </div>
  );
}

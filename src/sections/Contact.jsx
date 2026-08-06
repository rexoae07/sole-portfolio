import { useState } from "react";
import { MessageCircle, Camera, Mail, SquarePlay, ArrowUpRight, Copy, Check } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import Magnetic from "../components/Magnetic.jsx";

// lucide-react doesn't ship brand/logo marks, so each platform uses a
// neutral icon. Discord usernames aren't valid profile URLs, so that card
// copies the handle to the clipboard instead of linking out.
const CONTACTS = [
  { label: "Discord", value: "sole_verse_", type: "copy", icon: MessageCircle },
  { label: "Instagram", value: "@sole_verse_", href: "https://instagram.com/sole_verse_", type: "link", icon: Camera },
  { label: "Email", value: "kaushikprateek185@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=kaushikprateek185%40gmail.com", type: "link", icon: Mail },
  { label: "YouTube", value: "@Sole_Verse", href: "https://www.youtube.com/@Sole_Verse", type: "link", icon: SquarePlay },
];

function ContactCard({ contact }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — fail silently, handle is still visible.
    }
  };

  const shared = "group flex items-center justify-between gap-4 border border-white/10 hover:border-white/25 rounded-2xl px-5 py-4 transition-colors duration-300 w-full";

  const inner = (
    <>
      <span className="flex items-center gap-3.5">
        <span className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center shrink-0">
          <contact.icon size={16} className="text-white" />
        </span>
        <span>
          <span className="block text-sm text-white">{contact.label}</span>
          <span className="block text-xs text-fog-500 mt-0.5">{contact.value}</span>
        </span>
      </span>
      {contact.type === "copy" ? (
        copied ? <Check size={16} className="text-white shrink-0" /> : <Copy size={16} className="text-fog-500 group-hover:text-white transition-colors duration-300 shrink-0" />
      ) : (
        <ArrowUpRight size={16} className="text-fog-500 group-hover:text-white group-hover:rotate-45 transition-all duration-300 shrink-0" />
      )}
    </>
  );

  if (contact.type === "copy") {
    return (
      <Magnetic as="button" onClick={handleCopy} strength={0.2} className={shared}>
        {inner}
      </Magnetic>
    );
  }

  return (
    <Magnetic as="a" href={contact.href} target="_blank" rel="noopener noreferrer" strength={0.2} className={shared}>
      {inner}
    </Magnetic>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative px-5 md:px-8 py-32 md:py-48">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog-500">
            05 / Contact
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-4 font-display font-semibold text-4xl sm:text-5xl md:text-6xl tracking-tightest text-white max-w-2xl">
            Let&apos;s create something amazing.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-md text-fog-500 text-sm md:text-base font-light">
            Have a project in mind? Reach out on whichever platform works best for you.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 gap-4 max-w-2xl">
          {CONTACTS.map((c, i) => (
            <Reveal key={c.label} delay={0.1 + i * 0.06} y={18}>
              <ContactCard contact={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

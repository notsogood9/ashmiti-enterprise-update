"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  HelpCircle,
  LifeBuoy,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { business, whatsappHref } from "@/lib/business";
import { blogPosts } from "@/lib/blog-posts";
import { submitEnquiry } from "@/lib/submit-enquiry";

type BlogSuggestion = {
  id: string;
  title: string;
  category: string;
  readTime: string;
};

type BotMessage = {
  id: string;
  sender: "bot" | "user";
  text: string;
  blogs?: BlogSuggestion[];
  faqs?: typeof FAQ_ITEMS;
  helpLinks?: { label: string; desc: string; href: string }[];
  links?: { label: string; href: string; external?: boolean }[];
  action?: "start-intake";
};

type IntakeStep = "idle" | "need" | "model" | "location" | "contact" | "submitting" | "done";

type IntakeData = {
  need: string;
  model: string;
  location: string;
  contact: string;
};

const FAQ_ITEMS = [
  {
    q: "What information should I send for a cartridge enquiry?",
    a: "Share the full printer model, cartridge code, quantity, and your delivery location. For refilling or exchange, tell us whether you have empty cartridges and describe their condition.",
    blogIds: ["toner-refilling-vadodara"],
  },
  {
    q: "Can I rent a printer for my office?",
    a: "Send your paper size, expected monthly pages, colour requirements, number of users, and intended rental duration. We will discuss suitable options and confirm availability and commercial terms in a quotation.",
    blogIds: ["printer-rental-vs-purchase"],
  },
  {
    q: "What does a printer AMC include?",
    a: "Coverage depends on the written agreement. Confirm labour, parts, consumables, preventive visits, service hours, and onsite coverage before choosing a plan.",
    blogIds: ["printer-amc-checklist"],
  },
  {
    q: "Can you support a location outside Vadodara?",
    a: "Send your city and postcode. We actively serve offices across Vadodara, Gujarat (Ahmedabad, Surat, Rajkot, Mahesana) as well as enterprise clients in Maharashtra, Madhya Pradesh, Rajasthan, Delhi, Haryana, and Punjab.",
    blogIds: ["printer-service-near-me-vadodara"],
  },
  {
    q: "Are refurbished products covered by a warranty?",
    a: "Ask for the warranty applicable to the exact item before buying. Duration, covered components, exclusions, and service arrangements appear clearly in your quotation or invoice.",
    blogIds: [],
  },
  {
    q: "How do I report a printer problem?",
    a: "Send the model, serial number if available, exact error message, and a description of the issue. Keep a sample print or photo where relevant, and tell us your location.",
    blogIds: ["common-printer-problems", "printer-repair-charges-vadodara"],
  },
] as const;

const HELP_CENTER_OPTIONS = [
  {
    label: "Service FAQs",
    desc: "Answers on cartridges, rentals, AMC & repairs",
    href: "/support/faq",
  },
  {
    label: "Warranty Policy",
    desc: "Coverage terms for cartridges & refurbished IT",
    href: "/support/warranty",
  },
  {
    label: "Returns & Replacement",
    desc: "How defects and replacements are handled",
    href: "/support/returns",
  },
  {
    label: "Help Desk & Contact",
    desc: "Send an enquiry, view map & support numbers",
    href: "/contact",
  },
];

const QUICK_TOPICS = [
  { id: "faqs", label: "FAQs" },
  { id: "help", label: "Help Center" },
  { id: "delivery", label: "Delivery & Timings" },
  { id: "toner", label: "Toner & Chip Help" },
  { id: "printer", label: "Printer Issues" },
  { id: "intake", label: "Leave Requirement" },
] as const;

const WELCOME_MESSAGE: BotMessage = {
  id: "welcome",
  sender: "bot",
  text: "Hi! I'm Ash. Ask me about delivery, toner cartridges, printer issues, or tap a topic below. I can also point you to our step-by-step guides or take your details for a callback.",
};

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function pickBlogs(...ids: string[]): BlogSuggestion[] {
  return ids
    .map((id) => blogPosts.find((p) => p.id === id))
    .filter((p): p is (typeof blogPosts)[number] => Boolean(p))
    .map(({ id, title, category, readTime }) => ({ id, title, category, readTime }));
}

function getKnowledgeReply(input: string): Omit<BotMessage, "id" | "sender"> {
  const q = input.toLowerCase();

  // FAQs menu
  if (q === "faqs" || q.includes("faq") || q.includes("frequently asked") || q.includes("common question")) {
    return {
      text: "Here are our most frequently asked questions — tap any question for an instant answer:",
      faqs: FAQ_ITEMS,
      links: [{ label: "Open Full FAQ Page", href: "/support/faq" }],
    };
  }

  // Help Center options
  if (
    q === "help center" ||
    q.includes("help center") ||
    q.includes("help desk") ||
    q === "support" ||
    q === "help"
  ) {
    return {
      text: `Choose a Help Center option below, call Tech Support (${business.techSupportPhone}), or tap "Leave Requirement" for a callback:`,
      helpLinks: HELP_CENTER_OPTIONS,
      action: "start-intake",
    };
  }

  // Outside Vadodara / service coverage FAQ
  if (q.includes("outside vadodara") || q.includes("other city") || q.includes("pan india") || q.includes("states")) {
    return {
      text: FAQ_ITEMS[3].a,
      blogs: pickBlogs(...FAQ_ITEMS[3].blogIds),
      action: "start-intake",
    };
  }

  // Report a printer problem FAQ
  if (q.includes("report") && q.includes("problem")) {
    return {
      text: FAQ_ITEMS[5].a,
      blogs: pickBlogs(...FAQ_ITEMS[5].blogIds),
      action: "start-intake",
    };
  }

  // HP chip / firmware / cartridge protection
  if (
    q.includes("chip") ||
    q.includes("firmware") ||
    q.includes("warning") ||
    q.includes("protection") ||
    q.includes("non-hp") ||
    q.includes("not recognized") ||
    q.includes("unrecognized")
  ) {
    return {
      text: "Compatible or rebuilt cartridges can sometimes show chip or firmware notices on HP printers. Check the exact message, keep copper contacts clean, and review update/Cartridge Protection settings before replacing the cartridge.",
      blogs: pickBlogs("hp-cartridge-chip-warnings", "common-printer-problems"),
      action: "start-intake",
    };
  }

  // Inkjet missing colours
  if (
    q.includes("ink") ||
    q.includes("colour") ||
    q.includes("color") ||
    q.includes("cyan") ||
    q.includes("magenta") ||
    q.includes("yellow") ||
    q.includes("nozzle") ||
    q.includes("pink")
  ) {
    return {
      text: "If an inkjet printer misses a colour even with new cartridges, run a built-in nozzle check first and verify the exact cartridge code before running repeated cleaning cycles.",
      blogs: pickBlogs("ink-cartridges-missing-colours", "common-printer-problems"),
    };
  }

  // Faded prints / streaks / refill quality
  if (
    q.includes("fade") ||
    q.includes("faint") ||
    q.includes("pale") ||
    q.includes("light print") ||
    q.includes("streak") ||
    q.includes("line") ||
    q.includes("smudge") ||
    q.includes("leak") ||
    q.includes("powder")
  ) {
    return {
      text: "Print a built-in printer test page first to isolate the cartridge from software settings. Faded strips or repeating marks usually point to a worn OPC drum or wiper blade rather than low toner alone.",
      blogs: pickBlogs("toner-refilling-vadodara", "common-printer-problems"),
      action: "start-intake",
    };
  }

  // Delivery, timings, local service areas
  if (
    q.includes("deliver") ||
    q.includes("timing") ||
    q.includes("hour") ||
    q.includes("open") ||
    q.includes("sunday") ||
    q.includes("area") ||
    q.includes("gidc") ||
    q.includes("location") ||
    q.includes("address") ||
    q.includes("near me")
  ) {
    return {
      text: `Doorstep cartridge exchange & servicing across Vadodara (${business.vadodaraAreas.slice(0, 5).join(", ")} & GIDC estates), plus Gujarat/pan-India dispatch.\nHours: ${business.hoursNote}`,
      blogs: pickBlogs("printer-service-near-me-vadodara"),
      links: [
        { label: "Contact & Map", href: "/contact" },
      ],
    };
  }

  // Repair charges / maintenance signs
  if (
    q.includes("charge") ||
    q.includes("repair cost") ||
    q.includes("visit fee") ||
    q.includes("repair quote")
  ) {
    return {
      text: `Repair charges depend on model, inspection/visit fee, labour, and replacement parts (like rollers or fuser film). For a quick estimate, call Tech Support at ${business.techSupportPhone}.`,
      blogs: pickBlogs("printer-repair-charges-vadodara", "printer-maintenance-warning-signs"),
      action: "start-intake",
    };
  }

  // Printer jams, offline, slow, error, noise, troubleshooting
  if (
    q.includes("jam") ||
    q.includes("paper") ||
    q.includes("pickup") ||
    q.includes("fuser") ||
    q.includes("roller") ||
    q.includes("offline") ||
    q.includes("slow") ||
    q.includes("noise") ||
    q.includes("error") ||
    q.includes("printer issue") ||
    q.includes("troubleshoot") ||
    q.includes("repair") ||
    q.includes("mainten")
  ) {
    return {
      text: `For jams, offline status, or recurring errors, start with our first-check troubleshooting guide. If the printer grinds or jams repeatedly at the same tray, book an inspection at ${business.techSupportPhone}.`,
      blogs: pickBlogs("common-printer-problems", "printer-maintenance-warning-signs", "printer-repair-charges-vadodara"),
      action: "start-intake",
    };
  }

  // Pricing / cost per page / yield
  if (
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("rate") ||
    q.includes("cheap") ||
    q.includes("yield") ||
    q.includes("quote") ||
    q.includes("bulk")
  ) {
    return {
      text: `Comparing toner prices works best by cost per usable page (including drum life and exchange terms). For model-specific rates, call ${business.ctaPhone} (Bulk: ${business.bulkEnquiryPhone}) or leave your details.`,
      blogs: pickBlogs("toner-prices-cost-per-page", "printer-rental-vs-purchase"),
      action: "start-intake",
    };
  }

  // Generic / remanufactured toner cartridges
  if (
    q.includes("toner") ||
    q.includes("cartridge") ||
    q.includes("refill") ||
    q.includes("generic") ||
    q.includes("compatible") ||
    q.includes("remanufactur") ||
    q.includes("12a") ||
    q.includes("88a") ||
    q.includes("78a") ||
    q.includes("337") ||
    q.includes("drum")
  ) {
    return {
      text: "Ashmiti 2.5x Remanufactured Cartridges are rebuilt in-house with fresh OPC drums, blades, calibrated toner, and multi-page print tests (HP 12A/88A/78A, Canon 337, Brother TN & more).",
      blogs: pickBlogs("toner-refilling-vadodara", "hp-cartridge-chip-warnings", "toner-prices-cost-per-page"),
      links: [{ label: "Cartridge Exchange", href: "/services/remanufactured-cartridge" }],
      action: "start-intake",
    };
  }

  // Choosing / buying an office printer
  if (q.includes("choose") || q.includes("which printer") || q.includes("buy printer") || q.includes("new printer")) {
    return {
      text: "Shortlist an office printer by monthly page volume, A4 vs A3, duplex/network needs, and local cartridge availability.",
      blogs: pickBlogs("how-to-choose-office-printer", "printer-rental-vs-purchase"),
      action: "start-intake",
    };
  }

  // Rental & AMC
  if (
    q.includes("rent") ||
    q.includes("amc") ||
    q.includes("contract") ||
    q.includes("plan") ||
    q.includes("copier") ||
    q.includes("mfp") ||
    q.includes("laptop") ||
    q.includes("desktop")
  ) {
    return {
      text: "We offer commercial laser printer & MFP rentals tailored to your monthly page count, plus preventive AMC plans with Vadodara on-site support.",
      blogs: pickBlogs("printer-rental-vs-purchase", "printer-amc-checklist"),
      links: [{ label: "View AMC Plans", href: "/services/printer-amc" }],
      action: "start-intake",
    };
  }

  // Printing waste / duplex / sustainability
  if (q.includes("waste") || q.includes("duplex") || q.includes("save paper") || q.includes("eco") || q.includes("sustain")) {
    return {
      text: "Using print preview, automatic duplex defaults, and properly stored reusable cartridges cuts avoidable office printing waste.",
      blogs: pickBlogs("reduce-office-printing-waste"),
    };
  }

  // Blog / guides explicit query
  if (q.includes("blog") || q.includes("guide") || q.includes("article") || q.includes("read")) {
    return {
      text: "Here are our most-read practical guides on cartridges, printer troubleshooting, and rentals:",
      blogs: pickBlogs("hp-cartridge-chip-warnings", "toner-refilling-vadodara", "common-printer-problems"),
      links: [{ label: "Browse All Blogs", href: "/blog" }],
    };
  }

  // Warranty / returns
  if (q.includes("warranty") || q.includes("return") || q.includes("replace")) {
    return {
      text: "Every remanufactured cartridge is print-tested before dispatch. If you see any defect, our team handles prompt replacement or technician inspection.",
      links: [
        { label: "Warranty", href: "/support/warranty" },
        { label: "Returns", href: "/support/returns" },
      ],
    };
  }

  // Default fallback with helpful guides + intake
  return {
    text: `I can help with delivery, toner cartridges, printer troubleshooting, or rentals & AMC. You can also check our guides below or leave your requirement for a quick callback.`,
    blogs: pickBlogs("common-printer-problems", "toner-refilling-vadodara"),
    links: [{ label: "All Guides", href: "/blog" }],
    action: "start-intake",
  };
}

export default function SupportBot({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<BotMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [intakeStep, setIntakeStep] = useState<IntakeStep>("idle");
  const [intake, setIntake] = useState<IntakeData>({
    need: "",
    model: "",
    location: "",
    contact: "",
  });
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleClose = () => {
    setPos({ x: 0, y: 0 });
    setIsDragging(false);
    dragOriginRef.current = null;
    onClose();
  };

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragOriginRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    const dx = e.clientX - dragOriginRef.current.startX;
    const dy = e.clientY - dragOriginRef.current.startY;
    setPos({
      x: dragOriginRef.current.origX + dx,
      y: dragOriginRef.current.origY + dy,
    });
  };

  const handleHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    dragOriginRef.current = null;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const appendMessages = (...items: BotMessage[]) => {
    setMessages((prev) => [...prev, ...items]);
  };

  const resetChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setIntakeStep("idle");
    setIntake({ need: "", model: "", location: "", contact: "" });
    setInput("");
    setPos({ x: 0, y: 0 });
  };

  const startIntake = () => {
    setIntakeStep("need");
    setIntake({ need: "", model: "", location: "", contact: "" });
    appendMessages({
      id: uid(),
      sender: "bot",
      text: "Let's log your requirement (4 quick steps).\n\n1/4 — What do you need help with? (e.g. Toner cartridge, Printer rental, Repair/AMC, or Bulk quote)",
    });
  };

  const handleQuickTopic = (topicId: (typeof QUICK_TOPICS)[number]["id"], label: string) => {
    if (topicId === "intake") {
      appendMessages({ id: uid(), sender: "user", text: label });
      startIntake();
      return;
    }

    const queryMap: Record<Exclude<(typeof QUICK_TOPICS)[number]["id"], "intake">, string> = {
      faqs: "faqs",
      help: "help center",
      delivery: "delivery timings",
      toner: "toner cartridge chip",
      printer: "printer issue troubleshoot",
    };

    const reply = getKnowledgeReply(queryMap[topicId]);
    setIntakeStep("idle");
    appendMessages(
      { id: uid(), sender: "user", text: label },
      { id: uid(), sender: "bot", ...reply }
    );
  };

  const handleFaqClick = (faq: (typeof FAQ_ITEMS)[number]) => {
    setIntakeStep("idle");
    appendMessages(
      { id: uid(), sender: "user", text: faq.q },
      {
        id: uid(),
        sender: "bot",
        text: faq.a,
        blogs: faq.blogIds.length ? pickBlogs(...faq.blogIds) : undefined,
        links: [{ label: "All FAQs", href: "/support/faq" }],
        action: "start-intake",
      }
    );
  };

  const submitIntakeData = async (finalData: IntakeData) => {
    setIntakeStep("submitting");
    const formData = new FormData();
    formData.set("source", "Help Center Bot");
    formData.set("_subject", `Help Bot Request: ${finalData.need}`);
    formData.set("requirement", finalData.need);
    formData.set("model", finalData.model);
    formData.set("location", finalData.location);
    formData.set("contact", finalData.contact);
    formData.set(
      "message",
      `Need: ${finalData.need} | Model: ${finalData.model} | Area: ${finalData.location} | Contact: ${finalData.contact}`
    );

    const waSummary = `Hi Ashmiti Enterprise, I shared my details via the website Help Assistant:\n• Need: ${finalData.need}\n• Model: ${finalData.model}\n• Area: ${finalData.location}\n• Contact: ${finalData.contact}`;

    try {
      await submitEnquiry(business.formEndpoint, formData);
      setIntakeStep("done");
      appendMessages({
        id: uid(),
        sender: "bot",
        text: "Received! Our Vadodara team will reach out shortly during business hours (Mon–Sat, 10 AM – 6 PM).",
        links: [{ label: "Also share on WhatsApp", href: whatsappHref(waSummary), external: true }],
      });
    } catch {
      setIntakeStep("idle");
      appendMessages({
        id: uid(),
        sender: "bot",
        text: `Couldn't send automatically right now — tap below to send your summary on WhatsApp or call ${business.ctaPhone}.`,
        links: [
          { label: "Send on WhatsApp", href: whatsappHref(waSummary), external: true },
          { label: `Call ${business.ctaPhone}`, href: business.ctaPhoneHref, external: true },
        ],
      });
    }
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || intakeStep === "submitting") return;
    setInput("");

    appendMessages({ id: uid(), sender: "user", text: trimmed });

    if (intakeStep === "need") {
      setIntake((prev) => ({ ...prev, need: trimmed }));
      setIntakeStep("model");
      appendMessages({
        id: uid(),
        sender: "bot",
        text: "2/4 — Which printer or cartridge model is this for? (e.g. HP 12A, 88A, Canon MF246dn, or \"Not sure\")",
      });
      return;
    }

    if (intakeStep === "model") {
      setIntake((prev) => ({ ...prev, model: trimmed }));
      setIntakeStep("location");
      appendMessages({
        id: uid(),
        sender: "bot",
        text: "3/4 — What is your area or city? (e.g. Alkapuri, Makarpura GIDC, Vadodara)",
      });
      return;
    }

    if (intakeStep === "location") {
      setIntake((prev) => ({ ...prev, location: trimmed }));
      setIntakeStep("contact");
      appendMessages({
        id: uid(),
        sender: "bot",
        text: "4/4 — Share your name & phone number (or email) so we can get back to you.",
      });
      return;
    }

    if (intakeStep === "contact") {
      const finalData: IntakeData = { ...intake, contact: trimmed };
      setIntake(finalData);
      appendMessages({
        id: uid(),
        sender: "bot",
        text: "Submitting your details…",
      });
      void submitIntakeData(finalData);
      return;
    }

    const reply = getKnowledgeReply(trimmed);
    appendMessages({ id: uid(), sender: "bot", ...reply });
  };

  const placeholder =
    intakeStep === "need"
      ? "e.g. HP 88A cartridge refill…"
      : intakeStep === "model"
        ? "e.g. HP M126nw / 88A…"
        : intakeStep === "location"
          ? "e.g. Alkapuri, Vadodara…"
          : intakeStep === "contact"
            ? "Name & phone number…"
            : "Ask a question or search guides…";

  return (
    <AnimatePresence>
      {open && (
        <div
          style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
          className="fixed bottom-[5.5rem] right-3 sm:right-5 md:bottom-5 md:right-[5rem] z-[65] w-[calc(100vw-1.5rem)] max-w-[360px] will-change-transform"
        >
          <motion.aside
            role="dialog"
            aria-label="Ash — Ashmiti Help Assistant"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14, scale: prefersReducedMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 10, scale: prefersReducedMotion ? 1 : 0.97 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col w-full h-[min(70dvh,490px)] rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--foreground)] shadow-2xl overflow-hidden"
          >
            {/* Minimal Clean Draggable Header */}
            <div
              onPointerDown={handleHeaderPointerDown}
              onPointerMove={handleHeaderPointerMove}
              onPointerUp={handleHeaderPointerUp}
              onPointerCancel={handleHeaderPointerUp}
              title="Drag to move Ash anywhere on screen"
              className={`flex items-center justify-between gap-2 px-4 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--surface-card)] shrink-0 select-none touch-none ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white font-semibold text-base shadow-xs"
                aria-hidden="true"
              >
                <HelpCircle className="h-5 w-5" strokeWidth={2.2} />
                <span
                  className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-300 ring-2 ring-[var(--surface-card)]"
                />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-tight truncate text-[var(--foreground)]">
                  Ash
                </p>
                <p className="text-[11px] text-[var(--foreground-muted)] leading-tight truncate">
                  Delivery · FAQs · Guides
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-subtle)] transition cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleClose}
                title="Close help assistant"
                aria-label="Close help assistant"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-subtle)] transition cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Conversation Body */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3.5 text-[13px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[var(--accent)] text-white rounded-br-md"
                      : "bg-[var(--surface-subtle)] text-[var(--foreground)] rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>

                {/* Interactive FAQ Question Buttons */}
                {msg.faqs && msg.faqs.length > 0 && (
                  <div className="mt-2 w-full max-w-[94%] space-y-1.5">
                    {msg.faqs.map((faq) => (
                      <button
                        key={faq.q}
                        type="button"
                        onClick={() => handleFaqClick(faq)}
                        className="group flex w-full items-start justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-2 text-left hover:border-[var(--accent)] transition-colors cursor-pointer"
                      >
                        <span className="flex items-start gap-2 min-w-0">
                          <HelpCircle
                            className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--accent-text)]"
                            aria-hidden="true"
                          />
                          <span className="text-xs font-medium leading-snug text-[var(--foreground)] group-hover:text-[var(--accent-text)] transition-colors">
                            {faq.q}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Help Center Options */}
                {msg.helpLinks && msg.helpLinks.length > 0 && (
                  <div className="mt-2 w-full max-w-[94%] space-y-1.5">
                    {msg.helpLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-start justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-2 hover:border-[var(--accent)] transition-colors"
                      >
                        <div className="flex items-start gap-2 min-w-0">
                          <LifeBuoy
                            className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--accent-text)]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-medium leading-snug text-[var(--foreground)] group-hover:text-[var(--accent-text)] transition-colors">
                              {item.label}
                            </p>
                            <p className="text-[10.5px] text-[var(--foreground-muted)] mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--foreground-muted)] group-hover:text-[var(--accent-text)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                )}

                {/* Inline Related Blog Cards */}
                {msg.blogs && msg.blogs.length > 0 && (
                  <div className="mt-2 w-full max-w-[92%] space-y-1.5">
                    {msg.blogs.map((blog) => (
                      <Link
                        key={blog.id}
                        href={`/blog/${blog.id}`}
                        onClick={onClose}
                        className="group flex items-start justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-2 hover:border-[var(--accent)] transition-colors"
                      >
                        <div className="flex items-start gap-2 min-w-0">
                          <BookOpen
                            className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--accent-text)]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-medium leading-snug text-[var(--foreground)] group-hover:text-[var(--accent-text)] transition-colors">
                              {blog.title}
                            </p>
                            <p className="text-[10.5px] text-[var(--foreground-muted)] mt-0.5">
                              {blog.category} · {blog.readTime}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--foreground-muted)] group-hover:text-[var(--accent-text)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                )}

                {/* Compact Action Pills */}
                {(msg.links?.length || msg.action === "start-intake") && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                    {msg.action === "start-intake" && intakeStep === "idle" && (
                      <button
                        type="button"
                        onClick={startIntake}
                        className="rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-medium text-white hover:bg-[var(--accent-hover)] transition cursor-pointer"
                      >
                        Leave Requirement
                      </button>
                    )}
                    {msg.links?.map((link) =>
                      link.external ? (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1 text-[11px] font-medium text-[var(--accent-text)] hover:border-[var(--accent)] transition"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={onClose}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1 text-[11px] font-medium text-[var(--accent-text)] hover:border-[var(--accent)] transition"
                        >
                          {link.label}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Clean Inline Quick Topics when conversation starts */}
            {messages.length === 1 && intakeStep === "idle" && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleQuickTopic(topic.id, topic.label)}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition cursor-pointer"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            )}
          </div>

            {/* Clearly Bounded Input Box */}
            <div className="border-t border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-2.5 shrink-0">
              <form onSubmit={handleSend} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={intakeStep === "submitting"}
                  placeholder={placeholder}
                  aria-label="Ask the help assistant"
                  className="flex-1 min-w-0 h-10 rounded-full border-[1.5px] border-gray-300 bg-[var(--surface-subtle)] px-3.5 text-xs sm:text-[13px] text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] shadow-2xs focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || intakeStep === "submitting"}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] disabled:opacity-45 transition cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            {/* Distinct Lower Action Strip */}
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[11px] text-[var(--foreground-muted)] shrink-0">
              <Link
                href="/blog"
                onClick={handleClose}
                className="inline-flex items-center gap-1 font-medium hover:text-[var(--accent-text)] transition"
              >
                <BookOpen className="h-3 w-3" aria-hidden="true" />
                <span>All Guides</span>
              </Link>
              <div className="flex items-center gap-3">
                <a
                  href={business.techSupportPhoneHref}
                  className="inline-flex items-center gap-1 font-medium hover:text-[var(--accent-text)] transition"
                >
                  <Phone className="h-3 w-3" aria-hidden="true" />
                  <span>Tech Support</span>
                </a>
                <a
                  href={business.ctaWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium hover:text-[var(--accent-text)] transition"
                >
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

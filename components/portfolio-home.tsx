"use client"

import * as React from "react"
import {
  ArrowUpRight01Icon,
  Blockchain04Icon,
  Briefcase02Icon,
  Github01Icon,
  Linkedin01Icon,
  Mail01Icon,
  Moon02Icon,
  NewTwitterIcon,
  SmartPhone01Icon,
  Sun03Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react"
import Image from "next/image"
import { useTheme } from "next-themes"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const socialLinks = [
  {
    label: "GitHub",
    shortLabel: "GitHub",
    href: "https://github.com/matyas-toth",
    icon: Github01Icon,
  },
  {
    label: "LinkedIn",
    shortLabel: "LinkedIn",
    href: "https://www.linkedin.com/in/m%C3%A1ty%C3%A1s-t%C3%B3th-56920926b/",
    icon: Linkedin01Icon,
  },
  {
    label: "X",
    shortLabel: "X",
    href: "https://x.com/madebyreig",
    icon: NewTwitterIcon,
  },
  {
    label: "hello@maty.as",
    shortLabel: "Email",
    href: "mailto:hello@maty.as",
    icon: Mail01Icon,
  },
] as const

type ProjectLink = {
  label: string
  href?: string
}

type ProjectRowProps = {
  links: ProjectLink[]
  description: string
  metric?: string
  note?: string
  tease?: string
  entryOrder: number
}

const sharpEase: [number, number, number, number] = [0.16, 1, 0.3, 1]

const headerSequence: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.055,
    },
  },
}

const heroSequence: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.18,
      staggerChildren: 0.12,
    },
  },
}

const heroCopySequence: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.06,
      staggerChildren: 0.13,
    },
  },
}

const nestedCopySequence: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
    },
  },
}

const footerSequence: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 1.02,
      staggerChildren: 0.12,
    },
  },
}

const microReveal: Variants = {
  hidden: { opacity: 0, y: 8, filter: "blur(3px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.72,
      ease: sharpEase,
    },
  },
}

const imageReveal: Variants = {
  hidden: { opacity: 0, y: 14, scale: 1.025, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.92,
      ease: sharpEase,
    },
  },
}

const wordReveal: Variants = {
  hidden: { opacity: 0, y: "0.28em", filter: "blur(3px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.82,
      ease: sharpEase,
    },
  },
}

const wideWordSequence: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.085,
    },
  },
}

const tightWordSequence: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
}

const ledgerFieldReveal: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(3px)" },
  visible: (entryOrder = 0) => {
    const fieldDelay = 0.56 + entryOrder * 0.07

    return {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.78,
        ease: sharpEase,
        delay: fieldDelay,
        delayChildren: fieldDelay + 0.045,
        staggerChildren: 0.038,
      },
    }
  },
  hover: {},
}

const inlineFieldReveal: Variants = {
  hidden: { opacity: 0, y: 6, filter: "blur(2px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.68,
      ease: sharpEase,
    },
  },
}

const subscribeToNothing = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

function WordSpans({ text }: { text: string }) {
  const words = text.split(" ")

  return words.map((word, index) => (
    <React.Fragment key={`${word}-${index}`}>
      <motion.span aria-hidden variants={wordReveal} className="inline-block">
        {word}
      </motion.span>
      {index < words.length - 1 ? " " : null}
    </React.Fragment>
  ))
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    subscribeToNothing,
    getClientSnapshot,
    getServerSnapshot
  )

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <Button
      variant="outline"
      size="icon-sm"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title="Toggle theme (D)"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="relative grid place-items-center">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={isDark ? "sun" : "moon"}
            className="grid place-items-center"
            initial={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
            transition={{ type: "spring", duration: 0.3, bounce: 0 }}
          >
            <HugeiconsIcon icon={isDark ? Sun03Icon : Moon02Icon} />
          </motion.span>
        </AnimatePresence>
      </span>
    </Button>
  )
}

function Header() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.header
      variants={headerSequence}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      className="container mx-auto flex h-13 shrink-0 items-center justify-between px-4 sm:h-14 lg:px-0"
    >
      <motion.a
        variants={microReveal}
        href="#top"
        className="text-xl font-semibold tracking-tight"
        aria-label="Mátyás Tóth, home"
      >
        Mt
      </motion.a>

      <nav className="flex items-center gap-0.5" aria-label="Social links">
        {socialLinks.map((link) => (
          <motion.a
            variants={microReveal}
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            aria-label={link.label}
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "px-2 sm:px-3"
            )}
          >
            <HugeiconsIcon
              className="mr-1 text-muted-foreground"
              icon={link.icon}
              strokeWidth={2}
              size={24}
              data-icon="inline-start"
            />
            <span className="hidden lg:inline">{link.label}</span>
            <span className="sr-only lg:hidden">{link.shortLabel}</span>
          </motion.a>
        ))}
        <motion.div variants={microReveal} className="ml-1 pl-1">
          <ThemeToggle />
        </motion.div>
      </nav>
    </motion.header>
  )
}

function PortraitIntro() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      variants={heroSequence}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      className="grid min-h-0 grid-cols-[11rem_minmax(0,1fr)] gap-5 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8 sm:py-5 lg:grid-cols-[minmax(15rem,0.3fr)_minmax(0,1fr)] lg:gap-16 lg:py-6"
    >
      <motion.div
        variants={imageReveal}
        className="relative min-h-0 overflow-hidden bg-transparent"
      >
        <Image
          src="/me.png"
          alt="Mátyás Tóth"
          width={1086}
          height={1448}
          priority
          sizes="(max-width: 640px) 104px, (max-width: 1024px) 192px, 30vw"
          className="size-full rounded-lg object-cover object-[50%_43%]"
        />
      </motion.div>

      <motion.div
        variants={heroCopySequence}
        className="flex min-w-0 flex-col justify-center"
      >
        <motion.h1
          variants={wideWordSequence}
          aria-label="Matyas Toth"
          className="text-[clamp(2.5rem,8vw,7.25rem)] leading-[1.2] font-semibold tracking-tighter text-balance"
        >
          <WordSpans text="Matyas Toth" />
        </motion.h1>
        <motion.p
          variants={tightWordSequence}
          aria-label="Software, AI agents, Product design"
          className="mt-5 text-base text-pretty text-muted-foreground sm:mt-6 sm:text-base lg:text-xl"
        >
          <WordSpans text="Software, AI agents, Product design" />
        </motion.p>
        <motion.div
          variants={nestedCopySequence}
          className="mt-auto hidden pb-2 sm:block"
        >
          <motion.p
            variants={microReveal}
            className="text-sm font-semibold tracking-tight text-muted-foreground"
          >
            What I do
          </motion.p>
          <motion.p
            variants={tightWordSequence}
            aria-label="I build interesting stuff from Hungary."
            className="mt-2 text-lg tracking-tight text-pretty lg:text-2xl"
          >
            <WordSpans text="I build interesting stuff from Hungary." />
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

function CategoryLabel({
  type,
  entryOrder,
}: {
  type: "consumer" | "infrastructure" | "work"
  entryOrder: number
}) {
  const config = {
    consumer: { label: "Consumer", icon: SmartPhone01Icon },
    infrastructure: { label: "Full Solutions", icon: Blockchain04Icon },
    work: { label: "Work", icon: Briefcase02Icon },
  }[type]
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      custom={entryOrder}
      variants={ledgerFieldReveal}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      className="flex items-center gap-2 bg-border/50 px-3 py-1.5 text-[0.6rem] font-semibold sm:items-start sm:rounded-lg sm:bg-background sm:px-4 sm:py-3 sm:text-sm"
    >
      <motion.span
        variants={inlineFieldReveal}
        className="grid place-items-center"
      >
        <HugeiconsIcon
          className="text-muted-foreground"
          icon={config.icon}
          size={18}
          strokeWidth={2}
        />
      </motion.span>
      <motion.span
        variants={inlineFieldReveal}
        className="inline-block sm:-translate-y-px"
      >
        {config.label}
      </motion.span>
    </motion.div>
  )
}

function ProjectRow({
  links,
  description,
  metric,
  note,
  tease,
  entryOrder,
}: ProjectRowProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      custom={entryOrder}
      variants={ledgerFieldReveal}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      whileHover="hover"
      className="group relative flex min-h-0 items-center border-b bg-background px-3 py-1.5 last:border-b-0 sm:rounded-l-lg sm:px-4 sm:py-2"
    >
      <div className="min-w-0 flex-1 text-[0.68rem] leading-tight sm:text-sm">
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span className="font-semibold text-foreground">
            {links.map((link, index) => (
              <React.Fragment key={link.label}>
                {index > 0 ? (
                  <span className="font-normal text-muted-foreground"> / </span>
                ) : null}
                <motion.span
                  variants={inlineFieldReveal}
                  className="inline-block"
                >
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  ) : (
                    link.label
                  )}
                </motion.span>
              </React.Fragment>
            ))}
          </span>
          <span className="text-muted-foreground">
            <span aria-hidden="true">— </span>
            <motion.span variants={inlineFieldReveal} className="inline-block">
              {description}
            </motion.span>
            {metric ? (
              <motion.span
                variants={inlineFieldReveal}
                className="ml-1 inline-block"
              >
                {" "}
                — {metric}
              </motion.span>
            ) : null}
          </span>
        </div>
        {note ? (
          <motion.p
            variants={tightWordSequence}
            aria-label={note}
            className="mt-0.5 text-[0.62rem] text-pretty text-muted-foreground sm:text-xs"
          >
            <WordSpans text={note} />
          </motion.p>
        ) : null}
      </div>

      {links[0]?.href ? (
        <a
          href={links[0].href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visit ${links[0].label}`}
          className="ml-2 grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, x: 0, y: 0 },
              visible: { opacity: 1, x: 0, y: 0 },
              hover: { x: 2, y: -2 },
            }}
          >
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              size={15}
              strokeWidth={1.7}
            />
          </motion.span>
        </a>
      ) : null}
    </motion.div>
  )
}

function PortfolioLedger() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="portfolio-title"
      className="mb-8 min-h-0 overflow-hidden rounded-lg border-y"
    >
      <h2 id="portfolio-title" className="sr-only">
        Portfolio and work experience
      </h2>

      <div className="h-full min-h-0 sm:bg-border lg:grid lg:grid-cols-[10.5rem_minmax(0,1fr)]">
        <motion.div
          custom={0}
          variants={ledgerFieldReveal}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="hidden rounded-r-lg border-r bg-background p-3 text-sm font-semibold lg:block"
        >
          Portfolio
        </motion.div>

        <div className="flex h-full min-h-0 flex-col lg:col-start-2">
          <div className="grid shrink-0 grid-cols-1 border-b border-border sm:grid-cols-[10.5rem_minmax(0,1fr)]">
            <CategoryLabel type="consumer" entryOrder={1} />
            <div className="grid grid-rows-3 border-t sm:border-t-0 sm:border-l">
              <ProjectRow
                entryOrder={2}
                links={[{ label: "OtthonAI.hu", href: "https://otthonai.hu" }]}
                description="AI home designer"
                metric="6,000+ users"
              />
              <ProjectRow
                entryOrder={3}
                links={[
                  { label: "KajaKlikk.hu", href: "https://kajaklikk.hu" },
                  {
                    label: "AskMyFridge.com",
                    href: "https://askmyfridge.com",
                  },
                ]}
                description="fridge-to-recipe AI"
                metric="13,200+ users"
                tease="wanna cook huh"
              />
              <ProjectRow
                entryOrder={4}
                links={[{ label: "HoldPerc.hu", href: "https://holdperc.hu" }]}
                description="daily AI astrology"
                metric="2,500+ users"
              />
            </div>
          </div>

          <div className="grid shrink-0 grid-cols-1 border-b sm:grid-cols-[10.5rem_minmax(0,1fr)]">
            <CategoryLabel type="infrastructure" entryOrder={5} />
            <div className="border-t sm:border-t-0 sm:border-l">
              <ProjectRow
                entryOrder={6}
                links={[{ label: "Reig AI", href: "https://reigai.hu" }]}
                description="Hungarian AI service, access all major models."

                tease="serious stuff going on here*"
              />
            </div>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-1 content-start sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:content-normal">
            <CategoryLabel type="work" entryOrder={7} />
            <motion.div
              custom={8}
              variants={ledgerFieldReveal}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              className="flex min-h-0 items-center border-t bg-background px-3 py-2 text-[0.68rem] leading-tight sm:rounded-l-lg sm:border-t-0 sm:border-l sm:px-4 sm:text-sm"
            >
              <p>
                <motion.span
                  variants={inlineFieldReveal}
                  className="inline-block font-semibold"
                >
                  DATAGROUP Enterprise Services
                </motion.span>
                <motion.span
                  variants={inlineFieldReveal}
                  className="ml-1 inline-block text-muted-foreground"
                >
                  {" "}
                  — Automation Specialist &amp; Fullstack Developer — 2024 -&gt;
                  now
                </motion.span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PortfolioHome() {
  const reduceMotion = useReducedMotion()

  return (
    <div
      id="top"
      className="flex h-svh min-h-[32rem] flex-col overflow-hidden bg-background text-foreground"
    >
      <Header />

      <main className="mx-auto grid min-h-0 w-full max-w-[1600px] flex-1 grid-rows-[minmax(9rem,0.8fr)_minmax(0,1.2fr)_1.25rem] px-3 sm:grid-rows-[minmax(15rem,1fr)_minmax(0,1fr)_1.5rem] sm:px-6 lg:px-9">
        <PortraitIntro />
        <PortfolioLedger />
        <motion.footer
          variants={footerSequence}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="flex items-end justify-between pb-4 text-xs text-muted-foreground md:text-sm"
        >
          <motion.span
            variants={tightWordSequence}
            aria-label={`© ${new Date().getFullYear()} Mátyás Tóth`}
          >
            <WordSpans text={`© ${new Date().getFullYear()} Mátyás Tóth`} />
          </motion.span>
          <motion.span
            variants={tightWordSequence}
            aria-label="Ship > polish. Useful > impressive."
          >
            <WordSpans text="Ship > polish. Useful > impressive." />
          </motion.span>
        </motion.footer>
      </main>
    </div>
  )
}

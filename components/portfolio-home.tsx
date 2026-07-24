"use client"

import * as React from "react"
import {
  AiBrain03Icon,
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
import { motion, useReducedMotion } from "motion/react"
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
}

const reveal = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
}

const subscribeToNothing = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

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
      <motion.span
        className="grid place-items-center"
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <HugeiconsIcon icon={isDark ? Sun03Icon : Moon02Icon} />
      </motion.span>
    </Button>
  )
}

function Header() {
  return (
    <header className="container mx-auto flex h-13 shrink-0 items-center justify-between px-4 sm:h-14 lg:px-0">
      <a
        href="#top"
        className="text-xl font-semibold tracking-tight"
        aria-label="Mátyás Tóth, home"
      >
        Mt
      </a>

      <nav className="flex items-center gap-0.5" aria-label="Social links">
        {socialLinks.map((link) => (
          <a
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
          </a>
        ))}
        <div className="ml-1 pl-1">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}

function PortraitIntro() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="grid min-h-0 grid-cols-[11rem_minmax(0,1fr)] gap-5 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8 sm:py-5 lg:grid-cols-[minmax(15rem,0.3fr)_minmax(0,1fr)] lg:gap-16 lg:py-6">
      <motion.div
        variants={reveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        className="relative min-h-0 overflow-hidden bg-muted"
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
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } },
        }}
        initial="hidden"
        animate="visible"
        className="flex min-w-0 flex-col justify-center"
      >
        <motion.h1
          variants={reveal}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          className="text-[clamp(2.5rem,8vw,7.25rem)] leading-[1.2] font-semibold tracking-tighter"
        >
          Matyas Toth
        </motion.h1>
        <motion.p
          variants={reveal}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          className="mt-5 text-base text-muted-foreground sm:mt-6 sm:text-base lg:text-xl"
        >
          Software, AI agents, Product design
        </motion.p>
        <motion.div
          variants={reveal}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          className="mt-auto hidden pb-2 sm:block"
        >
          <p className="text-sm font-semibold tracking-tight text-muted-foreground">
            What I do
          </p>
          <p className="mt-2 text-lg tracking-tight lg:text-2xl">
            I build useful software with AI.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

function CategoryLabel({
  type,
}: {
  type: "consumer" | "infrastructure" | "work"
}) {
  const config = {
    consumer: { label: "Consumer", icon: SmartPhone01Icon },
    infrastructure: { label: "Full Solutions", icon: Blockchain04Icon },
    work: { label: "Work", icon: Briefcase02Icon },
  }[type]

  return (
    <div className="flex items-center gap-2 bg-border/50 px-3 py-1.5 text-[0.6rem] font-semibold sm:items-start sm:rounded-lg sm:bg-background sm:px-4 sm:py-3 sm:text-sm">
      <HugeiconsIcon
        className="text-muted-foreground"
        icon={config.icon}
        size={18}
        strokeWidth={2}
      />
      <span className="sm:-translate-y-px">{config.label}</span>
    </div>
  )
}

function ProjectRow({
  links,
  description,
  metric,
  note,
  tease,
}: ProjectRowProps) {
  return (
    <motion.div
      initial="rest"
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
              </React.Fragment>
            ))}
          </span>
          <span className="text-muted-foreground">
            <span aria-hidden="true">— </span>
            {description}
            {metric ? ` — ${metric}` : ""}
          </span>
        </div>
        {note ? (
          <p className="mt-0.5 text-[0.62rem] text-muted-foreground sm:text-xs">
            {note}
          </p>
        ) : null}
      </div>

      {tease ? (
        <motion.div
          variants={{
            rest: { opacity: 0, scale: 0.8 },
            hover: { opacity: 1, scale: 1 },
          }}
          className="pointer-events-none absolute right-9 hidden items-center gap-2 lg:flex"
        >
          <span className="-translate-x-3 font-mono text-sm leading-tight text-muted-foreground">
            {tease}
          </span>
        </motion.div>
      ) : null}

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
              rest: { x: 0, y: 0 },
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
    <motion.section
      variants={reveal}
      initial="hidden"
      animate="visible"
      transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.28 }}
      aria-labelledby="portfolio-title"
      className="mb-8 min-h-0 border-y"
    >
      <h2 id="portfolio-title" className="sr-only">
        Portfolio and work experience
      </h2>

      <div className="h-full min-h-0 sm:bg-border lg:grid lg:grid-cols-[10.5rem_minmax(0,1fr)]">
        <div className="hidden rounded-r-lg border-r bg-background p-3 text-sm font-semibold lg:block">
          Portfolio
        </div>

        <div className="flex h-full min-h-0 flex-col lg:col-start-2">
          <div className="grid shrink-0 grid-cols-1 border-b border-border sm:grid-cols-[10.5rem_minmax(0,1fr)]">
            <CategoryLabel type="consumer" />
            <div className="grid grid-rows-3 border-t sm:border-t-0 sm:border-l">
              <ProjectRow
                links={[{ label: "OtthonAI.hu", href: "https://otthonai.hu" }]}
                description="AI home designer"
                metric="6,000+ users"
              />
              <ProjectRow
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
                links={[{ label: "HoldPerc.hu", href: "https://holdperc.hu" }]}
                description="daily AI astrology"
                metric="2,500+ users"
              />
            </div>
          </div>

          <div className="grid shrink-0 grid-cols-1 border-b sm:grid-cols-[10.5rem_minmax(0,1fr)]">
            <CategoryLabel type="infrastructure" />
            <div className="border-t sm:border-t-0 sm:border-l">
              <ProjectRow
                links={[{ label: "Reig AI", href: "https://reigai.hu" }]}
                description="Hungarian AI service, access all major models."

                tease="serious stuff going on here*"
              />
            </div>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-1 content-start sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:content-normal">
            <CategoryLabel type="work" />
            <div className="flex min-h-0 items-center border-t bg-background px-3 py-2 text-[0.68rem] leading-tight sm:rounded-l-lg sm:border-t-0 sm:border-l sm:px-4 sm:text-sm">
              <p>
                <span className="font-semibold">
                  DATAGROUP Enterprise Services
                </span>
                <span className="text-muted-foreground">
                  {" "}
                  — Automation Specialist &amp; Fullstack Developer — 2024 -&gt;
                  now
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export function PortfolioHome() {
  return (
    <div
      id="top"
      className="flex h-svh min-h-[32rem] flex-col overflow-hidden bg-background text-foreground"
    >
      <Header />

      <main className="mx-auto grid min-h-0 w-full max-w-[1600px] flex-1 grid-rows-[minmax(9rem,0.8fr)_minmax(0,1.2fr)_1.25rem] px-3 sm:grid-rows-[minmax(15rem,1fr)_minmax(0,1fr)_1.5rem] sm:px-6 lg:px-9">
        <PortraitIntro />
        <PortfolioLedger />
        <footer className="flex items-end justify-between pb-4 text-xs text-muted-foreground md:text-sm">
          <span>© {new Date().getFullYear()} Mátyás Tóth</span>
          <span>Ship &gt; polish. Useful &gt; impressive.</span>
        </footer>
      </main>
    </div>
  )
}

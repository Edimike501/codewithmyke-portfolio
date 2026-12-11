"use client";

import { Button } from "@/components/ui/button";
import { portfolioData } from "@/data/portfolio";
import { siteConfig } from "@/lib/seo";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { Link as ScrollLink } from "react-scroll";

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-28 pb-16 lg:pt-24 relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="container px-4 md:px-6 z-10 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-medium mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Backend Engineer • Full-Stack Systems • AI Automation
          </div>

          <p className="font-mono text-sm sm:text-base text-muted-foreground mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-foreground font-semibold">
              {portfolioData.identity.name}
            </span>
            <span className="text-primary/60">/</span>
            <span className="text-primary">{siteConfig.alias}</span>
            <span className="text-border hidden sm:inline">•</span>
            <span className="inline-flex items-center gap-1 text-xs sm:text-sm text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 text-primary/80" />
              {siteConfig.location.city}, {siteConfig.location.country} •{" "}
              {siteConfig.location.availability}
            </span>
          </p>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Engineering scalable
            <br />
            <span className="text-gradient">digital systems</span> for modern
            businesses.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
            {portfolioData.hero.subheading}
          </p>

          <div className="flex flex-wrap gap-4">
            <ScrollLink
              href="#projects"
              to="projects"
              smooth={true}
              offset={-100}
              duration={500}>
              <Button size="lg" className="group">
                {portfolioData.hero.ctaPrimary}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </ScrollLink>
            <ScrollLink
              href="#contact"
              to="contact"
              smooth={true}
              offset={-100}
              duration={500}>
              <Button variant="outline" size="lg">
                {portfolioData.hero.ctaSecondary}
              </Button>
            </ScrollLink>
          </div>
        </motion.div>

        {/* Right: Framed Studio Portrait + Compact Code Snippet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-5 relative flex flex-col items-center lg:items-end justify-center">
          <div className="relative w-full max-w-[380px]">
            {/* Ambient Aura behind Portrait */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/25 via-secondary/20 to-primary/10 rounded-3xl blur-2xl opacity-75 pointer-events-none" />

            {/* Portrait Card */}
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-primary/50 via-border to-secondary/50 shadow-2xl">
              <div className="relative rounded-2xl bg-[#050516]/95 overflow-hidden p-3.5 pb-12">
                {/* Subtle Grid & Radial Glow inside Frame */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none" />

                {/* Status Chip */}
                <div className="relative z-10 flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md border border-primary/25 text-[11px] font-mono text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available for Projects
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border text-[11px] font-mono text-muted-foreground">
                    5+ yrs exp
                  </span>
                </div>

                {/* Studio Portrait (White Background) */}
                <div className="relative z-10 w-full aspect-[910/960] max-h-[360px] mx-auto rounded-xl overflow-hidden bg-[#f2f3f7] ring-1 ring-white/15">
                  <Image
                    src={portfolioData.identity.avatar}
                    alt={`${portfolioData.identity.name} (${siteConfig.alias}) - ${portfolioData.identity.title}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 320px, 380px"
                    className="object-cover object-top select-none"
                  />
                </div>
              </div>
            </div>

            {/* Anchored Compact IDE Code Snippet */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="relative -mt-10 sm:-ml-8 z-20 w-full sm:w-[94%] bg-card/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl overflow-hidden hover:border-primary/50 transition-colors duration-500">
              {/* Window Controls */}
              <div className="h-7 bg-muted/30 border-b border-border flex items-center justify-between px-3.5">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">
                  architecture.ts
                </span>
              </div>

              {/* Code Content */}
              <div className="p-4 font-mono text-xs leading-relaxed overflow-x-auto">
                <div>
                  <span className="text-secondary">async function</span>{" "}
                  <span className="text-yellow-400">buildSystems</span>() {"{"}
                </div>
                <div className="pl-3">
                  <span className="text-secondary">return</span>{" "}
                  <span className="text-primary">scalable</span>({"{"}
                </div>
                <div className="pl-6">
                  <span className="text-purple-400">backend</span>: [
                  <span className="text-green-400">&quot;NestJS&quot;</span>,{" "}
                  <span className="text-green-400">&quot;Express.js&quot;</span>
                  ],
                </div>
                <div className="pl-6">
                  <span className="text-purple-400">frontend</span>: [
                  <span className="text-green-400">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-green-400">&quot;React&quot;</span>,{" "}
                  <span className="text-green-400">&quot;Vue&quot;</span>],
                </div>
                <div className="pl-6">
                  <span className="text-purple-400">data</span>: [
                  <span className="text-green-400">&quot;PostgreSQL&quot;</span>
                  , <span className="text-green-400">&quot;Redis&quot;</span>,{" "}
                  <span className="text-green-400">&quot;Python AI&quot;</span>]
                </div>
                <div className="pl-3">{"});"}</div>
                <div className="flex items-center justify-between">
                  <span>{"}"}</span>
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    {"//"} Always shipping
                    <span className="inline-block w-1.5 h-3.5 bg-primary animate-pulse" />
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

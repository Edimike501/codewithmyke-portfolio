"use client";

import { Button } from "@/components/ui/button";
import { portfolioData } from "@/data/portfolio";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navVariants: Variants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeInOut" }
    }
  };

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-4"
          : "bg-transparent py-6"
      }`}>
      <div className="container px-4 md:px-6 mx-auto flex items-center justify-between">
        {/* Logo */}
        <ScrollLink
          href="#hero"
          to="hero"
          smooth={true}
          duration={500}
          className="cursor-pointer flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white ring-2 ring-primary/40 group-hover:ring-primary transition-all shadow-[0_0_12px_rgba(0,240,255,0.2)] shrink-0">
            <Image
              src="/images/avatar-white.webp"
              alt={portfolioData.identity.name}
              fill
              sizes="40px"
              priority
              className="object-cover object-top"
            />
          </div>
          <span className="font-mono font-bold text-xl tracking-tighter">
            {portfolioData.identity.name}
            <span className="text-primary blinking-cursor">_</span>
          </span>
        </ScrollLink>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8">
          {portfolioData.navItems.map((item, index) => (
            <ScrollLink
              key={index}
              href={`#${item.link}`}
              to={item.link}
              spy={true}
              smooth={true}
              offset={-100}
              duration={500}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              activeClass="text-primary font-semibold">
              <span className="text-primary/50 font-mono mr-1">
                0{index + 1}.
              </span>
              {item.name}
            </ScrollLink>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="ml-4">
            <Button variant="neon" size="sm">
              Resume
            </Button>
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border">
            <div className="flex flex-col p-6 space-y-4">
              {portfolioData.navItems.map((item, index) => (
                <ScrollLink
                  key={index}
                  href={`#${item.link}`}
                  to={item.link}
                  smooth={true}
                  offset={-100}
                  duration={500}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium py-2 border-b border-border/50 hover:text-primary transition-colors">
                  <span className="text-primary/50 font-mono mr-2">
                    0{index + 1}.
                  </span>
                  {item.name}
                </ScrollLink>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}>
                <Button variant="neon" size="sm" className="w-full mt-2">
                  Resume
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

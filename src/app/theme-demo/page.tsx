'use client';

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useTheme } from "../../../hooks/useTheme";
import { motion } from "framer-motion";
import { Moon, Sun, Sparkles } from "lucide-react";

export default function ThemeDemo() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300">
      <Header navLinks={[]} />

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-[var(--gold)]/10 rounded-full border border-[var(--gold)]/20">
              <Sparkles className="w-5 h-5 text-[var(--gold)]" />
              <span className="text-sm font-bold tracking-wider text-[var(--gold)]">THEME SYSTEM</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-display font-bold text-[var(--ink)] mb-6">
              Beautiful Theme Toggle
            </h1>

            <p className="text-xl text-[var(--ink-soft)] max-w-2xl mx-auto">
              Elegant dark/light mode switcher with smooth animations
            </p>
          </motion.div>

          {/* Current Theme Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-12 p-8 rounded-3xl bg-gradient-to-br from-[var(--surface-elevated)] to-[var(--surface)] border-2 border-[var(--border)] shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-[var(--ink)] mb-2">
                  Current Theme
                </h2>
                <p className="text-[var(--ink-soft)]">
                  Click the toggle to switch themes
                </p>
              </div>
              <div className="flex items-center gap-4">
                {theme === "dark" ? (
                  <Moon className="w-8 h-8 text-[var(--gold)]" />
                ) : (
                  <Sun className="w-8 h-8 text-[var(--gold)]" />
                )}
                <span className="text-3xl font-bold text-[var(--gold)]">
                  {theme === "dark" ? "Dark" : "Light"}
                </span>
              </div>
            </div>

            {/* Theme Toggle Showcase */}
            <div className="flex justify-center p-8 bg-[var(--bg)] rounded-2xl">
              <ThemeToggle 
                isDark={theme === "dark"}
                onToggle={toggleTheme}
              />
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border)]"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                <Sun className="w-6 h-6 text-[var(--gold)]" />
              </div>
              <h3 className="text-xl font-bold text-[var(--ink)] mb-2">Light Mode</h3>
              <p className="text-[var(--ink-soft)] text-sm">
                Clean and bright interface perfect for daytime browsing
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border)]"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                <Moon className="w-6 h-6 text-[var(--gold)]" />
              </div>
              <h3 className="text-xl font-bold text-[var(--ink)] mb-2">Dark Mode</h3>
              <p className="text-[var(--ink-soft)] text-sm">
                Easy on the eyes with reduced strain during night hours
              </p>
            </motion.div>
          </div>

          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-8 rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)]"
          >
            <h3 className="text-2xl font-display font-bold text-[var(--ink)] mb-6">
              Features
            </h3>
            <ul className="space-y-4">
              {[
                "Smooth animated transitions between themes",
                "Persistent theme preference in localStorage",
                "Respects system preference on first visit",
                "Keyboard accessible (Enter/Space keys)",
                "Beautiful sliding animation with icon swap",
                "Integrates perfectly with your design system"
              ].map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[var(--gold)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                  </div>
                  <span className="text-[var(--ink-soft)]">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Code Example */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-6 rounded-2xl bg-zinc-900 dark:bg-zinc-950 border border-zinc-800"
          >
            <h3 className="text-lg font-bold text-white mb-4">Usage Example</h3>
            <pre className="text-sm text-zinc-300 overflow-x-auto">
              <code>{`import { ThemeToggle } from "@/components/ui/theme-toggle"
import { useTheme } from "@/hooks/useTheme"

function MyComponent() {
  const { theme, toggleTheme, mounted } = useTheme()
  
  if (!mounted) return null
  
  return (
    <ThemeToggle 
      isDark={theme === "dark"}
      onToggle={toggleTheme}
    />
  )
}`}</code>
            </pre>
          </motion.div>
        </div>
      </main>

      <Footer quickLinks={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Contact', href: '/contact' },
      ]} />
    </div>
  );
}

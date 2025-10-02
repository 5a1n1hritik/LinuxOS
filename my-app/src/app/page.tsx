"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, FileText, Zap, Shield, Heart, Package } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import assets from "@/assets";

export default function HomePage() {
  const features = [
    {
      icon: Zap,
      title: "Fast & Lightweight",
      description:
        "Optimized for performance with minimal resource usage. Boot in seconds and run smoothly on any hardware.",
    },
    {
      icon: Shield,
      title: "Secure & Stable",
      description:
        "Built with security in mind. Regular updates and a stable foundation you can trust.",
    },
    {
      icon: Heart,
      title: "Open Source & Free",
      description:
        "Completely free and open source. No hidden costs, no tracking, just pure freedom.",
    },
    {
      icon: Package,
      title: "Easy to Install",
      description:
        "Simple installation process with a user-friendly installer. Get up and running in minutes.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center gap-6"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2C3E50] to-[#34495E] shadow-lg">
                <span className="font-mono text-3xl font-bold text-white">
                  L
                </span>
              </div>
            </div>
            <h1 className="text-balance text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              A Fast, Secure & Open Linux System for Everyone
            </h1>
            <p className="text-pretty text-lg text-muted-foreground md:text-xl">
              Experience the power of open source with LinuxOS. Built for
              developers, designed for everyone.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-[#E67E22] text-white hover:bg-[#D35400]"
              >
                <Link href="/download">
                  <Download className="mr-2 h-5 w-5" />
                  Download Now
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#27AE60] text-[#27AE60] hover:bg-[#27AE60] hover:text-white bg-transparent"
              >
                <Link href="/docs">
                  <FileText className="mr-2 h-5 w-5" />
                  Explore Docs
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right side - Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <div className="relative w-full max-w-2xl">
              {/* Laptop frame */}
              <div className="relative rounded-2xl bg-gradient-to-br from-[#2C3E50] to-[#34495E] p-3 shadow-2xl">
                <div className="overflow-hidden rounded-lg bg-[#1a1a1a]">
                  <Image
                    src={assets.images.linuxos}
                    alt="LinuxOS Desktop"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              {/* Laptop base */}
              <div className="mx-auto mt-1 h-2 w-3/4 rounded-b-xl bg-gradient-to-b from-[#2C3E50] to-[#1a1a1a]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
              Why Choose LinuxOS?
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Built with the best open source technologies for a superior
              experience
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full transition-all hover:shadow-lg hover:scale-105">
                  <CardContent className="flex flex-col items-start gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#27AE60]/10">
                      <feature.icon className="h-6 w-6 text-[#27AE60]" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-pretty text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl bg-gradient-to-br from-[#2C3E50] to-[#34495E] p-8 text-center shadow-xl md:p-12"
          >
            <h2 className="text-balance text-3xl font-bold text-white md:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-pretty text-lg text-white/90">
              Join thousands of users who have already made the switch to
              LinuxOS
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button
                asChild
                size="lg"
                className="bg-[#E67E22] text-white hover:bg-[#D35400]"
              >
                <Link href="/download">
                  <Download className="mr-2 h-5 w-5" />
                  Download LinuxOS
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white bg-transparent text-white hover:bg-white hover:text-[#2C3E50]"
              >
                <Link href="/community">Join Community</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

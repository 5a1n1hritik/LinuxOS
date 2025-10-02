"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Shield, Zap, Heart, Users, Code, Globe } from "lucide-react";
import { motion } from "framer-motion";
import assets from "@/assets";
import assert from "assert";
import Image from "next/image";

export default function AboutPage() {
  const philosophy = [
    {
      icon: Heart,
      title: "Freedom",
      description:
        "We believe in software freedom. LinuxOS is completely open source, giving you full control over your system.",
    },
    {
      icon: Shield,
      title: "Privacy",
      description:
        "Your data belongs to you. We don't track, collect, or sell your information. Ever.",
    },
    {
      icon: Zap,
      title: "Speed",
      description:
        "Performance matters. LinuxOS is optimized to run fast on any hardware, from old laptops to modern workstations.",
    },
  ];

  const milestones = [
    {
      year: "2020",
      title: "Project Founded",
      description:
        "LinuxOS began as a community-driven project to create a user-friendly Linux distribution",
    },
    {
      year: "2021",
      title: "First Stable Release",
      description:
        "Version 1.0 launched with positive reception from the open source community",
    },
    {
      year: "2022",
      title: "10,000 Users",
      description:
        "Reached 10,000 active users and established our first international community chapters",
    },
    {
      year: "2023",
      title: "LTS Release",
      description:
        "Introduced Long Term Support releases for enterprise and production environments",
    },
    {
      year: "2024",
      title: "Major Update",
      description:
        "Released version 24.04 with significant performance improvements and new features",
    },
  ];

  const team = [
    {
      name: "Alex Chen",
      role: "Lead Developer",
      avatar: assets.images.alex,
    },
    {
      name: "Hritik Saini",
      role: "UI/UX Designer",
      avatar: assets.images.hritik,
    },
    {
      name: "Sarah Johnson",
      role: "System Architect",
      avatar: assets.images.sarah,
    },
    {
      name: "Emily Zhang",
      role: "Community Manager",
      avatar: assets.images.emily,
    },
    {
      name: "David Kim",
      role: "Security Lead",
      avatar: assets.images.david,
    },
    {
      name: "Lisa Anderson",
      role: "Documentation Lead",
      avatar: assets.images.lisa,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-balance text-4xl font-bold text-foreground md:text-5xl">
              About LinuxOS
            </h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Building a better Linux distribution for everyone
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-center"
          >
            <h2 className="text-balance text-3xl font-bold text-foreground">
              Our Philosophy
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              The core principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {philosophy.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full transition-all hover:shadow-lg">
                  <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#27AE60]/10">
                      <item.icon className="h-8 w-8 text-[#27AE60]" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-pretty text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-center"
          >
            <h2 className="text-balance text-3xl font-bold text-foreground">
              Our Journey
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Key milestones in the LinuxOS story
            </p>
          </motion.div>

          <div className="relative mx-auto max-w-4xl">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 h-full w-0.5 bg-border md:left-1/2" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 flex h-4 w-4 items-center justify-center md:left-1/2 md:-translate-x-1/2">
                    <div className="h-4 w-4 rounded-full border-4 border-background bg-[#27AE60]" />
                  </div>

                  {/* Content */}
                  <div className="ml-20 flex-1 md:ml-0">
                    <Card className={index % 2 === 0 ? "md:mr-8" : "md:ml-8"}>
                      <CardContent className="p-6">
                        <div className="mb-2 inline-block rounded-lg bg-[#2C3E50] px-3 py-1 text-sm font-bold text-white">
                          {milestone.year}
                        </div>
                        <h3 className="mb-2 text-xl font-semibold text-foreground">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-center"
          >
            <h2 className="text-balance text-3xl font-bold text-foreground">
              Meet the Team
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              The people behind LinuxOS and our amazing contributors
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full transition-all hover:shadow-lg hover:scale-105">
                  <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                    {/* <img
                      src={
                        typeof member.avatar === "string"
                          ? member.avatar
                          : member.avatar.src
                      }
                      alt={member.name}
                      className="h-24 w-24 rounded-full border-4 border-[#27AE60]/20 object-cover"
                    /> */}
                    <Image
                      src={member.avatar} 
                      alt={member.name}
                      // width={96} 
                      // height={56}
                      className="h-24 w-24 rounded-full border-4 border-[#27AE60]/20 object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {member.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {member.role}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <Card className="mx-auto max-w-2xl border-[#27AE60]">
              <CardContent className="flex flex-col items-center gap-4 p-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#27AE60]/10">
                  <Users className="h-8 w-8 text-[#27AE60]" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">
                  Plus 500+ Contributors
                </h3>
                <p className="text-pretty text-muted-foreground leading-relaxed">
                  LinuxOS is made possible by our amazing community of
                  contributors from around the world. Thank you to everyone who
                  has helped make this project a success!
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { icon: Users, value: "50K+", label: "Active Users" },
              { icon: Code, value: "500+", label: "Contributors" },
              { icon: Globe, value: "150+", label: "Countries" },
              { icon: Heart, value: "100%", label: "Open Source" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#27AE60]/10">
                      <stat.icon className="h-6 w-6 text-[#27AE60]" />
                    </div>
                    <div className="text-3xl font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

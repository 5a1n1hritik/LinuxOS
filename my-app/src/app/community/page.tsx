"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageSquare, Github, Send, Users, Code, Mail } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"

export default function CommunityPage() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const communityLinks = [
    {
      name: "Forum",
      description: "Join discussions, ask questions, and share your experiences with other LinuxOS users",
      icon: MessageSquare,
      link: "https://forum.linuxos.org",
      color: "#2C3E50",
    },
    {
      name: "Discord",
      description: "Real-time chat with the community. Get instant help and connect with fellow users",
      icon: MessageSquare,
      link: "https://discord.gg/linuxos",
      color: "#5865F2",
    },
    {
      name: "Telegram",
      description: "Join our Telegram group for quick updates and casual conversations",
      icon: Send,
      link: "https://t.me/linuxos",
      color: "#0088cc",
    },
    {
      name: "GitHub",
      description: "Contribute to the project, report bugs, and explore the source code",
      icon: Github,
      link: "https://github.com/linuxos",
      color: "#27AE60",
    },
  ]

  const contributionAreas = [
    {
      title: "Code Contributions",
      description: "Help improve LinuxOS by contributing code, fixing bugs, or adding new features",
      icon: Code,
    },
    {
      title: "Documentation",
      description: "Write guides, tutorials, and improve existing documentation",
      icon: MessageSquare,
    },
    {
      title: "Community Support",
      description: "Help other users in forums, chat rooms, and social media",
      icon: Users,
    },
    {
      title: "Testing & Feedback",
      description: "Test new releases, report bugs, and provide valuable feedback",
      icon: Mail,
    },
  ]

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setTimeout(() => {
        setEmail("")
        setIsSubscribed(false)
      }, 3000)
    }
  }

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
            <h1 className="text-balance text-4xl font-bold text-foreground md:text-5xl">Join Our Community</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Connect with thousands of LinuxOS users and contributors worldwide
            </p>
          </motion.div>
        </div>
      </section>

      {/* Community Links */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-center"
          >
            <h2 className="text-balance text-3xl font-bold text-foreground">Connect With Us</h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Choose your preferred platform to join the conversation
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {communityLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full transition-all hover:shadow-lg hover:scale-105">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${link.color}15` }}
                      >
                        <link.icon className="h-6 w-6" style={{ color: link.color }} />
                      </div>
                      <CardTitle className="text-xl">{link.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-sm leading-relaxed">{link.description}</CardDescription>
                    <Button asChild className="w-full bg-[#E67E22] text-white hover:bg-[#D35400]">
                      <a href={link.link} target="_blank" rel="noopener noreferrer">
                        Join {link.name}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Guide */}
      <section className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-center"
          >
            <h2 className="text-balance text-3xl font-bold text-foreground">Contribute to LinuxOS</h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">Help us make LinuxOS better for everyone</p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {contributionAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="flex flex-col gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#27AE60]/10">
                      <area.icon className="h-6 w-6 text-[#27AE60]" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{area.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{area.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 text-center"
          >
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[#27AE60] text-[#27AE60] hover:bg-[#27AE60] hover:text-white bg-transparent"
            >
              <a href="https://github.com/linuxos" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                Fork on GitHub
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl"
          >
            <Card className="border-[#27AE60] shadow-lg">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-[#27AE60]/10">
                  <Mail className="h-8 w-8 text-[#27AE60]" />
                </div>
                <CardTitle className="text-2xl">Stay Updated</CardTitle>
                <CardDescription>
                  Subscribe to our newsletter for the latest news, updates, and community highlights
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubscribe} className="flex flex-col gap-4 sm:flex-row">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    className="bg-[#E67E22] text-white hover:bg-[#D35400] sm:w-auto"
                    disabled={isSubscribed}
                  >
                    {isSubscribed ? "Subscribed!" : "Subscribe"}
                  </Button>
                </form>
                {isSubscribed && (
                  <p className="mt-4 text-center text-sm text-[#27AE60]">
                    Thank you for subscribing! Check your email for confirmation.
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

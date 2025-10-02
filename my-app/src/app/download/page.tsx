"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, HardDrive, FileCheck, BookOpen, Copy, Check } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"

export default function DownloadPage() {
  const [copiedChecksum, setCopiedChecksum] = useState<string | null>(null)

  const downloads = [
    {
      name: "ISO Image",
      description: "Standard installation image for x86_64 systems",
      size: "2.4 GB",
      icon: HardDrive,
    },
    {
      name: "Torrent",
      description: "Download via BitTorrent for faster speeds",
      size: "2.4 GB",
      icon: Download,
    },
    {
      name: "ARM Build",
      description: "For Raspberry Pi and ARM-based devices",
      size: "1.8 GB",
      icon: HardDrive,
    },
  ]

  const checksums = {
    sha256: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2",
    md5: "1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p",
  }

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopiedChecksum(type)
    setTimeout(() => setCopiedChecksum(null), 2000)
  }

  const installSteps = [
    {
      step: 1,
      title: "Download the ISO",
      description: "Choose your preferred download method above and save the ISO file",
    },
    {
      step: 2,
      title: "Create Bootable Media",
      description: "Use tools like Rufus, Etcher, or dd to create a bootable USB drive",
    },
    {
      step: 3,
      title: "Boot from USB",
      description: "Restart your computer and boot from the USB drive (usually F12 or DEL key)",
    },
    {
      step: 4,
      title: "Follow the Installer",
      description: "Our user-friendly installer will guide you through the setup process",
    },
  ]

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
            <h1 className="text-balance text-4xl font-bold text-foreground md:text-5xl">Download LinuxOS</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Get the latest stable release and start your journey
            </p>
          </motion.div>
        </div>
      </section>

      {/* Latest Release */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-[#27AE60] shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">LinuxOS 24.04 LTS</CardTitle>
                    <CardDescription className="mt-2">Released on March 15, 2024 • Long Term Support</CardDescription>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#27AE60]/10">
                    <Download className="h-8 w-8 text-[#27AE60]" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  {downloads.map((download, index) => (
                    <motion.div
                      key={download.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="h-full transition-all hover:shadow-md">
                        <CardContent className="flex flex-col gap-4 p-6">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E67E22]/10">
                              <download.icon className="h-5 w-5 text-[#E67E22]" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{download.name}</h3>
                              <p className="text-xs text-muted-foreground">{download.size}</p>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">{download.description}</p>
                          <Button className="w-full bg-[#E67E22] text-white hover:bg-[#D35400]">
                            <Download className="mr-2 h-4 w-4" />
                            Download
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Checksums */}
      <section className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#27AE60]/10">
                    <FileCheck className="h-6 w-6 text-[#27AE60]" />
                  </div>
                  <div>
                    <CardTitle>Verify Your Download</CardTitle>
                    <CardDescription>Use these checksums to verify the integrity of your download</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">SHA256</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(checksums.sha256, "sha256")}
                      className="h-8"
                    >
                      {copiedChecksum === "sha256" ? (
                        <Check className="h-4 w-4 text-[#27AE60]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <code className="block rounded-lg bg-muted p-3 font-mono text-xs text-muted-foreground break-all">
                    {checksums.sha256}
                  </code>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">MD5</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(checksums.md5, "md5")}
                      className="h-8"
                    >
                      {copiedChecksum === "md5" ? (
                        <Check className="h-4 w-4 text-[#27AE60]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <code className="block rounded-lg bg-muted p-3 font-mono text-xs text-muted-foreground break-all">
                    {checksums.md5}
                  </code>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Installation Guide Preview */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-center"
          >
            <h2 className="text-balance text-3xl font-bold text-foreground">Quick Installation Guide</h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Follow these simple steps to install LinuxOS
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {installSteps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="flex flex-col gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2C3E50] text-xl font-bold text-white">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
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
              <a href="/docs">
                <BookOpen className="mr-2 h-5 w-5" />
                Read Full Installation Guide
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

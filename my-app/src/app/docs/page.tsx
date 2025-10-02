"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookOpen, Download, Code, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("installation");

  const sidebarItems = [
    { id: "installation", label: "Installation", icon: Download },
    { id: "user-guide", label: "User Guide", icon: BookOpen },
    { id: "faq", label: "FAQ", icon: HelpCircle },
    { id: "developer", label: "Developer Guide", icon: Code },
  ];

  const faqs = [
    {
      question: "What are the system requirements?",
      answer:
        "LinuxOS requires a minimum of 2GB RAM, 20GB disk space, and a 64-bit processor. For optimal performance, we recommend 4GB RAM and 40GB disk space.",
    },
    {
      question: "Can I dual boot with Windows?",
      answer:
        "Yes! LinuxOS supports dual booting with Windows. During installation, you can choose to install alongside Windows, and our installer will handle the partitioning automatically.",
    },
    {
      question: "How do I update LinuxOS?",
      answer:
        "Updates are simple. Open the terminal and run &apos;sudo apt update && sudo apt upgrade&apos; or use the graphical Software Updater from the system menu.",
    },
    {
      question: "Is LinuxOS suitable for beginners?",
      answer:
        "LinuxOS is designed with beginners in mind. We provide a user-friendly interface, comprehensive documentation, and an active community ready to help.",
    },
    {
      question: "What desktop environment does LinuxOS use?",
      answer:
        "LinuxOS uses a customized version of GNOME by default, but you can easily install other desktop environments like KDE, XFCE, or Cinnamon.",
    },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "installation":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Installation Guide
              </h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Follow these steps to install LinuxOS on your system.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Prerequisites
              </h3>
              <ul className="list-disc space-y-2 pl-6 text-muted-foreground leading-relaxed">
                <li>A USB drive with at least 4GB capacity</li>
                <li>Downloaded LinuxOS ISO file</li>
                <li>
                  USB creation tool (Rufus for Windows, Etcher for all
                  platforms)
                </li>
                <li>Backup of important data</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Step 1: Create Bootable USB
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Use a tool like Rufus or Etcher to write the ISO to your USB
                drive:
              </p>
              <Card className="bg-muted">
                <CardContent className="p-4">
                  <code className="font-mono text-sm text-foreground">
                    # On Linux, use dd command:
                    <br />
                    sudo dd if=linuxos.iso of=/dev/sdX bs=4M status=progress
                  </code>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Step 2: Boot from USB
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Restart your computer and access the boot menu (usually F12, F2,
                or DEL key). Select your USB drive from the boot options.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Step 3: Run the Installer
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Once booted, you&apos;ll see the LinuxOS live environment. Click
                the &quot;Install LinuxOS&quot; icon on the desktop and follow
                the graphical installer:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-muted-foreground leading-relaxed">
                <li>Select your language and keyboard layout</li>
                <li>
                  Choose installation type (alongside existing OS or erase disk)
                </li>
                <li>Create your user account and password</li>
                <li>
                  Wait for the installation to complete (usually 10-20 minutes)
                </li>
              </ul>
            </div>
          </div>
        );

      case "user-guide":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">User Guide</h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Learn how to use LinuxOS effectively.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Getting Started
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                After installation, you&apos;ll be greeted with the LinuxOS desktop.
                Here are some essential tips:
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Package Management
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                LinuxOS uses APT for package management. Here are common
                commands:
              </p>
              <Card className="bg-muted">
                <CardContent className="space-y-2 p-4">
                  <code className="block font-mono text-sm text-foreground">
                    # Update package list
                    <br />
                    sudo apt update
                  </code>
                  <code className="block font-mono text-sm text-foreground">
                    # Upgrade installed packages
                    <br />
                    sudo apt upgrade
                  </code>
                  <code className="block font-mono text-sm text-foreground">
                    # Install a package
                    <br />
                    sudo apt install package-name
                  </code>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                System Settings
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Access system settings from the top-right menu. You can
                customize appearance, manage users, configure network settings,
                and more.
              </p>
            </div>
          </div>
        );

      case "faq":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Find answers to common questions about LinuxOS.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        );

      case "developer":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Developer Guide
              </h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Resources for developers building on LinuxOS.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Development Tools
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                LinuxOS comes with essential development tools. Install
                additional tools as needed:
              </p>
              <Card className="bg-muted">
                <CardContent className="space-y-2 p-4">
                  <code className="block font-mono text-sm text-foreground">
                    # Install build essentials
                    <br />
                    sudo apt install build-essential
                  </code>
                  <code className="block font-mono text-sm text-foreground">
                    # Install Git
                    <br />
                    sudo apt install git
                  </code>
                  <code className="block font-mono text-sm text-foreground">
                    # Install Node.js and npm
                    <br />
                    sudo apt install nodejs npm
                  </code>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Contributing
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We welcome contributions! Check out our GitHub repository to get
                started. You can contribute code, documentation, translations,
                or report bugs.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Building from Source
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Advanced users can build LinuxOS from source. Visit our GitHub
                repository for detailed instructions and build scripts.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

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
              Documentation
            </h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Everything you need to know about LinuxOS
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-2"
            >
              <h3 className="mb-4 text-sm font-semibold text-muted-foreground">
                Navigation
              </h3>
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${
                    activeSection === item.id
                      ? "bg-[#27AE60] text-white"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </motion.aside>

            {/* Content Area */}
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="min-h-[600px]"
            >
              <Card>
                <CardContent className="p-8">{renderContent()}</CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

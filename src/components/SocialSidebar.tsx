import React from 'react';
import { motion } from 'motion/react';
import { Linkedin, Instagram, Twitter, Github, Mail, MessageCircle } from 'lucide-react';

const SocialSidebar = () => {
  const socials = [
    { icon: <Linkedin size={18} />, href: "https://linkedin.com/in/harshwardhan-259674313", label: "LinkedIn", ariaLabel: "Visit Codecyclon on LinkedIn (opens in a new tab)", isExternal: true },
    { icon: <Instagram size={18} />, href: "https://instagram.com/harshvortex1", label: "Instagram", ariaLabel: "Visit Codecyclon on Instagram (opens in a new tab)", isExternal: true },
    { icon: <Twitter size={18} />, href: "https://x.com/harsh_vortex", label: "Twitter", ariaLabel: "Visit Codecyclon on Twitter / X (opens in a new tab)", isExternal: true },
    { icon: <Github size={18} />, href: "https://github.com/harshvortex", label: "GitHub", ariaLabel: "Visit Codecyclon on GitHub (opens in a new tab)", isExternal: true },
    { icon: <MessageCircle size={18} className="text-[#25D366]" />, href: "https://wa.me/919520535135?text=Hello%20Codecyclon%2C%20I%20would%20like%20to%20discuss%20a%20project.", label: "WhatsApp", ariaLabel: "Chat with Codecyclon on WhatsApp (+91 9520535135)", isExternal: true },
    { icon: <Mail size={18} />, href: "mailto:vinodkumar548930@gmail.com", label: "vinodkumar548930@gmail.com", ariaLabel: "Send an email to Codecyclon at vinodkumar548930@gmail.com", isExternal: false },
  ];

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[100] hidden lg:flex flex-col gap-4" role="region" aria-label="Social media channels">
      {socials.map((social, i) => (
        <motion.a
          key={i}
          href={social.href}
          aria-label={social.ariaLabel}
          target={social.isExternal ? "_blank" : undefined}
          rel={social.isExternal ? "noopener noreferrer" : undefined}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1 + i * 0.1, duration: 0.8 }}
          whileHover={{ x: -8 }}
          className="w-12 h-12 bg-background dark:bg-white/[0.03] border border-border dark:border-white/5 backdrop-blur-xl flex items-center justify-center rounded-xl text-foreground/40 hover:text-primary hover:border-primary/30 transition-all duration-300 group relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {social.icon}
          <span className="absolute right-14 px-3 py-1.5 rounded-lg bg-primary text-background text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap" aria-hidden="true">
            {social.label}
          </span>
        </motion.a>
      ))}
    </div>
  );
};

export default SocialSidebar;

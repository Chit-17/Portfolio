import React from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaGitlab,
  FaMediumM,
  FaStackOverflow,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaKaggle,
} from "react-icons/fa";
import { Mail } from "lucide-react";
import { SocialMediaLinksConfig } from "@/types/portfolio";
import { cn } from "@/lib/utils";

export interface SocialMediaProps {
  links: SocialMediaLinksConfig;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const SocialMedia: React.FC<SocialMediaProps> = ({ links, className, size = "md" }) => {
  if (!links || !links.display) return null;

  const iconSizes = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  const socialItems = [
    {
      name: "GitHub",
      url: links.github,
      icon: <FaGithub />,
      bgHover: "hover:bg-[#24292e] hover:text-white hover:border-[#24292e]",
    },
    {
      name: "LinkedIn",
      url: links.linkedin,
      icon: <FaLinkedinIn />,
      bgHover: "hover:bg-[#0a66c2] hover:text-white hover:border-[#0a66c2]",
    },
    {
      name: "Email",
      url: links.gmail ? `mailto:${links.gmail}` : undefined,
      icon: <Mail className="h-5 w-5" />,
      bgHover: "hover:bg-[#ea4335] hover:text-white hover:border-[#ea4335]",
    },
    {
      name: "GitLab",
      url: links.gitlab,
      icon: <FaGitlab />,
      bgHover: "hover:bg-[#fc6d26] hover:text-white hover:border-[#fc6d26]",
    },
    {
      name: "Medium",
      url: links.medium,
      icon: <FaMediumM />,
      bgHover: "hover:bg-[#000000] hover:text-white hover:border-[#000000]",
    },
    {
      name: "StackOverflow",
      url: links.stackoverflow,
      icon: <FaStackOverflow />,
      bgHover: "hover:bg-[#f48024] hover:text-white hover:border-[#f48024]",
    },
    {
      name: "Facebook",
      url: links.facebook && links.facebook !== "-------" ? links.facebook : undefined,
      icon: <FaFacebookF />,
      bgHover: "hover:bg-[#1877f2] hover:text-white hover:border-[#1877f2]",
    },
    {
      name: "Instagram",
      url: links.instagram,
      icon: <FaInstagram />,
      bgHover: "hover:bg-[#e4405f] hover:text-white hover:border-[#e4405f]",
    },
    {
      name: "Twitter",
      url: links.twitter,
      icon: <FaTwitter />,
      bgHover: "hover:bg-[#1da1f2] hover:text-white hover:border-[#1da1f2]",
    },
    {
      name: "Kaggle",
      url: links.kaggle,
      icon: <FaKaggle />,
      bgHover: "hover:bg-[#20beff] hover:text-white hover:border-[#20beff]",
    },
  ];

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {socialItems
        .filter((item) => item.url && item.url.trim() !== "")
        .map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit Chitrank's ${item.name} profile`}
            className={cn(
              "glass-panel inline-flex items-center justify-center rounded-full border border-[var(--card-border)] text-[#3572EF] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 focus:ring-2 focus:ring-[#3ABEF9] focus:outline-none dark:text-[#3ABEF9]",
              iconSizes[size],
              item.bgHover
            )}
          >
            {item.icon}
          </a>
        ))}
    </div>
  );
};

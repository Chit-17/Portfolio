import React from "react";
import { siteConfig } from "@/config/site";
import { contactInfo, greeting } from "@/config/portfolio";

export const JsonLd: React.FC = () => {
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: greeting.username,
    jobTitle: "Full Stack Developer",
    url: siteConfig.url,
    email: contactInfo.email_address,
    telephone: contactInfo.number,
    sameAs: [siteConfig.author.github, siteConfig.author.linkedin],
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Node.js",
      "Python",
      "Flask",
      "PHP",
      "MySQL",
      "MongoDB",
      "RESTful APIs",
      "Object-Oriented Programming",
      "MVC Architecture",
    ],
    description: greeting.subTitle,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
    />
  );
};

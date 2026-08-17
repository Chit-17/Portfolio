export interface SplashScreenConfig {
  enabled: boolean;
  duration: number;
}

export interface GreetingConfig {
  username: string;
  title: string;
  subTitle: string;
  resumeLink: string;
  location?: string;
  displayGreeting: boolean;
}

export interface SocialMediaLinksConfig {
  github?: string;
  linkedin?: string;
  gmail?: string;
  gitlab?: string;
  facebook?: string;
  medium?: string;
  stackoverflow?: string;
  instagram?: string;
  twitter?: string;
  kaggle?: string;
  display: boolean;
}

export interface SoftwareSkill {
  skillName: string;
  fontAwesomeClassname: string;
}

export interface SkillsSectionConfig {
  title: string;
  subTitle: string;
  skills: string[];
  softwareSkills: SoftwareSkill[];
  display: boolean;
}

export interface School {
  schoolName: string;
  logo: string;
  subHeader: string;
  duration: string;
  desc: string;
  descBullets?: string[];
}

export interface EducationInfoConfig {
  display: boolean;
  schools: School[];
}

export interface TechExperience {
  Stack: string;
  progressPercentage: string;
}

export interface TechStackConfig {
  viewSkillBars: boolean;
  experience: TechExperience[];
  displayCodersrank: boolean;
}

export interface WorkExperienceItem {
  role: string;
  company: string;
  companylogo: string;
  date: string;
  desc: string;
  descBullets?: string[];
}

export interface WorkExperiencesConfig {
  display: boolean;
  experience: WorkExperienceItem[];
}

export interface OpenSourceConfig {
  showGithubProfile: string | boolean;
  display: boolean;
}

export interface ProjectFooterLink {
  name: string;
  url: string;
}

export interface ProjectItem {
  image: string;
  projectName: string;
  projectDesc: string;
  technologies?: string[];
  highlights?: string[];
  footerLink?: ProjectFooterLink[];
}

export interface BigProjectsConfig {
  title: string;
  subtitle: string;
  projects: ProjectItem[];
  display: boolean;
}

export interface AchievementCard {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  footerLink?: ProjectFooterLink[];
}

export interface AchievementSectionConfig {
  title: string;
  subtitle: string;
  achievementsCards: AchievementCard[];
  display: boolean;
}

export interface BlogItem {
  url: string;
  title: string;
  description: string;
}

export interface BlogSectionConfig {
  title: string;
  subtitle: string;
  displayMediumBlogs: string | boolean;
  blogs: BlogItem[];
  display: boolean;
}

export interface TalkItem {
  title: string;
  subtitle: string;
  slides_url?: string;
  event_url?: string;
}

export interface TalkSectionConfig {
  title: string;
  subtitle: string;
  talks: TalkItem[];
  display: boolean;
}

export interface PodcastSectionConfig {
  title: string;
  subtitle: string;
  podcast: string[];
  display: boolean;
}

export interface ResumeSectionConfig {
  title: string;
  subtitle: string;
  display: boolean;
}

export interface ContactInfoConfig {
  title: string;
  subtitle: string;
  number: string;
  email_address: string;
  location?: string;
}

export interface TwitterDetailsConfig {
  userName: string;
  display: boolean;
}

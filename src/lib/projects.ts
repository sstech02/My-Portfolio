import skinstricImg from "@/assets/projects/skinstric_cover.jpg";
import summaristImg from "@/assets/projects/summarist-home.png";
import movieExplorerImg from "@/assets/projects/3593-v2.jpg";
import netflixCloneImg from "@/assets/projects/netflix-logo.png";

export type ProjectCategory = "Apps" | "Clones";

export type Project = {
  name: string;
  tag: ProjectCategory;
  tech: string[];
  blurb: string;
  live: string;
  repo: string;
  image: string;
};

export const projects: Project[] = [
  {
    name: "Skinstric Internship",
    tag: "Apps",
    tech: ["React", "TypeScript", "REST APIs", "CSS", "React Router"],
    blurb:
      "A responsive React and TypeScript app for AI-powered skin analysis with image upload/capture flow, dynamic routing, and optimized component structure.",
    live: "https://beth-skinstric-internship.vercel.app/",
    repo: "https://github.com/momycani/skinstric-internship",
    image: skinstricImg,
  },
  {
    name: "Summarist",
    tag: "Apps",
    tech: ["React", "TypeScript", "Firebase", "CSS", "React Router"],
    blurb:
      "A responsive book-summary platform with authentication, subscription gating, audio playback, Firebase user flows, client-side routing, and reusable components.",
    live: "https://beth-summarist-app.vercel.app/",
    repo: "https://github.com/momycani/summarist-app",
    image: summaristImg,
  },
  {
    name: "Movie Explorer",
    tag: "Apps",
    tech: ["React", "JavaScript", "REST APIs", "CSS"],
    blurb:
      "A React app for discovering and exploring movies using real-time data from external REST APIs with search, dynamic content rendering, and reusable components.",
    live: "https://beth-movie-explorer.vercel.app/",
    repo: "https://github.com/momycani/movie-explorer",
    image: movieExplorerImg,
  },
  {
    name: "Netflix Clone",
    tag: "Clones",
    tech: ["React", "JavaScript", "REST APIs", "CSS"],
    blurb:
      "A responsive React app for browsing, searching, and exploring movies using real-time REST API data with reusable components and dynamic rendering.",
    live: "https://beth-netflix-clone.vercel.app/",
    repo: "https://github.com/momycani/netflix-clone",
    image: netflixCloneImg,
  },
];

export type Profile = {
  name: string;
  headline: string;
  college: string;
  year: string;
  goal: string;
  bio: string;
  skills: string[];
  achievements?: string[];
};
export type Project = {
  id: string;
  title: string;
  description: string;
  url: string;
  tags: string[];
};
export type ChatMessage = { role: "user" | "assistant"; content: string };
export type CareerState = {
  profile: Profile;
  interests: string[];
  discoveryComplete: boolean;
  completedMilestones: string[];
  completedCourses: string[];
  savedOpportunities: string[];
  projects: Project[];
  messages: ChatMessage[];
};
export const initialState: CareerState = {
  profile: {
    name: "Rithesh",
    headline: "Aspiring software engineer",
    college: "ACE Engineering College",
    year: "3rd year · Computer Science",
    goal: "Software Engineer",
    bio: "A curious builder turning ideas into meaningful digital experiences. Exploring full-stack development and AI.",
    skills: ["JavaScript", "React", "Python", "Problem solving"],
    achievements: [],
  },
  interests: [],
  discoveryComplete: false,
  completedMilestones: [],
  completedCourses: [],
  savedOpportunities: [],
  projects: [],
  messages: [],
};
export const milestones = [
  {
    id: "discover",
    title: "Find your direction",
    description:
      "Discover your strengths and choose a career that feels like you.",
    module: "discover",
    duration: "15 min",
    category: "DISCOVER",
  },
  {
    id: "foundations",
    title: "Build strong foundations",
    description: "Get comfortable with programming, Git, and problem solving.",
    module: "learn",
    duration: "2 weeks",
    category: "LEARN",
  },
  {
    id: "project",
    title: "Make something real",
    description: "Build and publish your first portfolio-worthy project.",
    module: "build",
    duration: "3 weeks",
    category: "BUILD",
  },
  {
    id: "identity",
    title: "Tell your story",
    description:
      "Bring your skills and projects together in your professional profile.",
    module: "identity",
    duration: "1 day",
    category: "SHOWCASE",
  },
  {
    id: "opportunity",
    title: "Take your next big step",
    description:
      "Find an internship and start meaningful career conversations.",
    module: "jobs",
    duration: "Your pace",
    category: "LAUNCH",
  },
];

/** Keep milestone IDs stable so progress survives a change in career direction. */
export function getMilestones(goal: string) {
  type Copy = { title: string; description: string };
  const tracks: Record<string, Record<string, Copy>> = {
    "product designer": {
      foundations: {
        title: "Learn the craft of product design",
        description:
          "Explore user research, visual hierarchy, accessibility, and Figma prototyping.",
      },
      project: {
        title: "Design a thoughtful user experience",
        description:
          "Research a real user problem, test a prototype, and document your decisions in a design case study.",
      },
      opportunity: {
        title: "Find your first design opportunity",
        description:
          "Explore product design internships and communities; share your case study and ask for feedback.",
      },
    },
    "data analyst": {
      foundations: {
        title: "Build your analytics toolkit",
        description:
          "Practice spreadsheets, SQL, data cleaning, and clear visual storytelling.",
      },
      project: {
        title: "Turn a dataset into a useful story",
        description:
          "Analyze a public dataset, build a dashboard, and explain your findings and limitations.",
      },
      opportunity: {
        title: "Put your analytical thinking to work",
        description:
          "Explore data analyst internships and competitions; share a clear, reproducible analysis.",
      },
    },
    "product manager": {
      foundations: {
        title: "Learn how good products take shape",
        description:
          "Explore product discovery, prioritization, roadmaps, and meaningful success metrics.",
      },
      project: {
        title: "Shape a product from problem to plan",
        description:
          "Investigate a user problem, write a product brief, and propose a prioritized roadmap with success metrics.",
      },
      opportunity: {
        title: "Start your product management journey",
        description:
          "Explore associate product roles and internships; discuss your product case study with product communities.",
      },
    },
    "software engineer": {
      foundations: {
        title: "Build your software foundations",
        description:
          "Get comfortable with programming, Git, debugging, and problem solving.",
      },
      project: {
        title: "Build and ship working software",
        description:
          "Create a useful application, test it, and publish the code and a working demo for your portfolio.",
      },
      opportunity: {
        title: "Find your first engineering opportunity",
        description:
          "Explore software engineering internships and open source; share your projects and start career conversations.",
      },
    },
  };
  const direction = goal.trim().toLowerCase();
  const copy = Object.prototype.hasOwnProperty.call(tracks, direction)
    ? tracks[direction]
    : tracks["software engineer"];
  return milestones.map(item => ({ ...item, ...copy[item.id] }));
}

export const modules = [
  {
    id: "discover",
    title: "Discover",
    description: "Find what makes you, you.",
    icon: "Compass",
    color: "purple",
    label: "Find your direction",
  },
  {
    id: "roadmap",
    title: "Your Roadmap",
    description: "A clear path. Your pace.",
    icon: "Route",
    color: "blue",
    label: "Map your next move",
  },
  {
    id: "learn",
    title: "Learn & Upskill",
    description: "Small steps. Real skills.",
    icon: "BookOpen",
    color: "orange",
    label: "Build your skill stack",
  },
  {
    id: "build",
    title: "Build & Showcase",
    description: "Don't just learn. Create.",
    icon: "Code2",
    color: "green",
    label: "Make your ideas real",
  },
  {
    id: "opportunities",
    title: "Opportunities",
    description: "Open doors, everywhere.",
    icon: "Trophy",
    color: "yellow",
    label: "Put yourself out there",
  },
  {
    id: "identity",
    title: "Professional Identity",
    description: "Your story, well told.",
    icon: "ContactRound",
    color: "pink",
    label: "Stand out as yourself",
  },
  {
    id: "jobs",
    title: "Internships & Jobs",
    description: "Find your next beginning.",
    icon: "BriefcaseBusiness",
    color: "cyan",
    label: "Turn potential into possibility",
  },
  {
    id: "agent",
    title: "AI Career Agent",
    description: "Your always-on career ally.",
    icon: "Sparkles",
    color: "lime",
    label: "A little guidance goes a long way",
  },
];
export type Navigate = (page: string) => void;
export type CareerProps = {
  state: CareerState;
  update: (patch: Partial<CareerState>) => void;
  navigate: Navigate;
};

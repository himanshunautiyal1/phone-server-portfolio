import { NextResponse } from "next/server";

// Sample project data (in real app, this would come from database)
const projects = [
  {
    id: 1,
    title: "Phone Server Project",
    description: "Self-hosted Next.js server on Android",
    tech: ["Node.js", "Next.js", "Linux"],
    github: "https://github.com/yourusername/phone-server",
  },
  {
    id: 2,
    title: "Full Stack App",
    description: "MERN stack application",
    tech: ["MongoDB", "Express", "React", "Node"],
    github: "https://github.com/yourusername/mern-app",
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    test: "to check if it changed",
    data: projects,
  });
}

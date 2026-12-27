import type { Metadata } from "next";
import { SkillsExplorer } from "./SkillsExplorer";

export const metadata: Metadata = {
  title: "Skills Explorer | Rithishwaran",
  description: "Explore the technologies, tools, and engineering concepts used across Rithishwaran's projects.",
};

export default function SkillsPage() {
  return <SkillsExplorer />;
}

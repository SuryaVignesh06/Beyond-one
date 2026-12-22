import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICE_INTEREST_OPTIONS } from "@/lib/enquiry-schema";
import styles from "./ProjectPlanner.module.css";

export function ProjectPlanner({
  buttonLabel,
  align = "center",
  tone = "light",
}: {
  buttonLabel: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  return (
    <form
      className={`${styles.planner} ${align === "left" ? styles.alignLeft : ""} ${tone === "light" ? styles.light : ""}`}
      action={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/contact"}
      method="get"
    >
      <label htmlFor="project-interest">What are you planning for?</label>
      <div>
        <span>
          <select id="project-interest" name="service" defaultValue="not-sure">
            {SERVICE_INTEREST_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {value === "combined" ? "A full launch" : label}
              </option>
            ))}
          </select>
          <ChevronDown size={18} aria-hidden />
        </span>
        <Button type="submit" variant={tone === "dark" ? "on-dark" : "primary"}>
          {buttonLabel}
          <ArrowUpRight size={18} aria-hidden />
        </Button>
      </div>
    </form>
  );
}

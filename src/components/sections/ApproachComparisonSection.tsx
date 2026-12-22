import { Check, Minus, Star, X } from "lucide-react";
import { comparison } from "@/content/partnership";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";
import styles from "./ApproachComparisonSection.module.css";

const models = ["Beyond One", "Hiring Employees", "Other Agencies"];

export function ApproachComparisonSection() {
  return (
    <section
      className={styles.section}
      id="comparison"
      aria-labelledby="comparison-heading"
    >
      {/* Subtle drifting ambient geometric texture inside flanking whitespace */}
      <div className={styles.ambient} aria-hidden="true">
        <i className={styles.orbLeft} />
        <i className={styles.orbRight} />
      </div>

      <div className={styles.inner}>
        <div className={styles.header}>
          <Heading id="comparison-heading">How do the options compare?</Heading>
          <p className="type-lead">
            Compare working with one studio, building an in-house team and
            bringing in individual specialists.
          </p>
        </div>

        <Reveal className={styles.tableWrap}>
          <table className={styles.table} aria-labelledby="comparison-heading">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Project needs</span>
                </th>
                {models.map((name, idx) => (
                  <th key={name} scope="col">
                    {idx === 0 ? (
                      <span className={styles.brandHead}>
                        <Star size={16} strokeWidth={1.7} aria-hidden />
                        {name}
                      </span>
                    ) : (
                      name
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map(([stage, ...cells]) => (
                <tr key={stage}>
                  <th scope="row">{stage}</th>
                  {cells.map((cell, i) => (
                    <td key={models[i]}>
                      <span aria-hidden>{models[i]}</span>
                      <div>
                        {i === 0 || (i === 1 && stage === "Support") ? (
                          <Check className={styles.tick} size={18} aria-hidden />
                        ) : i === 2 ||
                          (i === 1 &&
                            ["Cost", "Turnaround", "Flexibility"].includes(
                              stage,
                            )) ? (
                          <X className={styles.split} size={16} aria-hidden />
                        ) : (
                          <Minus size={16} aria-hidden />
                        )}
                        {cell}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <div className={styles.actionRow}>
          <TextLink href="#planning">Find a starting point</TextLink>
        </div>
      </div>
    </section>
  );
}

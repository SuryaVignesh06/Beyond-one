"use client";

import { useState } from "react";
import { Check, CalendarDays, FolderOpen, MessageCircle } from "lucide-react";
import { processSteps } from "@/content/studio";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";
import Image from "@/components/ui/SiteImage";
import styles from "./ProcessStepsSection.module.css";

function StudioScene({ index }: { index: number }) {
  return (
    <div className={styles.scene} data-phase={index} aria-hidden>
      {index === 0 ? (
        <>
          <div className={styles.chat}>
            <span>We’re launching a new product.</span>
            <span>Who’s it for?</span>
            <span>People who love the outdoors.</span>
          </div>
          <div className={styles.sheet}>
            <b>
              <CalendarDays />
              Discovery call
            </b>
            <span>
              <Check />
              Audience and goals
            </span>
            <span>
              <Check />
              Launch date
            </span>
          </div>
        </>
      ) : index === 1 ? (
        <>
          <div className={styles.sheet}>
            <b>
              Project plan{" "}
              <i>
                <em />
                <em />
                <em />
              </i>
            </b>
            {[
              "Creative direction",
              "Scope and costs",
              "Review dates",
              "Your sign-off",
            ].map((task) => (
              <span key={task}>
                <Check />
                {task}
              </span>
            ))}
          </div>
          <div className={styles.chart}>
            <b>Roadmap</b>
            {["Design", "Build", "Launch"].map((label) => (
              <span key={label}>
                {label}
                <i />
              </span>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className={styles.campaign}>
            <Image
              alt=""
              src="/editorial/digital-marketing.webp"
              width={1020}
              height={508}
              sizes="(max-width:767px) 86vw, 400px"
            />
            <div>
              <strong>Aa</strong>
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className={styles.sheet}>
            <b>
              <FolderOpen />
              Launch files
            </b>
            <span>
              <Check />
              Brand guidelines
            </span>
            <span>
              <Check />
              Campaign artwork
            </span>
          </div>
        </>
      )}
      <div className={styles.outcome}>
        {index === 0 ? <MessageCircle /> : <Check />}
        {processSteps[index].output}
      </div>
    </div>
  );
}

export function ProcessStepsSection() {
  const [index, setIndex] = useState(0);
  return (
    <section
      className={"studio-rails " + styles.process}
      id="process"
      aria-labelledby="process-heading"
    >
      <div className="studio-intro">
        <Heading id="process-heading">
          How to get started with Beyond One
        </Heading>
        <p className="type-lead">
          You can start with a rough idea. Here’s how we turn it into a plan and
          bring it to life.
        </p>
      </div>
      <Reveal className={styles.flow}>
        <div className={styles.preview}>
          <StudioScene key={index} index={index} />
        </div>
        <ol>
          {processSteps.map((step, i) => (
            <li key={step.number}>
              <button
                type="button"
                aria-pressed={index === i}
                aria-describedby={"process-detail-" + i}
                aria-controls={"process-detail-" + i}
                onPointerMove={(event) => {
                  if (event.pointerType === "mouse" && index !== i) setIndex(i);
                }}
                onFocus={() => setIndex(i)}
                onClick={() => setIndex(i)}
              >
                <span className="type-card">Step {i + 1}</span>
              </button>
              <div className={styles.detail} id={"process-detail-" + i}>
                <strong>{step.title}</strong>
                <span>{step.description}</span>
                <span className="sr-only">You receive {step.output}.</span>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
      <TextLink href="#planning">Plan your project</TextLink>
    </section>
  );
}

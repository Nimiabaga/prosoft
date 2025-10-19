"use client";
import React from "react";
import styles from "./Hero.module.css";

type HeroProps = {
  /** Path under /public, e.g. "/assets/hero-clean.jpg" */
  image?: string;
  /** Optional: override the three title lines */
  title?: [string, string, string];
  /** Optional: override the lead paragraph */
  lead?: string;
};

export default function Hero({
  image = "/assets/hero-tech.jpg",
  title = ["Driving", "Digital", "Transformation"],
  lead = "We have built a strong reputation over the years for delivering innovative IT and digital solutions to both private and public sector organizations.",
}: HeroProps) {
  return (
    <section id="home" className={styles.hero}
      style={{ ["--hero" as any]: `url('${image}')` }}
    >
      {/* left red wedge */}
      <div className={styles.wedge} />

      {/* right image */}
      <div
        className={styles.image}
        style={{ backgroundImage: `linear-gradient(90deg, transparent 0 12%, var(--overlay) 60% 100%), url('${image}')` }}
      />

      <div className={`max-w-7xl mx-auto px-6 ${styles.pad}`}>
        <h1 className={styles.headline}>
          <span className="block">{title[0]}</span>
          <span className="block">{title[1]}</span>
          <span className="block">{title[2]}</span>
        </h1>
        <p className={styles.lead}>{lead}</p>
      </div>
    </section>
  );
}

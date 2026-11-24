"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { partners } from "@/config/partners";
import styles from "./Partners.module.css";

const AUTOPLAY_MS = 1000;

export default function Partners() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState(true);
  const [paused, setPaused] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    setScrollable(el.scrollWidth > el.clientWidth + 1);

    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) {
      setActive(partners.length - 1);
      return;
    }

    let best = 0;
    let min = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs((child as HTMLElement).offsetLeft - el.scrollLeft);
      if (d < min) {
        min = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({ left: item.offsetLeft, behavior: "smooth" });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  // автопрокрутка
  useEffect(() => {
    if (paused || !scrollable) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setTimeout(() => {
      const el = trackRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      goTo(atEnd ? 0 : active + 1);
    }, AUTOPLAY_MS);

    return () => clearTimeout(id);
  }, [active, paused, scrollable, goTo]);

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>Partners</h2>

        <ul
          className={styles.track}
          ref={trackRef}
          onScroll={update}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          {partners.map((p) => {
            const img = (
              <Image src={p.logo} alt={p.name} width={240} height={120} loading="eager" />
            );
            return (
              <li key={p.id} className={styles.item}>
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {img}
                  </a>
                ) : (
                  img
                )}
              </li>
            );
          })}
        </ul>

        {scrollable && (
          <div className={styles.dots}>
            {partners.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
                onClick={() => goTo(i)}
                aria-label={p.name}
                aria-current={i === active}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

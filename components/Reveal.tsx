"use client";

import { createElement, useCallback, useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in ms. */
  delay?: number;
  as?: "div" | "li" | "article" | "section";
};

/**
 * Progressive scroll-reveal. Content is visible by default (SSR / no-JS);
 * once mounted we apply the hidden state and reveal on intersection.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: Props) {
  const nodeRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const setRef = useCallback((node: HTMLElement | null) => {
    nodeRef.current = node;
    if (observerRef.current && node) observerRef.current.observe(node);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;
    setEnabled(true);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    observerRef.current = observer;
    if (nodeRef.current) observer.observe(nodeRef.current);

    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref: setRef,
      className: `${enabled ? "reveal" : ""} ${
        visible ? "is-visible" : ""
      } ${className}`.trim(),
      style: enabled ? { transitionDelay: `${delay}ms` } : undefined,
    },
    children,
  );
}

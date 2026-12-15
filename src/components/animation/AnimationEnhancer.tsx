"use client";

import { useEffect } from "react";

export function AnimationEnhancer() {
  useEffect(() => {
    document.documentElement.classList.add("animations-ready");
    return () => document.documentElement.classList.remove("animations-ready");
  }, []);

  return null;
}

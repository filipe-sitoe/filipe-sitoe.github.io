"use client";

import { useEffect } from "react";

export function PageStart() {
  useEffect(() => window.startPage?.(), []);

  return null;
}

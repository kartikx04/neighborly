"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ThemeProvider(props: any) {
  return <NextThemesProvider {...props} />;
}

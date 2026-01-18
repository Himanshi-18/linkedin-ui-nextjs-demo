"use client";

import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import React from "react";

const theme = createTheme(); // DEFAULT theme only

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
import React from "react";
import { ThemeProvider } from "styled-components/native";
import theme from "./src/theme";
import { Routes } from "./src/navigation";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Routes />
    </ThemeProvider>
  );
}

"use client";

// 1. external libraries
import { QueryClientProvider } from "@tanstack/react-query";

// 6. utils / lib
import { queryClient } from "@/lib/queryClient";

export default function Providers({ children }) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

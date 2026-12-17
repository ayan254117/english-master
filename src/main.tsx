import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./theme.css";
import appIcon from "./icon";

// App icon/favicon: মালিকের দেওয়া Ayan English Master icon-টাই
for (const rel of ["icon", "apple-touch-icon"]) {
  const link = document.createElement("link");
  link.rel = rel;
  link.type = "image/png";
  link.href = appIcon;
  document.head.appendChild(link);
}

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, staleTime: 0 } },
});

const rootEl = document.querySelector<HTMLElement>("[data-app-root]");
if (!rootEl) {
  throw new Error("missing app root element");
}

createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <div className="hatch-space-root" data-hatch-space-root>
        <App />
      </div>
    </QueryClientProvider>
  </StrictMode>,
);

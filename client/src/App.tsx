import { useEffect, useRef } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Router, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Applications from "./pages/Applications";
import { QuoteProvider } from "@/components/QuoteProvider";
import {
  Nest600Page,
  ProductPage,
  SolarStationsPage,
} from "./pages/ProductPages";
import {
  FuturePlansPage,
  MobilityPage,
  AviationPage,
} from "./pages/FuturePages";
import { Nest1200Page, Nest3600Page } from "./pages/NestPages";
import NotFound from "@/pages/NotFound";
import { assets } from "@/lib/assets";
import "./pages/InnerPages.css";
import "./pages/NatureScenes.css";

const titles: Record<string, string> = {
  "/": "Power moves with you",
  "/applications": "Portable power applications",
  "/gep-nest-600": "GEP Nest 600",
  "/future-plans": "Future plans",
  "/e-bike-and-scooter-sharing": "E-bike and scooter sharing",
  "/gep-nest-3600": "GEP Nest 3600",
  "/gep-nest-1200": "GEP Nest 1200",
  "/hybrid-contra-rotating-propeller-enigne":
    "Hybrid contra-rotating propeller engine",
  "/about-us": "About us",
  "/contact": "Contact us",
  "/product/gep-nest-600": "GEP Nest 600 — Product",
  "/product-category/solar-power-stations": "Solar power stations",
};

function RouteEffects() {
  const [location, setLocation] = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (location !== "/" && location.endsWith("/")) {
      setLocation(location.slice(0, -1), { replace: true });
      return;
    }
    document.title = `${titles[location] || "Page not found"} — GEP Innovation`;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (first.current) {
      first.current = false;
      return;
    }
    const frame = requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>("h1");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [location, setLocation]);
  return null;
}

export default function App() {
  // Empty when deployed at the domain root. Wouter strips this prefix before
  // matching routes, which keeps sub-path deployments working.
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, "");

  return (
    <Router base={basePath || undefined}>
      <ErrorBoundary>
        <ThemeProvider defaultTheme="light">
          <TooltipProvider>
            <QuoteProvider>
              <RouteEffects />
              <a className="skip-link" href="#main-content">
                Skip to content
              </a>
              <SiteHeader logo={assets.logo} />
              <Switch>
                <Route path="/" component={Home} />
                <Route path="/gep-nest-600" component={Nest600Page} />
                <Route path="/applications" component={Applications} />
                <Route path="/future-plans" component={FuturePlansPage} />
                <Route
                  path="/e-bike-and-scooter-sharing"
                  component={MobilityPage}
                />
                <Route path="/gep-nest-1200" component={Nest1200Page} />
                <Route path="/gep-nest-3600" component={Nest3600Page} />
                <Route
                  path="/hybrid-contra-rotating-propeller-enigne"
                  component={AviationPage}
                />
                <Route path="/about-us" component={About} />
                <Route path="/contact" component={Contact} />
                <Route path="/product/gep-nest-600" component={ProductPage} />
                <Route
                  path="/product-category/solar-power-stations"
                  component={SolarStationsPage}
                />
                <Route component={NotFound} />
              </Switch>
              <SiteFooter />
            </QuoteProvider>
          </TooltipProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </Router>
  );
}

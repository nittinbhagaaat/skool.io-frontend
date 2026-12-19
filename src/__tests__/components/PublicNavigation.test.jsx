import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import LargeHeader from "@/components/public/navigation/header/LargeHeader";
import PublicLayout from "@/layouts/public/PublicLayout";
import { HomePage } from "@/pages/public/HomePage";
import { AboutPage } from "@/pages/public/AboutPage";
import { FeatureDetailPage } from "@/pages/public/FeatureDetailPage";
import { FeaturesPage } from "@/pages/public/FeaturesPage";
import PublicPageHero from "@/components/public/PublicPageHero";

const { scrollToSpy, destroySpy, constructorSpy } = vi.hoisted(() => ({
  scrollToSpy: vi.fn(),
  destroySpy: vi.fn(),
  constructorSpy: vi.fn(),
}));

vi.mock("locomotive-scroll", () => ({
  default: class MockLocomotiveScroll {
    constructor(options) {
      constructorSpy(options);
    }
    scrollTo = scrollToSpy;
    destroy = destroySpy;
  },
}));

describe("Public Header Navigation & Detail Routing", () => {
  beforeEach(() => {
    localStorage.clear();
    window.scrollTo = () => {};
  });

  it("keeps active nav item white and avoids focus:text-accent-foreground black text override on click", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <LargeHeader />
        <Routes>
          <Route path="/" element={<div>Home</div>} />
          <Route path="/features" element={<div>Features</div>} />
          <Route path="/about" element={<div>About</div>} />
          <Route path="/contact" element={<div>Contact</div>} />
        </Routes>
      </MemoryRouter>
    );

    const featuresLink = screen.getByRole("link", { name: /^features$/i });
    expect(featuresLink.className).not.toContain("focus:text-accent-foreground");
    expect(featuresLink).not.toHaveAttribute("aria-current", "page");

    // Simulate click + focus staying on the clicked nav item
    featuresLink.focus();
    fireEvent.click(featuresLink);

    expect(featuresLink).toHaveAttribute("aria-current", "page");
    expect(featuresLink.className).toContain("text-white");
    expect(featuresLink.className).toContain("focus:text-white");
    expect(featuresLink.className).not.toContain("text-accent-foreground");
  });

  it("marks Features active when viewing a nested feature detail slug", () => {
    render(
      <MemoryRouter initialEntries={["/features/dashboards"]}>
        <LargeHeader />
        <Routes>
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/features/:slug" element={<FeatureDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    const nav = screen.getByRole("navigation", { name: /main navigation/i });
    const featuresLink = within(nav).getByRole("link", { name: /^features$/i });
    expect(featuresLink).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("heading", { level: 1, name: /smart dashboards/i })).toBeInTheDocument();
  });

  it("renders Module Not Found fallback cleanly without navigating during render", () => {
    render(
      <MemoryRouter initialEntries={["/features/non-existent-module"]}>
        <Routes>
          <Route path="/features" element={<div>Features Index</div>} />
          <Route path="/features/:slug" element={<FeatureDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/module not found/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /back to all modules/i }));
    expect(screen.getByText("Features Index")).toBeInTheDocument();
  });

  it("initializes LocomotiveScroll in PublicLayout and cleans up cleanly on navigation/unmount", () => {
    constructorSpy.mockClear();
    scrollToSpy.mockClear();
    destroySpy.mockClear();

    const prevIntersectionObserver = globalThis.IntersectionObserver;
    globalThis.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };

    try {
      const { unmount } = render(
        <MemoryRouter initialEntries={["/"]}>
          <Routes>
            <Route path="/" element={<PublicLayout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
            </Route>
          </Routes>
        </MemoryRouter>
      );

      expect(constructorSpy).toHaveBeenCalledTimes(1);
      expect(scrollToSpy).toHaveBeenCalledWith(0, { immediate: true });
      expect(screen.getByText(/run every campus workflow/i)).toBeInTheDocument();

      const nav = screen.getByRole("navigation", { name: /main navigation/i });
      fireEvent.click(within(nav).getByRole("link", { name: /^about$/i }));

      expect(destroySpy).toHaveBeenCalledTimes(1);
      expect(constructorSpy).toHaveBeenCalledTimes(2);
      expect(screen.getByText(/empowering schools through/i)).toBeInTheDocument();

      unmount();
      expect(destroySpy).toHaveBeenCalledTimes(2);
    } finally {
      globalThis.IntersectionObserver = prevIntersectionObserver;
    }
  });

  it("illuminates the hero grid overlay with smooth trailing delay and fades out on mouseleave", () => {
    let nextRafId = 1;
    const rafCallbacks = new Map();
    const rafStub = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((cb) => {
        const id = nextRafId++;
        rafCallbacks.set(id, cb);
        return id;
      });
    const cancelRafStub = vi
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation((id) => {
        rafCallbacks.delete(id);
      });

    try {
      const { container } = render(
        <PublicPageHero badge="Features" title="Test Hero" />
      );
      const section = container.querySelector("section");
      const overlay = screen.getByTestId("interactive-grid-overlay");

      vi.spyOn(section, "getBoundingClientRect").mockReturnValue({
        left: 100,
        top: 50,
        width: 800,
        height: 400,
        right: 900,
        bottom: 450,
      });

      expect(overlay.style.getPropertyValue("--grid-glow-opacity")).toBe("0");

      // Initial entry illuminates directly at entry coordinates
      fireEvent.mouseMove(section, { clientX: 250, clientY: 170 });
      expect(overlay.style.getPropertyValue("--grid-x")).toBe("150px");
      expect(overlay.style.getPropertyValue("--grid-y")).toBe("120px");
      expect(overlay.style.getPropertyValue("--grid-glow-opacity")).toBe("1");

      // Subsequent cursor movement trails smoothly over animation frames
      fireEvent.mouseMove(section, { clientX: 450, clientY: 270 });
      const pending = Array.from(rafCallbacks.entries());
      expect(pending.length).toBe(1);
      const [firstId, firstCb] = pending[0];
      rafCallbacks.delete(firstId);
      firstCb(16);

      const midX = parseFloat(overlay.style.getPropertyValue("--grid-x"));
      const midY = parseFloat(overlay.style.getPropertyValue("--grid-y"));
      expect(midX).toBeGreaterThan(150);
      expect(midX).toBeLessThan(350);
      expect(midY).toBeGreaterThan(120);
      expect(midY).toBeLessThan(220);

      fireEvent.mouseLeave(section);
      expect(overlay.style.getPropertyValue("--grid-glow-opacity")).toBe("0");
    } finally {
      rafStub.mockRestore();
      cancelRafStub.mockRestore();
    }
  });
});

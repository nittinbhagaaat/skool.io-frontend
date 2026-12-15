import { describe, it, expect, vi, beforeEach } from "vitest";

const driveMock = vi.fn();
const destroyMock = vi.fn();
let lastDriverConfig = null;

vi.mock("driver.js", () => ({
  driver: vi.fn((config) => {
    lastDriverConfig = config;
    return {
      drive: driveMock,
      destroy: destroyMock,
    };
  }),
}));

import {
  startDashboardTour,
  hasCompletedDashboardTour,
  markDashboardTourCompleted,
  getDashboardTourStorageKey,
} from "@/utils/dashboardTour";

describe("dashboardTour utility (Driver.js)", () => {
  beforeEach(() => {
    driveMock.mockClear();
    destroyMock.mockClear();
    lastDriverConfig = null;
  });

  it("never triggers or tracks a tour for SUPER_ADMIN", () => {
    expect(hasCompletedDashboardTour("SUPER_ADMIN")).toBe(true);
    const instance = startDashboardTour({ role: "SUPER_ADMIN", force: true });
    expect(instance).toBeNull();
    expect(driveMock).not.toHaveBeenCalled();
  });

  it("maps OPERATOR and SCHOOL to admin tour and triggers Driver.js on first visit", () => {
    expect(getDashboardTourStorageKey("OPERATOR")).toBe("karvidya_dashboard_tour_admin");
    expect(hasCompletedDashboardTour("SCHOOL")).toBe(false);

    const instance = startDashboardTour({ role: "SCHOOL" });
    expect(instance).not.toBeNull();
    expect(driveMock).toHaveBeenCalledTimes(1);
    expect(lastDriverConfig.steps.length).toBeGreaterThanOrEqual(1);
    expect(lastDriverConfig.steps[0].popover.title).toMatch(/School Dashboard/i);
  });

  it("skips auto-start after completion unless force=true is passed", () => {
    markDashboardTourCompleted("TEACHER");
    expect(hasCompletedDashboardTour("TEACHER")).toBe(true);

    expect(startDashboardTour({ role: "TEACHER" })).toBeNull();
    expect(driveMock).not.toHaveBeenCalled();

    startDashboardTour({ role: "TEACHER", force: true });
    expect(driveMock).toHaveBeenCalledTimes(1);
    expect(lastDriverConfig.steps[0].popover.title).toMatch(/Teacher Portal/i);
  });

  it("marks role tour completed when popover is destroyed", () => {
    startDashboardTour({ role: "STUDENT" });
    expect(hasCompletedDashboardTour("STUDENT")).toBe(false);
    lastDriverConfig.onDestroyed();
    expect(hasCompletedDashboardTour("STUDENT")).toBe(true);
  });
});

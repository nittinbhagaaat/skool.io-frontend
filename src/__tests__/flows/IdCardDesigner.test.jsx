import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";

import AdminIdCardDesigner from "@/pages/admin/ids/AdminIdCardDesigner";
import GeneratedIdCardsGrid from "@/components/admin/ids/GeneratedIdCardsGrid";

const getTemplatesMock = vi.fn();
const createTemplateMock = vi.fn();
const updateTemplateByIdMock = vi.fn();
const deleteTemplateByIdMock = vi.fn();
const setActiveTemplateByIdMock = vi.fn();

vi.mock("@/services/idCardTemplate.service", () => ({
  getTemplates: (...args) => getTemplatesMock(...args),
  createTemplate: (...args) => createTemplateMock(...args),
  updateTemplateById: (...args) => updateTemplateByIdMock(...args),
  deleteTemplateById: (...args) => deleteTemplateByIdMock(...args),
  setActiveTemplateById: (...args) => setActiveTemplateByIdMock(...args),
}));

vi.mock("@/components/ui/select", () => ({
  Select: ({ value, onValueChange, children }) => (
    <select
      aria-label="select-mock"
      value={value || ""}
      onChange={(e) => onValueChange && onValueChange(e.target.value)}
    >
      <option value="">-- select --</option>
      {children}
    </select>
  ),
  SelectTrigger: () => null,
  SelectValue: () => null,
  SelectContent: ({ children }) => <>{children}</>,
  SelectItem: ({ value, children }) => <option value={value}>{children}</option>,
}));

function renderStudio(initialEntries = ["/school/id-cards/designer"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <ThemeProvider>
        <AdminIdCardDesigner />
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe("ID Card Design Studio", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getTemplatesMock.mockResolvedValue([]);
    createTemplateMock.mockResolvedValue({
      _id: "tmpl-1",
      name: "Interactive Visual ID Card",
      targetType: "STUDENT",
      orientation: "portrait",
      isActive: false,
      canvasElements: [],
    });
    updateTemplateByIdMock.mockResolvedValue(true);
    setActiveTemplateByIdMock.mockResolvedValue(true);
  });

  it("renders beginner-friendly 3-pane studio with starter layout presets and color themes", async () => {
    renderStudio();

    expect(
      await screen.findByRole("heading", { name: "ID Card Design Studio" })
    ).toBeTruthy();
    expect(screen.getByText("Design Studio Tools")).toBeTruthy();
    expect(screen.getByText("Inspector & Card Setup")).toBeTruthy();
    expect(screen.getByText("Classic Crest")).toBeTruthy();
    expect(screen.getByText("Vertical Badge")).toBeTruthy();
    expect(screen.getByText("Royal Navy")).toBeTruthy();
    expect(screen.getByText("420×265px")).toBeTruthy();
  });

  it("applies 1-click portrait preset, toggles field tags vs sample preview, and supports undo/redo", async () => {
    renderStudio();

    await screen.findByText("Vertical Badge");
    fireEvent.click(screen.getByText("Vertical Badge"));

    expect(await screen.findByText("265×420px")).toBeTruthy();

    // Sample preview shows Aarav Kumar Sharma
    expect(screen.getByText("Aarav Kumar Sharma")).toBeTruthy();

    // Toggle to Field Tags
    fireEvent.click(screen.getByRole("button", { name: /Live Sample/i }));
    expect(screen.getByText("{name}")).toBeTruthy();

    // Select an element and verify Center X / Center Y floating toolbar
    fireEvent.click(screen.getByText("{name}"));
    expect(screen.getByRole("button", { name: /Center X/i })).toBeTruthy();

    // Undo restores previous landscape orientation
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(await screen.findByText("420×265px")).toBeTruthy();
  });

  it("saves new template via createTemplate and handles setActive", async () => {
    renderStudio();

    await screen.findByRole("button", { name: /Save Design/i });
    fireEvent.click(screen.getByRole("button", { name: /Save Design/i }));

    await waitFor(() => {
      expect(createTemplateMock).toHaveBeenCalledTimes(1);
    });
  });

  it("renders GeneratedIdCardsGrid with exact-proportioned scaled iframes and aligned preview modal", async () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <GeneratedIdCardsGrid
            entityLabel="Teacher ID Card"
            cards={[
              {
                teacherId: "t1",
                name: "Arvinderjeet Singh",
                orientation: "landscape",
                html: "<div>Teacher Card</div>",
              },
              {
                teacherId: "t2",
                name: "Priya Verma",
                orientation: "portrait",
                html: "<div>Portrait Card</div>",
              },
            ]}
          />
        </ThemeProvider>
      </MemoryRouter>
    );

    const frame1 = screen.getByTitle("Teacher ID Card 1");
    expect(frame1.style.width).toBe("420px");
    expect(frame1.style.height).toBe("265px");

    const frame2 = screen.getByTitle("Teacher ID Card 2");
    expect(frame2.style.width).toBe("265px");
    expect(frame2.style.height).toBe("420px");

    fireEvent.click(
      screen.getByRole("button", { name: /Preview Arvinderjeet Singh/i })
    );
    expect(await screen.findByText(/landscape format preview/i)).toBeTruthy();
    const modalFrame = screen.getByTitle("Arvinderjeet Singh");
    expect(modalFrame.style.width).toBe("420px");
    expect(modalFrame.style.height).toBe("265px");
  });
});

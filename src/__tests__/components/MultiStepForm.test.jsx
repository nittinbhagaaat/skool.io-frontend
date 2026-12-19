import { describe, it, expect, vi } from "vitest";
import { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MultiStepForm from "@/components/common/MultiStepForm";

describe("MultiStepForm component", () => {
  it("renders consistent fixed-height body across all steps and completes submission", () => {
    const onSubmit = vi.fn();

    function TestWizard() {
      const [name, setName] = useState("");
      const [email, setEmail] = useState("");

      return (
        <MultiStepForm
          onSubmit={onSubmit}
          submitLabel="Submit User"
          steps={[
            {
              id: "step-1",
              title: "Personal Info",
              shortTitle: "Personal",
              validate: () => (name.trim() ? true : "Name is required."),
              content: (
                <input
                  aria-label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              ),
            },
            {
              id: "step-2",
              title: "Contact Info",
              shortTitle: "Contact",
              validate: () => (email.trim() ? true : "Email is required."),
              content: (
                <input
                  aria-label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              ),
            },
            {
              id: "step-3",
              title: "Review",
              shortTitle: "Review",
              content: <div data-testid="review-name">{name}</div>,
            },
          ]}
        />
      );
    }

    render(<TestWizard />);

    // Step 1 shows fixed-height body container and progress
    const bodyStep1 = screen.getByTestId("multistep-body");
    const step1Class = bodyStep1.className;
    expect(step1Class).toContain("overflow-y-auto");
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();

    // Validation blocks Next when required field is empty and renders error inside fixed-height body
    fireEvent.click(screen.getByRole("button", { name: /next/i }));
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Name is required.");
    expect(bodyStep1).toContainElement(alert);
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();

    // Error alert can be dismissed cleanly without advancing
    fireEvent.click(screen.getByRole("button", { name: /dismiss error/i }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    // Fill name and advance to Step 2
    fireEvent.change(screen.getByLabelText("Full Name"), {
      target: { value: "Aarav Sharma" },
    });
    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();
    expect(screen.getByTestId("multistep-body").className).toBe(step1Class);

    // Go back and verify state is preserved
    fireEvent.click(screen.getByRole("button", { name: /previous/i }));
    expect(screen.getByDisplayValue("Aarav Sharma")).toBeInTheDocument();

    // Advance cleanly to Step 3 and submit
    fireEvent.click(screen.getByRole("button", { name: /next/i }));
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "aarav@school.edu" },
    });
    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    expect(screen.getByText("Step 3 of 3")).toBeInTheDocument();
    expect(screen.getByTestId("multistep-body").className).toBe(step1Class);
    expect(screen.getByTestId("review-name")).toHaveTextContent("Aarav Sharma");

    fireEvent.click(screen.getByRole("button", { name: /submit user/i }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("supports free step navigation in edit mode and custom modal height", () => {
    const onReset = vi.fn();

    render(
      <MultiStepForm
        allowFreeNavigation
        bodyHeightClass="h-[380px]"
        onReset={onReset}
        steps={[
          { id: "s1", title: "Step One", content: <div>Content One</div> },
          { id: "s2", title: "Step Two", content: <div>Content Two</div> },
        ]}
      />
    );

    expect(screen.getByTestId("multistep-body").className).toContain("h-[380px]");
    expect(screen.getByText("Content One")).toBeInTheDocument();

    // Jump directly to Step Two pill
    fireEvent.click(screen.getByRole("button", { name: /step two/i }));
    expect(screen.getByText("Content Two")).toBeInTheDocument();
    expect(screen.getByText("Step 2 of 2")).toBeInTheDocument();

    // Reset returns to Step 1 and invokes callback
    fireEvent.click(screen.getByTitle("Reset form"));
    expect(onReset).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Step 1 of 2")).toBeInTheDocument();
    expect(screen.getByText("Content One")).toBeInTheDocument();
  });

  it("does not auto-submit or reuse the Next button DOM node when advancing to the last step", () => {
    const onSubmit = vi.fn();

    render(
      <MultiStepForm
        onSubmit={onSubmit}
        submitLabel="Confirm Submit"
        steps={[
          { id: "s1", title: "Step One", content: <div>Step 1 Body</div> },
          { id: "s2", title: "Step Two", content: <div>Step 2 Body</div> },
          { id: "s3", title: "Final Review", content: <div>Final Body</div> },
        ]}
      />
    );

    // Advance from Step 1 to Step 2 (second-to-last step)
    fireEvent.click(screen.getByRole("button", { name: /next/i }));
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    // Advance from second-to-last step to last step
    const secondLastNextBtn = screen.getByRole("button", { name: /next/i });
    fireEvent.click(secondLastNextBtn);

    expect(screen.getByText("Step 3 of 3")).toBeInTheDocument();
    expect(screen.getByText("Final Body")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    // React must mount a fresh submit button node rather than mutating Next in place
    const submitBtn = screen.getByRole("button", { name: /confirm submit/i });
    expect(submitBtn).not.toBe(secondLastNextBtn);
    expect(submitBtn).toHaveAttribute("type", "submit");

    // Only an explicit submit action invokes onSubmit
    fireEvent.click(submitBtn);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});

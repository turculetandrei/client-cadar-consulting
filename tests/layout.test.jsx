import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

describe("Container", () => {
  it("applies gutters and a max width", () => {
    render(<Container data-testid="c">inner</Container>);
    const el = screen.getByTestId("c");
    expect(el.className).toContain("px-5");
    expect(el.className).toContain("max-w-7xl");
  });
});

describe("Section", () => {
  it("adds scroll margin when it is an anchor target", () => {
    render(<Section id="servicii">body</Section>);
    const el = document.getElementById("servicii");
    expect(el).not.toBeNull();
    expect(el.className).toContain("scroll-mt-24");
  });

  it("omits scroll margin when it has no id", () => {
    const { container } = render(<Section>body</Section>);
    expect(container.querySelector("section").className).not.toContain("scroll-mt-24");
  });

  it("changes background by tone", () => {
    const { container } = render(<Section tone="alt">body</Section>);
    expect(container.querySelector("section").className).toContain("bg-surface-alt");
  });
});

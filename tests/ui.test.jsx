import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Accordion from "@/components/ui/Accordion";

describe("Button", () => {
  it("renders a button by default", () => {
    render(<Button>Trimite</Button>);
    expect(screen.getByRole("button", { name: "Trimite" })).toBeInTheDocument();
  });

  it("renders an anchor when given href", () => {
    render(<Button as="a" href="#contact">Contact</Button>);
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
  });

  it("distinguishes variants", () => {
    const { rerender } = render(<Button variant="primary">A</Button>);
    const primary = screen.getByRole("button").className;
    rerender(<Button variant="secondary">A</Button>);
    expect(screen.getByRole("button").className).not.toEqual(primary);
  });
});

describe("Heading", () => {
  it("renders the requested heading level", () => {
    render(<Heading level={2}>Servicii</Heading>);
    expect(screen.getByRole("heading", { level: 2, name: "Servicii" })).toBeInTheDocument();
  });
});

describe("Accordion", () => {
  const items = [
    { id: "a", title: "Primul", content: "Conținut unu" },
    { id: "b", title: "Al doilea", content: "Conținut doi" },
  ];

  it("starts fully collapsed", () => {
    const { container } = render(<Accordion items={items} />);
    expect(container.querySelectorAll("details[open]")).toHaveLength(0);
  });

  it("expands on click", async () => {
    const user = userEvent.setup();
    const { container } = render(<Accordion items={items} />);
    await user.click(screen.getByText("Primul"));
    expect(container.querySelector("details").open).toBe(true);
  });
});

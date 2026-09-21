import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Footer from "@/components/layout/Footer";

describe("Footer", () => {
  it("shows the current year, not a hardcoded one", () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument();
    expect(screen.queryByText(/2023/)).not.toBeInTheDocument();
  });

  it("links to both legal routes", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: /confidențialitate/i })).toHaveAttribute(
      "href",
      "/politica-de-confidentialitate",
    );
    expect(screen.getByRole("link", { name: /termeni/i })).toHaveAttribute("href", "/termeni");
  });

  it("renders phone numbers as tel: links", () => {
    render(<Footer />);
    const phone = screen.getByRole("link", { name: /0771/ });
    expect(phone.getAttribute("href")).toMatch(/^tel:/);
  });
});

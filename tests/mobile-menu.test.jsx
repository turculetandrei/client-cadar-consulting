import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, afterEach } from "vitest";
import MobileMenu from "@/components/layout/MobileMenu";

const items = [
  { href: "/despre", label: "Despre" },
  { href: "/contact", label: "Contact" },
];

afterEach(() => {
  document.body.style.overflow = "";
});

describe("MobileMenu", () => {
  it("is closed initially", () => {
    render(<MobileMenu items={items} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens, locks body scroll, and exposes a dialog", async () => {
    const user = userEvent.setup();
    render(<MobileMenu items={items} />);
    await user.click(screen.getByRole("button", { name: /deschide meniul/i }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("closes on Escape and restores scroll", async () => {
    const user = userEvent.setup();
    render(<MobileMenu items={items} />);
    await user.click(screen.getByRole("button", { name: /deschide meniul/i }));
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(document.body.style.overflow).toBe("");
  });

  it("closes when a navigation link is chosen", async () => {
    const user = userEvent.setup();
    render(<MobileMenu items={items} />);
    await user.click(screen.getByRole("button", { name: /deschide meniul/i }));
    await user.click(screen.getByRole("link", { name: "Despre" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("moves focus into the drawer when opened", async () => {
    const user = userEvent.setup();
    render(<MobileMenu items={items} />);
    await user.click(screen.getByRole("button", { name: /deschide meniul/i }));
    const dialog = await screen.findByRole("dialog");
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
  });
});

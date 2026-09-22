import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/submit-form", () => ({ submitForm: vi.fn() }));
import { submitForm } from "@/lib/submit-form";
import ConsultationForm from "@/components/forms/ConsultationForm";

beforeEach(() => vi.clearAllMocks());

describe("ConsultationForm", () => {
  it("blocks submission and shows errors when empty", async () => {
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.click(screen.getByRole("button", { name: /trimite/i }));
    expect(await screen.findByText(/completați numele/i)).toBeInTheDocument();
    expect(submitForm).not.toHaveBeenCalled();
  });

  it("requires the consent checkbox", async () => {
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.type(screen.getByLabelText(/nume/i), "Ion Popescu");
    await user.type(screen.getByLabelText(/telefon/i), "0771193001");
    await user.click(screen.getByRole("button", { name: /trimite/i }));
    expect(await screen.findByText(/acordul pentru prelucrarea/i)).toBeInTheDocument();
    expect(submitForm).not.toHaveBeenCalled();
  });

  it("submits a valid form and shows a success message", async () => {
    submitForm.mockResolvedValue({ ok: true });
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.type(screen.getByLabelText(/nume/i), "Ion Popescu");
    await user.type(screen.getByLabelText(/telefon/i), "0771193001");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /trimite/i }));

    await waitFor(() => expect(submitForm).toHaveBeenCalledWith("consultation", expect.objectContaining({
      nume: "Ion Popescu",
      telefon: "0771193001",
      consent: true,
    })));
    expect(await screen.findByRole("status")).toHaveTextContent(/mulțumim/i);
  });

  it("shows the error returned by submitForm", async () => {
    submitForm.mockResolvedValue({ ok: false, error: "Trimiterea a eșuat." });
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.type(screen.getByLabelText(/nume/i), "Ion Popescu");
    await user.type(screen.getByLabelText(/telefon/i), "0771193001");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /trimite/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Trimiterea a eșuat.");
  });

  it("disables the submit button while in flight", async () => {
    let resolve;
    submitForm.mockReturnValue(new Promise((r) => { resolve = r; }));
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.type(screen.getByLabelText(/nume/i), "Ion Popescu");
    await user.type(screen.getByLabelText(/telefon/i), "0771193001");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /trimite/i }));
    await waitFor(() => expect(screen.getByRole("button", { name: /se trimite/i })).toBeDisabled());
    resolve({ ok: true });
  });
});

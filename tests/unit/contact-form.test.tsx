import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/forms/contact-form";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("ContactForm", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows validation errors and does not submit when fields are empty", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);

    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/name must be at least 2 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/please agree to be contacted/i)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("submits valid data and shows a success message", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);

    await userEvent.type(screen.getByLabelText(/full name/i), "Jane Doe");
    await userEvent.type(screen.getByLabelText(/work email/i), "jane@example.com");
    await userEvent.type(screen.getByLabelText(/subject/i), "ERP demo");
    await userEvent.type(screen.getByLabelText(/how can we help/i), "Please show me the ERP product.");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/message received/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith("/api/contact", expect.objectContaining({ method: "POST" }));
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toMatchObject({ name: "Jane Doe", email: "jane@example.com", hp: "" });
  });

  it("maps server field errors onto the form", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: false,
          error: "Please correct the highlighted fields.",
          fieldErrors: { email: ["Email domain not accepted"] },
        }),
        { status: 422 },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);

    await userEvent.type(screen.getByLabelText(/full name/i), "Jane Doe");
    await userEvent.type(screen.getByLabelText(/work email/i), "jane@example.com");
    await userEvent.type(screen.getByLabelText(/subject/i), "ERP demo");
    await userEvent.type(screen.getByLabelText(/how can we help/i), "Please show me the ERP product.");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText("Email domain not accepted")).toBeInTheDocument();
    expect(screen.getByText(/please correct the highlighted fields/i)).toBeInTheDocument();
  });
});

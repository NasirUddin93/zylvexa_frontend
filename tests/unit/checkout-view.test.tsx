import { Activity } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CheckoutView } from "@/components/shop/CheckoutView";
import type { CheckoutOptions, CustomerUser } from "@/lib/shop/types";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const customer: CustomerUser = {
  id: 1,
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "01700000000",
  email_verified_at: null,
  phone_verified_at: null,
};

const options: CheckoutOptions = {
  cart: {
    items: [
      {
        id: 1,
        product_id: 1,
        name: "Test Book",
        slug: "test-book",
        sku: "BOOK-1",
        image_path: null,
        quantity: 1,
        stock_quantity: 5,
        stock_status: "in_stock",
        is_available: true,
        regular_price: "100.00",
        unit_price: "100.00",
        line_discount: "0.00",
        line_total: "100.00",
      },
    ],
    total_quantity: 1,
    regular_subtotal: "100.00",
    discount_total: "0.00",
    subtotal: "100.00",
    payable_total: "100.00",
    has_stock_issues: false,
  },
  currency_symbol: "৳",
  free_shipping_threshold: null,
  shipping_zones: [
    { id: 1, code: "inside", name: "Inside Dhaka", charge: "80.00", free_above_amount: null, estimated_days: null },
  ],
  payment_methods: [
    {
      id: 2,
      code: "bank_transfer",
      name: "Bank Transfer",
      description: null,
      instructions: "Send the payment.",
      requires_verification: true,
    },
  ],
  addresses: [],
};

type OrderBody = { idempotency_key: string; order_notes: string; transaction_reference: string };

/** Stubs the checkout API and records the body of every order request. */
function stubCheckoutApi(checkoutOptions: CheckoutOptions, orderResponse?: () => Response) {
  const orders: OrderBody[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (url === "/api/checkout/options") return Response.json({ ok: true, data: checkoutOptions });
      if (url === "/api/checkout/preview") {
        return Response.json({ ok: true, data: { shipping_amount: "80.00", total_amount: "180.00" } });
      }
      orders.push(JSON.parse(String(init?.body)) as OrderBody);
      return (
        orderResponse?.() ??
        Response.json({ ok: true, data: { order_number: `ZXO-${orders.length}` } }, { status: 201 })
      );
    }),
  );
  return orders;
}

describe("CheckoutView", () => {
  beforeEach(() => {
    push.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ["delivery zones", { shipping_zones: [] }, /no delivery zones are available/i],
    ["payment methods", { payment_methods: [] }, /no payment methods are available/i],
  ])("explains why ordering is blocked when there are no %s", async (_label, override, message) => {
    stubCheckoutApi({ ...options, ...override });
    render(<CheckoutView customer={customer} />);

    expect(await screen.findByText(message)).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(/temporarily unavailable/i);
    expect(screen.getByRole("button", { name: /confirm order/i })).toBeDisabled();
  });

  it("shows a server error for the selected delivery zone", async () => {
    stubCheckoutApi(options, () =>
      Response.json(
        { ok: false, error: "Order rejected.", fieldErrors: { shipping_zone_id: ["Selected zone is unavailable."] } },
        { status: 422 },
      ),
    );
    render(<CheckoutView customer={customer} />);

    await userEvent.type(await screen.findByLabelText(/street address/i), "House 1, Road 2");
    await userEvent.click(screen.getByRole("button", { name: /confirm order/i }));

    expect(await screen.findByText("Selected zone is unavailable.")).toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
  });

  it("reuses the key when an order is retried in the same visit", async () => {
    const orders = stubCheckoutApi(options, () => Response.json({ ok: false, error: "Timeout" }, { status: 502 }));
    render(<CheckoutView customer={customer} />);

    await userEvent.type(await screen.findByLabelText(/street address/i), "House 1, Road 2");
    await userEvent.click(screen.getByRole("button", { name: /confirm order/i }));
    await waitFor(() => expect(orders).toHaveLength(1));
    await userEvent.click(await screen.findByRole("button", { name: /confirm order/i }));
    await waitFor(() => expect(orders).toHaveLength(2));

    expect(orders[0].idempotency_key.length).toBeGreaterThanOrEqual(8);
    expect(orders[1].idempotency_key).toBe(orders[0].idempotency_key);
  });

  it("sends a new key and no stale payment details when the customer returns to order again", async () => {
    const orders = stubCheckoutApi(options);
    // Next.js hides and re-shows pages with <Activity>, preserving their state.
    const page = (mode: "visible" | "hidden") => (
      <Activity mode={mode}>
        <CheckoutView customer={customer} />
      </Activity>
    );
    const { rerender } = render(page("visible"));

    await userEvent.type(await screen.findByLabelText(/street address/i), "House 1, Road 2");
    await userEvent.type(screen.getByLabelText(/order notes/i), "Call first");
    await userEvent.type(screen.getByLabelText(/transaction/i), "TRX-1");
    await userEvent.click(screen.getByRole("button", { name: /confirm order/i }));
    await waitFor(() => expect(push).toHaveBeenCalledWith("/checkout/success/ZXO-1"));

    rerender(page("hidden"));
    rerender(page("visible"));
    await userEvent.click(await screen.findByRole("button", { name: /confirm order/i }));
    await waitFor(() => expect(push).toHaveBeenCalledWith("/checkout/success/ZXO-2"));

    expect(orders[0]).toMatchObject({ order_notes: "Call first", transaction_reference: "TRX-1" });
    expect(orders[1]).toMatchObject({ order_notes: "", transaction_reference: "" });
    expect(orders[1].idempotency_key).not.toBe(orders[0].idempotency_key);
  });
});

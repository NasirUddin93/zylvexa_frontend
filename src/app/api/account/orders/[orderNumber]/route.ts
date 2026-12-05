import { forwardToShopBackend, relayBackendResult } from "@/lib/shop/bff";
import type { OrderDetail } from "@/lib/shop/types";

export async function GET(request: Request, context: { params: Promise<{ orderNumber: string }> }) {
  const { orderNumber } = await context.params;
  const { result } = await forwardToShopBackend<OrderDetail>(
    request,
    `/api/v1/shop/account/orders/${encodeURIComponent(orderNumber)}`,
  );
  return relayBackendResult(result);
}

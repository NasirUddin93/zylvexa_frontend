import Link from "next/link";
import { connection } from "next/server";
import { getShopStatus } from "@/lib/shop/backend-client";

export async function ShopFooterSlot() {
  await connection();
  const status = await getShopStatus();
  if (!status.enabled) return null;

  return (
    <div className="mt-6 border-t border-white/10 pt-5">
      <h2 className="text-sm font-semibold text-white">Hardware Shop</h2>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/65">
        <li>
          <Link href="/shop" className="hover:text-white">
            Browse Hardware
          </Link>
        </li>
        <li>
          <Link href="/cart" className="hover:text-white">
            Shopping Cart
          </Link>
        </li>
        <li>
          <Link href="/account" className="hover:text-white">
            My Orders
          </Link>
        </li>
      </ul>
    </div>
  );
}

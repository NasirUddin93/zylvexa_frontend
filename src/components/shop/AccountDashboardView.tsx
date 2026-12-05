"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { LogOut, MapPin, Package, Plus, Trash2, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatMoney } from "@/lib/schemas/shop";
import type { CustomerAddress, CustomerUser, OrderSummary } from "@/lib/shop/types";

export function AccountDashboardView({
  initialUser,
  currencySymbol = "৳",
}: {
  initialUser: CustomerUser;
  currencySymbol?: string;
}) {
  const router = useRouter();
  const [user, setUser] = useState(initialUser);
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [loading, setLoading] = useState(true);

  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [profileErr, setProfileErr] = useState<string | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState("Office");
  const [addrName, setAddrName] = useState(initialUser.name);
  const [addrPhone, setAddrPhone] = useState(initialUser.phone ?? "");
  const [addrLine, setAddrLine] = useState("");
  const [addrCity, setAddrCity] = useState("Dhaka");
  const [addrDistrict, setAddrDistrict] = useState("Dhaka");

  const loadData = useCallback(async () => {
    try {
      const [ordersRes, addrRes] = await Promise.all([
        fetch("/api/account/orders", { cache: "no-store" }),
        fetch("/api/account/addresses", { cache: "no-store" }),
      ]);
      if (ordersRes.ok) {
        const json = (await ordersRes.json()) as { data?: OrderSummary[] };
        setOrders(json.data ?? []);
      }
      if (addrRes.ok) {
        const json = (await addrRes.json()) as { data?: CustomerAddress[] };
        setAddresses(json.data ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    setProfileErr(null);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: user.name, email: user.email, phone: user.phone ?? "" }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; data?: CustomerUser; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setProfileErr(json?.error ?? "Unable to update profile.");
        return;
      }
      if (json.data) setUser(json.data);
      setProfileMsg("Profile updated.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function addAddress(event: React.FormEvent) {
    event.preventDefault();
    const res = await fetch("/api/account/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: addrLabel,
        recipient_name: addrName,
        phone: addrPhone,
        address_line: addrLine,
        city: addrCity,
        district: addrDistrict,
        is_default: addresses.length === 0,
      }),
    });
    if (res.ok) {
      setAddrLine("");
      setShowAddressForm(false);
      await loadData();
    }
  }

  async function deleteAddress(id: number) {
    const res = await fetch(`/api/account/addresses/${id}`, { method: "DELETE" });
    if (res.ok) {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.dispatchEvent(new Event("zylvexa:auth-updated"));
    window.dispatchEvent(new Event("zylvexa:cart-updated"));
    router.push("/shop");
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-navy">Welcome back, {user.name}</h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
        <Button type="button" variant="outline" onClick={logout}>
          <LogOut className="size-4" aria-hidden="true" />
          Sign Out
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="size-5 text-brand" aria-hidden="true" />
              Order History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-sm text-muted-foreground">Loading orders…</p>
            ) : orders.length === 0 ? (
              <div className="py-6 text-center text-sm text-muted-foreground">
                <p>You have not placed any orders yet.</p>
                <Button asChild size="sm" className="mt-4">
                  <Link href="/shop">Start Shopping</Link>
                </Button>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {orders.map((order) => (
                  <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm">
                    <div>
                      <Link
                        href={`/account/orders/${encodeURIComponent(order.order_number)}`}
                        className="font-semibold text-navy hover:text-brand"
                      >
                        {order.order_number}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {order.items_count} item(s) · {order.payment_method_name}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{order.status_label}</Badge>
                      <Badge variant="outline">{order.payment_status_label}</Badge>
                      <span className="font-bold text-navy">{formatMoney(order.total_amount, currencySymbol)}</span>
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/account/orders/${encodeURIComponent(order.order_number)}`}>View</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="size-5 text-brand" aria-hidden="true" />
                Profile Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={saveProfile} className="space-y-3">
                {profileMsg ? <p className="text-xs font-medium text-emerald-700">{profileMsg}</p> : null}
                {profileErr ? <p className="text-xs text-destructive">{profileErr}</p> : null}
                <div className="space-y-1">
                  <Label htmlFor="p-name">Full Name</Label>
                  <Input
                    id="p-name"
                    value={user.name}
                    onChange={(e) => setUser((u) => ({ ...u, name: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="p-email">Email</Label>
                  <Input
                    id="p-email"
                    type="email"
                    value={user.email}
                    onChange={(e) => setUser((u) => ({ ...u, email: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="p-phone">Phone</Label>
                  <Input
                    id="p-phone"
                    value={user.phone ?? ""}
                    onChange={(e) => setUser((u) => ({ ...u, phone: e.target.value }))}
                    required
                  />
                </div>
                <Button type="submit" size="sm" disabled={savingProfile}>
                  {savingProfile ? "Saving…" : "Update Profile"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="size-5 text-brand" aria-hidden="true" />
                Delivery Addresses
              </CardTitle>
              <Button type="button" variant="outline" size="sm" onClick={() => setShowAddressForm((v) => !v)}>
                <Plus className="size-3.5" aria-hidden="true" />
                Add
              </Button>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              {showAddressForm ? (
                <form onSubmit={addAddress} className="space-y-2.5 rounded-xl border border-border bg-light/60 p-3">
                  <Input
                    value={addrLabel}
                    onChange={(e) => setAddrLabel(e.target.value)}
                    placeholder="Label (Home/Office)"
                    required
                  />
                  <Input
                    value={addrName}
                    onChange={(e) => setAddrName(e.target.value)}
                    placeholder="Recipient name"
                    required
                  />
                  <Input
                    value={addrPhone}
                    onChange={(e) => setAddrPhone(e.target.value)}
                    placeholder="Phone"
                    required
                  />
                  <Input
                    value={addrLine}
                    onChange={(e) => setAddrLine(e.target.value)}
                    placeholder="Street address"
                    required
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input value={addrCity} onChange={(e) => setAddrCity(e.target.value)} placeholder="City" required />
                    <Input
                      value={addrDistrict}
                      onChange={(e) => setAddrDistrict(e.target.value)}
                      placeholder="District"
                      required
                    />
                  </div>
                  <Button type="submit" size="sm">
                    Save Address
                  </Button>
                </form>
              ) : null}

              {addresses.length === 0 ? (
                <p className="text-xs text-muted-foreground">No saved delivery addresses yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="flex items-start justify-between gap-2 rounded-xl border border-border p-3"
                    >
                      <div>
                        <div className="font-semibold text-navy">
                          {addr.label} · {addr.recipient_name}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {addr.address_line}, {addr.city}, {addr.district}
                        </p>
                        <p className="text-xs text-muted-foreground">{addr.phone}</p>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={`Delete ${addr.label}`}
                        onClick={() => deleteAddress(addr.id)}
                      >
                        <Trash2 className="size-3.5 text-muted-foreground hover:text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

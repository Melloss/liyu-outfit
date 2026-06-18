"use client";

import { Fragment, useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Plus } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { ORDER_STATUSES } from "@/lib/constants";
import { CopyButton } from "@/components/admin/CopyButton";
import { OrderFormModal } from "@/components/admin/OrderFormModal";
import type { Order, OrderStatus } from "@/lib/types";

const STATUS_STYLES: Record<OrderStatus, string> = {
  new: "bg-gold-100 text-gold-700",
  contacted: "bg-blue-100 text-blue-700",
  fulfilled: "bg-green-100 text-green-700",
  cancelled: "bg-zinc-100 text-zinc-500",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  async function loadOrders() {
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setOrders(data as Order[]);
    setLoading(false);
  }

  useEffect(() => {
    loadOrders();
  }, []);

  function handleSaved() {
    setFormOpen(false);
    loadOrders();
  }

  async function handleStatusChange(order: Order, status: OrderStatus) {
    const supabase = createClient();
    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", order.id);

    if (error) {
      toast.error("Could not update order status.");
      return;
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status } : o)),
    );
  }

  const StatusSelect = ({ order }: { order: Order }) => (
    <select
      value={order.status}
      onChange={(e) => handleStatusChange(order, e.target.value as OrderStatus)}
      className={`rounded-full border-0 px-2.5 py-1 text-xs font-medium capitalize outline-none ${STATUS_STYLES[order.status]}`}
    >
      {ORDER_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );

  const ContactLine = ({
    label,
    value,
  }: {
    label: string;
    value: string | null;
  }) => (
    <div>
      <dt className="font-medium text-teal-800">{label}</dt>
      <dd className="flex items-center gap-1.5 break-all">
        {value ?? "—"}
        {value && <CopyButton value={value} label={label} />}
      </dd>
    </div>
  );

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-teal-900">Orders</h1>
          <p className="mt-1 text-sm text-teal-500">
            Requests submitted through the storefront order form.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFormOpen(true)}
          className="flex w-full items-center justify-center gap-1.5 rounded-full bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 sm:w-auto"
        >
          <Plus className="h-4 w-4" />
          Add order
        </button>
      </div>

      {loading ? (
        <p className="mt-6 rounded-2xl border border-teal-100 bg-white p-8 text-center text-sm text-teal-400">
          Loading...
        </p>
      ) : orders.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-teal-100 bg-white p-8 text-center text-sm text-teal-400">
          No orders yet.
        </p>
      ) : (
        <>
          {/* mobile: card list */}
          <div className="mt-6 space-y-3 md:hidden">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-teal-100 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-teal-900">
                      {order.customer_name}
                    </p>
                    <p className="text-xs text-teal-400">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <StatusSelect order={order} />
                </div>

                <p className="mt-3 text-sm text-teal-700">
                  {order.product_title ?? "—"}
                  {order.size && (
                    <span className="text-teal-400"> · {order.size}</span>
                  )}
                  <span className="text-teal-400"> · Qty {order.quantity}</span>
                </p>

                <dl className="mt-3 space-y-1.5 border-t border-teal-50 pt-3 text-sm text-teal-600">
                  {order.phone && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-teal-400">Phone:</span>
                      <a
                        href={`tel:${order.phone}`}
                        className="font-medium text-teal-800"
                      >
                        {order.phone}
                      </a>
                      <CopyButton value={order.phone} label="phone" />
                    </div>
                  )}
                  {order.email && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-teal-400">Email:</span>
                      <a
                        href={`mailto:${order.email}`}
                        className="break-all font-medium text-teal-800"
                      >
                        {order.email}
                      </a>
                      <CopyButton value={order.email} label="email" />
                    </div>
                  )}
                  {order.comment && (
                    <p className="text-teal-500">
                      <span className="text-teal-400">Message:</span>{" "}
                      {order.comment}
                    </p>
                  )}
                </dl>
              </div>
            ))}
          </div>

          {/* desktop: table */}
          <div className="mt-6 hidden overflow-hidden rounded-2xl border border-teal-100 bg-white md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-teal-50 text-xs uppercase text-teal-500">
                <tr>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-teal-50">
                {orders.map((order) => {
                  const expanded = expandedId === order.id;
                  return (
                    <Fragment key={order.id}>
                      <tr>
                        <td className="px-4 py-3">
                          <p className="font-medium text-teal-900">
                            {order.customer_name}
                          </p>
                          <p className="flex items-center gap-1.5 text-xs text-teal-400">
                            {order.phone ?? order.email}
                            {(order.phone || order.email) && (
                              <CopyButton
                                value={(order.phone ?? order.email) as string}
                                label="contact"
                              />
                            )}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-teal-600">
                          {order.product_title ?? "—"}
                          {order.size && (
                            <span className="ml-1 text-xs text-teal-400">
                              ({order.size})
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-teal-600">
                          {order.quantity}
                        </td>
                        <td className="px-4 py-3 text-teal-600">
                          {new Date(order.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <StatusSelect order={order} />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId(expanded ? null : order.id)
                            }
                            className="rounded-lg p-1.5 text-teal-500 hover:bg-teal-50"
                            aria-label="Toggle details"
                          >
                            {expanded ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </button>
                        </td>
                      </tr>
                      {expanded && (
                        <tr>
                          <td colSpan={6} className="bg-teal-50/50 px-4 py-3">
                            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-xs text-teal-600 sm:grid-cols-2">
                              <ContactLine label="Phone" value={order.phone} />
                              <ContactLine label="Email" value={order.email} />
                              <div className="sm:col-span-2">
                                <dt className="font-medium text-teal-800">
                                  Message
                                </dt>
                                <dd>{order.comment ?? "—"}</dd>
                              </div>
                            </dl>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {formOpen && (
        <OrderFormModal onClose={() => setFormOpen(false)} onSaved={handleSaved} />
      )}
    </div>
  );
}

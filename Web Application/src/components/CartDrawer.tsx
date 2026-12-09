import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { CartItem } from '../types/campus';
import {
  calculateCartSummary,
  formatEtb,
  getEffectiveUnitPriceEtb,
} from '../utils/campusLogic';

interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onClose,
}) => {
  const [pickupGate, setPickupGate] = useState('5 Kilo Main Gate Booth');
  const [phone, setPhone] = useState('');
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState('');

  if (!open) return null;

  const summary = calculateCartSummary(cart);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (phone.trim().length < 9) {
      setCheckoutError('Enter an Ethiopian mobile number (e.g. 0911234567) for pickup alerts.');
      return;
    }
    setCheckoutError('');
    setOrderConfirmedId(`CL-${Math.floor(1000 + Math.random() * 9000)}`);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Campus Marketplace Bag"
      className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex justify-end"
    >
      <div className="bg-white dark:bg-zinc-900 w-full max-w-md h-full border-l border-zinc-200 dark:border-zinc-800 flex flex-col shadow-2xl text-zinc-950 dark:text-white">
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
              Campus Order Bag
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 font-mono tabular-nums">
              {summary.itemCount} unit{summary.itemCount === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderConfirmedId(null);
              onClose();
            }}
            aria-label="Close bag"
            className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {orderConfirmedId ? (
            <div className="bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-2xl p-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-blue-600 dark:text-blue-400 mx-auto" />
              <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
                Order #{orderConfirmedId} Confirmed
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Your campus pickup request at{' '}
                <span className="font-semibold text-zinc-950 dark:text-white">{pickupGate}</span>{' '}
                has been sent to the supplier. Pay on inspection via Telebirr or cash.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderConfirmedId(null);
                  onClose();
                }}
                className="px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="text-center py-14">
              <p className="font-display font-semibold text-zinc-950 dark:text-white">
                Your campus bag is empty
              </p>
              <p className="text-sm text-zinc-500 mt-1">
                Add textbooks, laptops, or verified shop bulk kits to reserve pickup.
              </p>
            </div>
          ) : (
            cart.map(({ item, quantity }) => {
              const unitPrice = getEffectiveUnitPriceEtb(item, quantity);
              const isBulkDiscounted = unitPrice < item.priceEtb;
              return (
                <div
                  key={item.id}
                  className="p-4 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {item.sellerName} · {item.universityShort}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <p className="font-mono text-sm font-bold text-zinc-950 dark:text-white tabular-nums">
                        {formatEtb(unitPrice * quantity)}
                      </p>
                      {isBulkDiscounted && (
                        <span className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300 bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 px-1.5 py-0.5 rounded-[2px]">
                          Bulk {formatEtb(unitPrice)}/ea
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="p-1 text-zinc-500 hover:text-red-500 dark:hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="inline-flex items-center border border-zinc-300 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.title}`}
                        className="p-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-mono font-semibold text-zinc-950 dark:text-white tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Increase quantity of ${item.title}`}
                        className="p-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && !orderConfirmedId && (
          <form
            onSubmit={handlePlaceOrder}
            className="p-5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black space-y-3"
          >
            <div>
              <label
                htmlFor="pickup-gate"
                className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1"
              >
                Campus Meetup / Delivery Point
              </label>
              <input
                id="pickup-gate"
                type="text"
                value={pickupGate}
                onChange={(e) => setPickupGate(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-800 rounded-xl"
              />
            </div>
            <div>
              <label
                htmlFor="pickup-phone"
                className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1"
              >
                Phone for Pickup Alert (Cash / Telebirr on Delivery)
              </label>
              <input
                id="pickup-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0911 00 00 00"
                className="w-full px-3 py-2 text-xs bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-800 rounded-xl"
              />
              {checkoutError && (
                <p className="text-xs text-red-600 dark:text-red-400 mt-1">{checkoutError}</p>
              )}
            </div>

            <div className="space-y-1.5 pt-2 border-t border-zinc-200 dark:border-zinc-800 text-xs">
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatEtb(summary.subtotalEtb)}</span>
              </div>
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Campus Escrow Protection</span>
                <span className="font-mono tabular-nums">
                  {formatEtb(summary.campusEscrowFeeEtb)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-sm text-zinc-950 dark:text-white pt-1">
                <span>Total Due on Pickup</span>
                <span className="font-mono tabular-nums">{formatEtb(summary.totalEtb)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl cursor-pointer"
            >
              Confirm Campus Pickup Order
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

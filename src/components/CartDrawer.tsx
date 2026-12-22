import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatRupiah, type CartItem } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 500000;

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [orderId, setOrderId] = useState('');
  const [orderTotal, setOrderTotal] = useState(0);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'done' && items.length > 0) {
      setStep('cart');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 25000;
  const total = subtotal + shippingCost;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomNum = 1000 + Math.floor(Math.random() * 9000);
    setOrderId(`TNG-${randomNum}`);
    setOrderTotal(total);
    setStep('done');
    onClearCart();
  };

  const handleCloseAndReset = () => {
    onClose();
    if (step === 'done') {
      setStep('cart');
      setCustomerName('');
      setCustomerPhone('');
      setCustomerAddress('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-sm transition-opacity"
        onClick={handleCloseAndReset}
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col justify-between bg-light-surface text-light-on-surface shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-light-outline-variant/60 px-gutter-lg py-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <ShoppingBag className="studio-accent-text h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-title-lg text-light-on-surface">
              {step === 'cart'
                ? 'Keranjang Belanja'
                : step === 'checkout'
                  ? 'Konfirmasi Pesanan'
                  : 'Pesanan Dikonfirmasi'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label="Tutup keranjang"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container hover:text-light-on-surface"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-md">
          {step === 'done' ? (
            <div className="flex h-full flex-col items-center justify-center gap-gutter-md text-center">
              <CheckCircle2 className="studio-accent-text h-14 w-14" aria-hidden="true" />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-display text-headline-md text-light-on-surface">
                  Terima Kasih, {customerName || 'Pelanggan'}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Pesanan <span className="font-mono text-mono-sm text-light-on-surface">#{orderId}</span> telah dicatat dan sedang disiapkan oleh atelier TAS TNG Jakarta.
                </p>
              </div>
              <div className="w-full rounded-md border border-light-outline-variant/60 bg-light-surface-container-low p-gutter-md text-left">
                <div className="flex justify-between font-body text-body-md">
                  <span className="text-light-on-surface-variant">Total Pembayaran</span>
                  <span className="font-display text-title-md tabular-nums text-light-on-surface">
                    {formatRupiah(orderTotal)}
                  </span>
                </div>
                <div className="mt-gutter-xs flex justify-between font-body text-body-md">
                  <span className="text-light-on-surface-variant">Metode</span>
                  <span className="font-label text-label-sm text-light-on-surface">
                    COD / Transfer Concierge
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseAndReset}
                className="studio-accent-bg mt-gutter-sm inline-flex items-center justify-center rounded-full px-gutter-xl py-gutter-sm font-label text-label-lg text-white shadow-lg transition-transform hover:scale-[1.02]"
              >
                Lanjut Belanja
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Lengkapi data pengiriman untuk verifikasi pesanan bersama tim concierge kami (mendukung pembayaran COD atau Transfer Bank).
              </p>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">Nama Lengkap</span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Ardi Pratama"
                  className="rounded-sm border border-light-outline-variant bg-white px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">No. WhatsApp / Telepon</span>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+62 812-3456-7890"
                  className="rounded-sm border border-light-outline-variant bg-white px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">Alamat Lengkap</span>
                <textarea
                  rows={3}
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Jl. Senopati No. 48, Kebayoran Baru, Jakarta Selatan"
                  className="rounded-sm border border-light-outline-variant bg-white px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
                />
              </label>

              <div className="rounded-md border border-light-outline-variant/60 bg-light-surface-container-low p-gutter-md">
                <p className="font-label text-label-sm text-light-on-surface-variant">Ringkasan ({items.reduce((s, i) => s + i.quantity, 0)} barang)</p>
                <div className="mt-gutter-xs flex justify-between font-body text-body-md">
                  <span className="text-light-on-surface-variant">Subtotal</span>
                  <span className="tabular-nums text-light-on-surface">{formatRupiah(subtotal)}</span>
                </div>
                <div className="mt-gutter-xs flex justify-between font-body text-body-md">
                  <span className="text-light-on-surface-variant">Pengiriman</span>
                  <span className="tabular-nums text-light-on-surface">
                    {shippingCost === 0 ? 'Gratis' : formatRupiah(shippingCost)}
                  </span>
                </div>
                <div className="mt-gutter-sm flex justify-between border-t border-light-outline-variant/50 pt-gutter-sm">
                  <span className="font-label text-label-lg text-light-on-surface">Total</span>
                  <span className="font-display text-title-lg tabular-nums text-light-on-surface">
                    {formatRupiah(total)}
                  </span>
                </div>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-gutter-sm text-center">
              <ShoppingBag className="h-12 w-12 text-light-on-surface-variant/40" aria-hidden="true" />
              <p className="font-display text-title-lg text-light-on-surface">Keranjang masih kosong</p>
              <p className="max-w-xs font-body text-body-md text-light-on-surface-variant">
                Pilih varian warna dan ukuran tas favorit Anda lalu klik Dapatkan Sekarang.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {subtotal < FREE_SHIPPING_THRESHOLD ? (
                <div className="rounded-md border border-light-outline-variant/60 bg-light-surface-container-low p-gutter-sm font-label text-label-sm text-light-on-surface-variant">
                  Tambah {formatRupiah(FREE_SHIPPING_THRESHOLD - subtotal)} lagi untuk gratis ongkir Jabodetabek.
                </div>
              ) : (
                <div className="rounded-md border border-light-outline-variant/60 bg-light-surface-container-low p-gutter-sm font-label text-label-sm text-light-on-surface">
                  Selamat! Pesanan Anda memenuhi syarat gratis ongkir.
                </div>
              )}

              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center gap-gutter-md rounded-md border border-light-outline-variant/60 bg-white p-gutter-sm"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-sm bg-light-surface-container-low p-1">
                    <SafeImage
                      src={item.imageSrc}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate font-title text-title-md text-light-on-surface">
                        {item.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Hapus ${item.title}`}
                        className="shrink-0 rounded p-1 text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-error"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {item.colorwayName} · {item.size}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="font-display text-title-md tabular-nums text-light-on-surface">
                        {formatRupiah(item.price * item.quantity)}
                      </span>
                      <div className="flex items-center gap-1 rounded-full border border-light-outline-variant/70 bg-light-surface-container-low px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label="Kurangi jumlah"
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-light-on-surface hover:bg-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center font-label text-label-sm tabular-nums text-light-on-surface">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label="Tambah jumlah"
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-light-on-surface hover:bg-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'done' && items.length > 0 && (
          <div className="border-t border-light-outline-variant/60 bg-white px-gutter-lg py-gutter-md">
            {step === 'cart' ? (
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
                  <span className="font-display text-title-lg tabular-nums text-light-on-surface">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="studio-accent-bg inline-flex w-full items-center justify-center rounded-full px-gutter-lg py-gutter-sm font-label text-label-lg text-white shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99]"
                >
                  Lanjut ke Pembayaran
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="rounded-full border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-surface hover:bg-light-surface-container"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="studio-accent-bg flex-1 rounded-full px-gutter-lg py-gutter-sm font-label text-label-lg text-white shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99]"
                >
                  Pesan Sekarang
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

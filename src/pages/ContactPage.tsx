import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';

interface ContactPageProps {
  onSubmitted: (message: string) => void;
}

export function ContactPage({ onSubmitted }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Konsultasi Produk Tas Putih & Biru');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setTopic('Konsultasi Produk Tas Putih & Biru');
    setMessage('');
    onSubmitted('Pesan Anda telah terkirim ke tim concierge TAS TNG.');
  };

  return (
    <main className="animate-fade-up relative z-10 mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 items-start gap-gutter-xl py-gutter-xl lg:grid-cols-12">
      {/* Left Column: Flagship Atelier & Direct Channels */}
      <section className="flex flex-col gap-gutter-lg lg:col-span-5">
        <div className="flex flex-col gap-gutter-sm">
          <span className="studio-accent-soft font-mono text-mono-sm uppercase tracking-widest">
            CONCIERGE &amp; SHOWROOM
          </span>
          <h1 className="text-balance font-display text-display-lg-mobile text-white lg:text-display-lg">
            Hubungi TAS TNG
          </h1>
          <p className="max-w-prose text-pretty font-body text-body-md text-white/90">
            Konsultasikan kebutuhan tas harian, pemesanan korporat berlogo embos, atau layanan garansi jahitan langsung dengan tim kami.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <div className="studio-glass flex items-start gap-gutter-md rounded-md border border-white/15 p-gutter-md shadow-lg backdrop-blur-md">
            <MapPin className="studio-accent-soft mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-display text-title-md text-white">Flagship Atelier Jakarta</h2>
              <p className="font-body text-body-md text-white/80">
                Jl. Senopati No. 48, Kebayoran Baru, Jakarta Selatan • 10:00 – 20:00 WIB
              </p>
            </div>
          </div>

          <div className="studio-glass flex items-start gap-gutter-md rounded-md border border-white/15 p-gutter-md shadow-lg backdrop-blur-md">
            <Mail className="studio-accent-soft mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-display text-title-md text-white">Email &amp; Pesanan Korporat</h2>
              <p className="font-body text-body-md text-white/80">
                concierge@tastng.id • +62 811-8890-2400
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Right Column: Executive Inquiry Form */}
      <section className="rounded-lg border border-light-outline-variant/60 bg-light-surface p-gutter-lg text-light-on-surface shadow-2xl sm:p-gutter-xl lg:col-span-7">
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-display text-headline-md text-light-on-surface">Kirim Pesan</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Tim concierge kami akan merespons dalam maksimal 1 hari kerja.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">Nama Lengkap</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Ardi Pratama"
                className="rounded-sm border border-light-outline-variant bg-white px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface outline-none transition-colors focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@perusahaan.co.id"
                className="rounded-sm border border-light-outline-variant bg-white px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface outline-none transition-colors focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              />
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface">Keperluan</span>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="rounded-sm border border-light-outline-variant bg-white px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface outline-none transition-colors focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            >
              <option>Konsultasi Produk Tas Putih &amp; Biru</option>
              <option>Pesanan Korporat / Custom Emblem</option>
              <option>Layanan Garansi &amp; Perawatan</option>
            </select>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface">Pesan</span>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan detail kebutuhan Anda..."
              className="rounded-sm border border-light-outline-variant bg-white px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface outline-none transition-colors focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
            {sent ? (
              <span
                role="status"
                aria-live="polite"
                className="studio-accent-text inline-flex items-center gap-gutter-xs font-label text-label-lg"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pesan Anda telah terkirim ke tim concierge kami.</span>
              </span>
            ) : (
              <span />
            )}
            <button
              type="submit"
              className="studio-accent-bg inline-flex items-center justify-center gap-gutter-sm rounded-full px-gutter-xl py-gutter-sm font-label text-label-lg text-white shadow-lg transition-all duration-150 hover:brightness-110 active:scale-95"
            >
              <span>Kirim Pesan</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

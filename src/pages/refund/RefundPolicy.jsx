import React, { useState } from "react";

/**
 * Refund & Cancellation Policy Page
 * Molla IPS & Solar
 * Built with Tailwind CSS
 */

/* =========================================================
   ICONS
========================================================= */

const CheckIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 6L9 17l-5-5"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M12 16v-4M12 8h.01"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const WarningIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M12 9v4M12 17h.01"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const WalletIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="2"
      y="6"
      width="20"
      height="14"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M2 10h20"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle
      cx="17"
      cy="14"
      r="1.2"
      fill="currentColor"
    />
  </svg>
);

const TruckIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="7"
      width="14"
      height="10"
      rx="1"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M15 10h3.5L21 13v4h-6v-7z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle
      cx="6"
      cy="19"
      r="1.8"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle
      cx="17.5"
      cy="19"
      r="1.8"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

const ClockIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M12 7v5l3 3"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const ShieldIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const TimerIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="13"
      r="8"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M12 9v4l3 2M10 2h4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const HeadsetIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 13a8 8 0 0116 0v4a2 2 0 01-2 2h-1v-6h3M4 17v-4h3v6H5a2 2 0 01-1-2z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const LockIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="4"
      y="10"
      width="16"
      height="10"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M7 10V7a5 5 0 0110 0v3"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

const PhoneIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M22 16.9v2a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6A19.8 19.8 0 013.1 4.2 2 2 0 015.1 2h2a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006.4 6.4l1.2-1.2a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2.2z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const MailIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="2"
      y="4"
      width="20"
      height="16"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M2 6l10 7 10-7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const PinIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 21s-7-6.1-7-11a7 7 0 1114 0c0 4.9-7 11-7 11z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="10"
      r="2.3"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

const ArrowLeftIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M19 12H5M12 19l-7-7 7-7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MenuIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 6h16M4 12h16M4 18h16"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const CloseIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M6 6l12 12M18 6L6 18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

/* =========================================================
   BRAND
========================================================= */

const BrandMark = ({ className = "" }) => (
  <svg
    viewBox="0 0 32 32"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="16"
      cy="10"
      r="5"
      fill="#F5A623"
    />

    <path
      d="M16 15c-4 0-7 3.2-7 8h14c0-4.8-3-8-7-8z"
      fill="#2F855A"
    />

    <path
      d="M5 25c4-2.5 7.2-3.2 11-2.5 3.8-.7 7-.1 11 2.5"
      fill="none"
      stroke="#F5A623"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

/* =========================================================
   DATA
========================================================= */

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Products", href: "#" },
  { label: "Services", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Support", href: "#" },
  { label: "Contact Us", href: "#" },
];

const quickLinks = [
  "Home",
  "Products",
  "Services",
  "Support",
];

const helpLinks = [
  "Refund Policy",
  "Terms & Conditions",
  "Privacy Policy",
  "Contact Us",
];

const refundWindow = [
  {
    time: "0 – 30 minutes",
    fee: "0%",
    tone: "text-emerald-600",
  },
  {
    time: "30 minutes – 3 hours",
    fee: "10%",
    tone: "text-amber-500",
  },
  {
    time: "After 3 hours",
    fee: "Not eligible",
    tone: "text-rose-500",
  },
];

const codCancellation = [
  {
    time: "Within 30 minutes",
    status: "Allowed",
    tone: "text-emerald-600",
  },
  {
    time: "After 30 minutes",
    status: "Not allowed",
    tone: "text-rose-500",
  },
];

const importantInfo = [
  "Only paid online orders are eligible for a refund request.",
  "A refund request cannot be submitted more than once for the same order.",
  "Refund requests are reviewed by the admin before the refund is processed.",
  "Requests submitted after the 3-hour refund period are not eligible.",
];

const trustBar = [
  {
    icon: ShieldIcon,
    title: "Secure & Trusted",
    desc: "Your security is our priority",
  },
  {
    icon: TimerIcon,
    title: "Fast Processing",
    desc: "Quick review within policy time",
  },
  {
    icon: HeadsetIcon,
    title: "Need Help?",
    desc: "Contact our support team",
  },
];

/* =========================================================
   LOGO
========================================================= */

function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <BrandMark className="h-9 w-9 flex-none" />

      <span
        className={`text-lg font-bold leading-none tracking-tight sm:text-xl ${
          light
            ? "text-white"
            : "text-emerald-950"
        }`}
      >
        Molla IPS &amp; Solar
      </span>
    </div>
  );
}

/* =========================================================
   HEADER
========================================================= */

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <a
          href="#"
          className="flex-shrink-0"
          aria-label="Molla IPS & Solar home"
        >
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-2 text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-emerald-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">

          <div className="hidden items-center gap-2 text-sm font-semibold text-emerald-700 md:flex">
            <LockIcon className="h-4 w-4" />
            <span>Secure Checkout</span>
          </div>

          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-2 rounded-xl bg-emerald-800 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-900 hover:shadow-md active:scale-[0.98] sm:px-4"
          >
            <ArrowLeftIcon className="h-4 w-4" />

            <span className="hidden sm:inline">
              Back to Payment
            </span>

            <span className="sm:hidden">
              Back
            </span>
          </button>

          {/* Mobile menu */}
          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen((prev) => !prev)
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 lg:hidden"
            aria-label={
              mobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() =>
                    setMobileMenuOpen(false)
                  }
                  className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

/* =========================================================
   HERO
========================================================= */

function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-white">

      {/* Decorative background */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-100/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-emerald-50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:py-14 lg:px-8 lg:py-16">

        {/* Hero text */}
        <div className="max-w-2xl">

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-3 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-700 sm:text-sm">
              Molla IPS &amp; Solar
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Refund &amp;
            <span className="block text-emerald-800">
              Cancellation Policy
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Please review the following guidelines before
            completing your payment or placing your order.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-100 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm">
              <ShieldIcon className="h-4 w-4 text-emerald-600" />
              Secure Policy
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-100 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm">
              <ClockIcon className="h-4 w-4 text-emerald-600" />
              Clear Time Windows
            </div>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="hidden md:flex md:justify-center lg:justify-end">
          <div className="relative h-64 w-64 lg:h-72 lg:w-72">

            <div className="absolute inset-0 rounded-full bg-emerald-100/90" />

            <div className="absolute left-8 top-12 flex h-36 w-36 items-center justify-center rounded-3xl bg-emerald-700 shadow-[0_20px_45px_rgba(4,120,87,0.25)]">
              <ShieldIcon className="h-20 w-20 text-white" />
            </div>

            <div className="absolute left-7 top-[6.7rem] flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg">
              <CheckIcon className="h-5 w-5 text-emerald-600" />
            </div>

            <div className="absolute right-0 top-5 w-32 rotate-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
              <div className="mb-3 h-2 w-9 rounded-full bg-emerald-200" />

              <div className="space-y-2">
                {[100, 88, 100, 72, 84].map(
                  (width, index) => (
                    <div
                      key={index}
                      className="h-1.5 rounded-full bg-slate-200"
                      style={{ width: `${width}%` }}
                    />
                  )
                )}
              </div>
            </div>

            <div className="absolute bottom-7 right-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg">
              <LockIcon className="h-6 w-6 text-emerald-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION CARD
========================================================= */

function SectionCard({
  icon: Icon,
  title,
  subtitle,
  children,
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition-shadow duration-200 hover:shadow-[0_8px_30px_rgba(15,23,42,0.08)]">

      <div className="p-5 sm:p-6">

        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-emerald-800 text-white shadow-sm">
            <Icon className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-bold text-slate-950 sm:text-xl">
              {title}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-5">
          {children}
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   TABLE
========================================================= */

function ResponsiveTable({
  headers,
  rows,
  columns,
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">

      {/* Table Header */}
      <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50 px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 sm:text-xs">
        <span>{headers[0]}</span>

        <span className="text-right">
          {headers[1]}
        </span>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-slate-100 bg-white">
        {rows.map((row, index) => (
          <div
            key={index}
            className="grid grid-cols-2 items-center px-4 py-3 text-sm sm:py-3.5"
          >
            <span className="font-medium text-slate-700">
              {row[columns[0]]}
            </span>

            <span
              className={`text-right font-bold ${row.tone}`}
            >
              {row[columns[1]]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN CONTENT
========================================================= */

function MainContent() {
  return (
    <main className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

          {/* =================================================
              LEFT COLUMN
          ================================================= */}
          <div className="space-y-6 lg:col-span-2">

            {/* Online Payment Refund */}
            <SectionCard
              icon={WalletIcon}
              title="Online Payment Refund"
              subtitle="Refund policy for orders paid online."
            >

              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3.5 text-sm leading-6 text-emerald-800">
                <CheckIcon className="mt-1 h-4 w-4 flex-none text-emerald-600" />

                <p>
                  Refund requests are available only for
                  orders placed using online payment. The
                  payment must already be marked as paid.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5">

                <div className="flex items-center gap-2 text-slate-900">
                  <ClockIcon className="h-5 w-5 text-slate-500" />

                  <h3 className="font-bold">
                    Refund Time Window
                  </h3>
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Refund requests are accepted only within
                  the first 3 hours after the order is created.
                </p>

                <div className="mt-4">
                  <ResponsiveTable
                    headers={[
                      "Time",
                      "Refund Fee",
                    ]}
                    rows={refundWindow.map((item) => ({
                      time: item.time,
                      fee: item.fee,
                      tone: item.tone,
                    }))}
                    columns={["time", "fee"]}
                  />
                </div>
              </div>
            </SectionCard>

            {/* COD Cancellation */}
            <SectionCard
              icon={TruckIcon}
              title="Cash on Delivery Cancellation"
              subtitle="Cancellation policy for COD orders."
            >
              <p className="text-sm leading-6 text-slate-600 sm:text-[15px]">
                Cash on Delivery orders are not eligible
                for refund requests because payment is
                collected when the order is delivered.
                However, you can cancel your COD order
                within the allowed cancellation period.
              </p>

              <ResponsiveTable
                headers={[
                  "Order Time",
                  "Cancellation",
                ]}
                rows={codCancellation.map((item) => ({
                  time: item.time,
                  status: item.status,
                  tone: item.tone,
                }))}
                columns={["time", "status"]}
              />
            </SectionCard>
          </div>

          {/* =================================================
              RIGHT COLUMN
          ================================================= */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">

            {/* Important Information */}
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 shadow-sm sm:p-6">

              <div className="flex items-center gap-2.5 text-emerald-900">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm">
                  <InfoIcon className="h-5 w-5 text-emerald-700" />
                </div>

                <h2 className="text-base font-bold sm:text-lg">
                  Important Information
                </h2>
              </div>

              <ul className="mt-5 space-y-4">
                {importantInfo.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm leading-6 text-slate-700"
                  >
                    <CheckIcon className="mt-1 h-4 w-4 flex-none text-emerald-600" />

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Warning */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm sm:p-6">

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-white/80">
                  <WarningIcon className="h-5 w-5 text-amber-500" />
                </div>

                <p className="text-sm leading-6 text-amber-900">
                  Please make sure that the information
                  provided in your refund request is accurate.
                  Refund eligibility and applicable fees are
                  determined according to the policy described
                  above.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

/* =========================================================
   TRUST BAR
========================================================= */

function TrustBar() {
  return (
    <section className="w-full border-y border-emerald-100 bg-emerald-50/70">

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-8">

        {trustBar.map(
          ({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-center gap-3 rounded-xl bg-white/70 px-4 py-3 shadow-sm"
            >
              <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-emerald-100">
                <Icon className="h-5 w-5 text-emerald-700" />
              </div>

              <div className="min-w-0">
                <p className="font-bold text-slate-900">
                  {title}
                </p>

                <p className="mt-0.5 text-sm text-slate-500">
                  {desc}
                </p>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}

/* =========================================================
   FOOTER
========================================================= */

function Footer() {
  return (
    <footer className="w-full bg-emerald-950 text-emerald-100">

      {/* Main Footer */}
      <div className="border-t border-emerald-900/70">

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-9 px-5 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">

          {/* Brand */}
          <div>
            <Logo light />

            <p className="mt-4 text-sm font-medium text-emerald-300">
              Powering a Brighter Tomorrow
            </p>

            <p className="mt-3 max-w-xs text-sm leading-6 text-emerald-400">
              Reliable IPS and solar solutions for homes,
              businesses and everyday power needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-emerald-300 transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Help &amp; Support
            </h3>

            <ul className="mt-4 space-y-2.5">
              {helpLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-emerald-300 transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>

            <ul className="mt-4 space-y-3.5">

              <li className="flex items-start gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 flex-none text-emerald-400" />

                <span className="text-sm text-emerald-300">
                  +880 1234-567890
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <MailIcon className="mt-0.5 h-4 w-4 flex-none text-emerald-400" />

                <span className="text-sm text-emerald-300">
                  support@mollaeips.com
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <PinIcon className="mt-0.5 h-4 w-4 flex-none text-emerald-400" />

                <span className="text-sm leading-5 text-emerald-300">
                  123, Green Road,
                  <br />
                  Dhaka, Bangladesh
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-emerald-900/80">

        <div className="mx-auto flex min-h-14 max-w-7xl items-center justify-center px-5 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-emerald-400 sm:text-sm">
            © 2024 Molla IPS &amp; Solar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function RefundCancellationPolicy() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-white font-sans text-slate-900">

      <Header />

      <Hero />

      <MainContent />

      <TrustBar />

      <Footer />

    </div>
  );
}
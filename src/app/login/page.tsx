"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LOGIN_PAGE } from "@/lib/strings";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim().length > 0) setSent(true);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-8 md:py-12">
      <h1 className="font-display text-section font-extrabold text-b3-ink">
        {LOGIN_PAGE.title}
      </h1>
      <p className="mt-2 text-meta text-b3-muted">{LOGIN_PAGE.subtitle}</p>

      <form
        onSubmit={handleSubmit}
        className="mt-5 rounded-card border border-b3-line bg-b3-paper p-5"
      >
        <label htmlFor="b3-login-phone" className="block text-meta text-b3-ink">
          {LOGIN_PAGE.phoneLabel}
        </label>
        <input
          id="b3-login-phone"
          type="tel"
          dir="ltr"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="01xxxxxxxxx"
          className="b3-tap mt-1.5 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
        />
        <button
          type="submit"
          className="b3-tap mt-4 w-full rounded-control bg-b3-ink text-body font-semibold text-b3-paper"
        >
          {LOGIN_PAGE.sendOtp}
        </button>

        {sent && (
          <p className="mt-3 rounded-chip border border-b3-line bg-b3-ground p-2.5 text-caption text-b3-ink">
            {LOGIN_PAGE.otpSentNote}
          </p>
        )}
      </form>

      <div className="mt-6 rounded-card border border-b3-line bg-b3-paper p-5">
        <h2 className="text-body font-semibold text-b3-ink">
          {LOGIN_PAGE.demoSwitchTitle}
        </h2>
        <div className="mt-3 space-y-2">
          {LOGIN_PAGE.roles.map((r) => (
            <Link
              key={r.key}
              href={r.href}
              className="b3-tap flex w-full items-center justify-between rounded-control border border-b3-line px-3 text-meta text-b3-ink hover:border-b3-ink"
            >
              <span>{r.label}</span>
              <span className="text-caption text-b3-muted">افتح</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

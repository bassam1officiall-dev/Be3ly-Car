import Link from "next/link";
import { COMMON } from "@/lib/strings";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="font-display text-section font-extrabold text-b3-ink">
        {COMMON.notFoundTitle}
      </h1>
      <p className="mt-2 text-body text-b3-muted">{COMMON.notFoundBody}</p>
      <Link
        href="/cars"
        className="b3-tap mt-5 inline-flex items-center justify-center rounded-control bg-b3-ink px-6 text-meta font-semibold text-b3-paper"
      >
        {COMMON.backToCars}
      </Link>
    </div>
  );
}

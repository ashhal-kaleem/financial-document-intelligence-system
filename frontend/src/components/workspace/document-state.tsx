"use client";

import { useFDISStore } from "@/store/useFDISStore";
import { ensureGuestSession } from "@/lib/supabase";
import { useEffect, useState } from "react";

async function retrySession() {
  await ensureGuestSession();
}

export function DocumentState({
  state,
  retry,
  hideUpload = false,
}: {
  state: string;
  retry: () => unknown;
  hideUpload?: boolean;
}) {
  const { setUploadOpen } = useFDISStore();
  const [showRetry, setShowRetry] = useState(false);
  useEffect(() => {
    setShowRetry(false);
    if (state !== "signed-out" && state !== "loading") return;
    const timer = setTimeout(() => setShowRetry(true), 8000);
    return () => clearTimeout(timer);
  }, [state]);
  if (state === "ready") return null;
  return (
    <section className="rounded-[22px] bg-white p-6 sm:p-8" aria-live="polite">
      <h2 className="text-xl font-medium fam-ink">
        {state === "signed-out"
          ? "Starting your private session"
          : state === "error"
            ? "Documents could not be loaded"
            : state === "loading"
              ? "Loading your documents"
              : "No documents yet"}
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-6 fam-sub">
        {state === "signed-out"
          ? "No login needed: a private guest session starts automatically and only this browser can see its documents. If it does not start in a few seconds, retry."
          : state === "error"
            ? "The request failed. Your library may contain documents; this is not an empty-library result. On Free hosting the server may be waking up. Retry to check."
            : state === "loading"
              ? "Loading your private library. Free hosting can take longer to start; this request will show a retry option if it takes too long."
              : "Upload a PDF to start. Only your uploaded documents will appear here."}
      </p>
      {state !== "loading" &&
        !(state === "empty" && hideUpload) &&
        (state !== "signed-out" || showRetry) && (
        <button
          onClick={() =>
            state === "signed-out"
              ? retrySession()
              : state === "error"
                ? retry()
                : setUploadOpen(true)
          }
          className="mt-5 rounded-full bg-[#0C3B2E] px-5 py-2.5 text-sm font-medium text-white"
        >
          {state === "signed-out"
            ? "Retry"
            : state === "error"
              ? "Retry"
              : "Upload PDF"}
        </button>
      )}
      {state === "error" && (
        <button
          onClick={() => retrySession()}
          className="ml-3 mt-4 min-h-11 underline text-sm"
        >
          Restart guest session
        </button>
      )}
    </section>
  );
}

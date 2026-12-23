"use client";

import { useState } from "react";
import { MAX_PHOTOS, MAX_PHOTO_BYTES } from "@/lib/warranty";

/**
 * Checks photo count and size before upload, so a rejected photo does not cost
 * the buyer everything they typed. The server repeats these checks.
 */
export default function PhotoInput({ id, className }: { id: string; className: string }) {
  const [problem, setProblem] = useState("");

  function check(input: HTMLInputElement) {
    const files = Array.from(input.files ?? []);
    const tooBig = files.find((file) => file.size > MAX_PHOTO_BYTES);
    const message =
      files.length > MAX_PHOTOS
        ? `Please choose no more than ${MAX_PHOTOS} photos.`
        : tooBig
          ? `${tooBig.name} is larger than 5 MB.`
          : "";
    input.setCustomValidity(message);
    setProblem(message);
  }

  return (
    <>
      <input
        id={id}
        name={id}
        type="file"
        multiple
        accept=".jpg,.jpeg,.png,.webp,.heic,image/jpeg,image/png,image/webp,image/heic"
        aria-describedby={`${id}-help`}
        onChange={(e) => check(e.currentTarget)}
        className={className}
      />
      <p id={`${id}-help`} aria-live="polite" className={`mt-2 text-xs ${problem ? "text-red-700" : "text-ink-600"}`}>
        {problem || `Up to ${MAX_PHOTOS} photos. JPG, PNG, WEBP, or HEIC, 5 MB each.`}
      </p>
    </>
  );
}

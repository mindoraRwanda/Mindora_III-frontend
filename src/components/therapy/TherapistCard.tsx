"use client";

import { useState } from "react";
import type { TherapistProfile } from "@/types/domain";
import { resolvePhotoUrl } from "@/lib/api";
import { cn } from "@/lib/utils";

const AVATAR_COLORS = ["bg-mindora-purple-dark", "bg-mindora-purple", "bg-mindora-purple-light"];

function initialsFor(name: string | null): string {
  if (!name) return "?";
  return name
    .split(" ")
    .filter((w) => w[0] === w[0].toUpperCase())
    .slice(-2)
    .map((w) => w[0])
    .join("");
}

interface TherapistCardProps {
  therapist: TherapistProfile;
  index: number;
  onBook: () => void;
}

export function TherapistCard({ therapist, index, onBook }: TherapistCardProps) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const photoSrc = resolvePhotoUrl(therapist.photoUrl);
  const showPhoto = !!photoSrc && !photoFailed;

  return (
    <div className="flex flex-col items-center rounded-[20px] bg-white p-6 shadow-[10px_10px_22px_#cbc4de,-10px_-10px_22px_#fdfbff] transition-shadow hover:shadow-[12px_12px_28px_#c0b8d6,-8px_-8px_20px_#fdfbff]">
      {/* Avatar */}
      <div className="relative mb-4">
        {showPhoto ? (
          <img
            src={photoSrc}
            alt={therapist.userName ?? "Therapist"}
            loading="lazy"
            onError={() => setPhotoFailed(true)}
            className="h-24 w-24 rounded-full object-cover border-[3px] border-mindora-purple/20"
          />
        ) : (
          <div
            className={cn(
              "flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold text-white border-[3px] border-white/30",
              AVATAR_COLORS[index % AVATAR_COLORS.length]
            )}
          >
            {initialsFor(therapist.userName)}
          </div>
        )}
        {/* Status dot */}
        <span
          className={cn(
            "absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white",
            therapist.isAcceptingPatients ? "bg-green-500" : "bg-gray-400"
          )}
          title={therapist.isAcceptingPatients ? "Accepting patients" : "Not accepting"}
        />
      </div>

      {/* Name */}
      <h3 className="text-center font-serif text-[17px] font-bold text-foreground">
        {therapist.userName ?? "Therapist"}
      </h3>

      {/* Specialisation */}
      <p className="mt-1 text-center text-[13px] font-medium text-mindora-purple">
        {therapist.specialisation ?? "General practice"}
      </p>

      {/* Languages */}
      {therapist.languages.length > 0 && (
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {therapist.languages.map((lang) => (
            <span
              key={lang}
              className="rounded-full bg-mindora-purple-bg px-2.5 py-0.5 text-[11.5px] font-semibold text-mindora-purple-dark"
            >
              {lang}
            </span>
          ))}
        </div>
      )}

      {/* Book button */}
      <button
        type="button"
        onClick={onBook}
        disabled={!therapist.isAcceptingPatients}
        className={cn(
          "mt-5 w-full rounded-full py-2.5 text-[14px] font-bold transition-colors",
          therapist.isAcceptingPatients
            ? "bg-mindora-purple text-white hover:bg-mindora-purple-dark cursor-pointer"
            : "bg-gray-200 text-gray-400 cursor-not-allowed"
        )}
      >
        {therapist.isAcceptingPatients ? "Book now" : "Not accepting"}
      </button>
    </div>
  );
}

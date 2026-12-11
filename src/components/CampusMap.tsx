"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { BusynessBadge } from "./BusynessBadge";
import { StarRating } from "./StarRating";
import {
  DIETARY_LABEL,
  formatHoursRange,
  hoursForDay,
  isEateryOpenNow,
  priceLabel,
} from "@/lib/format";
import type { BusynessLevel, Deal, Eatery, Weekday } from "@/lib/types";

export const SDSU_CENTER: [number, number] = [32.7748, -117.0702];
export const SDSU_DEFAULT_ZOOM = 16;

const BUSYNESS_PIN_CLASS: Record<BusynessLevel, string> = {
  quiet: "sdsu-map-pin--quiet",
  moderate: "sdsu-map-pin--moderate",
  busy: "sdsu-map-pin--busy",
  packed: "sdsu-map-pin--packed",
};

function createEateryIcon(
  eatery: Eatery,
  isOpen: boolean,
  isSelected: boolean,
): L.DivIcon {
  const classes = [
    "sdsu-map-pin",
    BUSYNESS_PIN_CLASS[eatery.busyness],
    isOpen ? "" : "sdsu-map-pin--closed",
    isSelected ? "sdsu-map-pin--selected" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const label = isOpen ? `${Math.round(eatery.waitMinutes)}m` : "Closed";

  return L.divIcon({
    className: "sdsu-map-pin-wrapper",
    html: `<div class="${classes}"><span>${eatery.emoji}</span><span>${label}</span></div>`,
    iconSize: [72, 30],
    iconAnchor: [36, 15],
    popupAnchor: [0, -16],
  });
}

function MapViewController({
  eateries,
  selectedId,
  resetSignal,
  markerRefs,
}: {
  eateries: Eatery[];
  selectedId: string | null;
  resetSignal: number;
  markerRefs: React.RefObject<Map<string, L.Marker>>;
}) {
  const map = useMap();

  useEffect(() => {
    if (!selectedId) return;
    const target = eateries.find((e) => e.id === selectedId);
    if (!target) return;
    map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 17), {
      duration: 0.4,
    });
    markerRefs.current.get(selectedId)?.openPopup();
  }, [selectedId, eateries, map, markerRefs]);

  useEffect(() => {
    if (resetSignal === 0) return;
    map.closePopup();
    map.flyTo(SDSU_CENTER, SDSU_DEFAULT_ZOOM, { duration: 0.4 });
  }, [resetSignal, map]);

  return null;
}

export default function CampusMap({
  eateries,
  dealsByEatery,
  today,
  now,
  selectedId,
  resetSignal,
  onSelect,
}: {
  eateries: Eatery[];
  dealsByEatery: Map<string, Deal[]>;
  today: Weekday;
  now: Date;
  selectedId: string | null;
  resetSignal: number;
  onSelect: (id: string) => void;
}) {
  const markerRefs = useRef<Map<string, L.Marker>>(new Map());

  return (
    <div
      className="w-full overflow-hidden rounded-xl border border-border bg-surface"
      style={{ height: "clamp(420px, 60vh, 540px)" }}
    >
      <MapContainer
        center={SDSU_CENTER}
        zoom={SDSU_DEFAULT_ZOOM}
        minZoom={14}
        maxZoom={19}
        scrollWheelZoom
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapViewController
          eateries={eateries}
          selectedId={selectedId}
          resetSignal={resetSignal}
          markerRefs={markerRefs}
        />

        {eateries.map((eatery) => {
          const isOpen = isEateryOpenNow(eatery.hours, now);
          const todayHours = formatHoursRange(hoursForDay(eatery.hours, today));
          const deals = dealsByEatery.get(eatery.id) ?? [];

          return (
            <Marker
              key={eatery.id}
              position={[eatery.lat, eatery.lng]}
              icon={createEateryIcon(eatery, isOpen, selectedId === eatery.id)}
              ref={(marker) => {
                if (marker) {
                  markerRefs.current.set(eatery.id, marker);
                } else {
                  markerRefs.current.delete(eatery.id);
                }
              }}
              eventHandlers={{
                click: () => onSelect(eatery.id),
              }}
            >
              <Popup minWidth={230} maxWidth={270}>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold leading-tight">
                        {eatery.emoji} {eatery.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {eatery.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <BusynessBadge
                      level={eatery.busyness}
                      waitMinutes={eatery.waitMinutes}
                    />
                    <span
                      className={`rounded-full px-2 py-0.5 font-medium ${
                        isOpen
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "bg-surface-muted text-muted"
                      }`}
                    >
                      {isOpen ? "Open now" : "Closed"}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-muted">
                    <StarRating value={eatery.ratings.overall} />
                    <span>·</span>
                    <span>{priceLabel(eatery.priceLevel)}</span>
                    <span>·</span>
                    <span>{todayHours}</span>
                  </div>

                  {eatery.dietaryOptions.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {eatery.dietaryOptions.map((option) => (
                        <span
                          key={option}
                          className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] text-muted"
                        >
                          {DIETARY_LABEL[option]}
                        </span>
                      ))}
                      {deals.length > 0 ? (
                        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">
                          {deals.length} {deals.length === 1 ? "deal" : "deals"}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="pt-1">
                    <Link
                      href={`/eateries/${eatery.id}`}
                      className="font-medium text-accent hover:underline"
                    >
                      View menu &amp; details →
                    </Link>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

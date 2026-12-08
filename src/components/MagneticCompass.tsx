"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Compass, Navigation, ShieldAlert, SlidersHorizontal } from "lucide-react";

interface MagneticCompassProps {
  compact?: boolean;
}

type SensorStatus = "checking" | "live" | "permission-needed" | "demo";

interface DeviceOrientationEventWithWebkit extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface DeviceOrientationConstructorWithPermission {
  requestPermission?: () => Promise<"granted" | "denied">;
}

function getCardinalDirection(deg: number): { code: string; label: string } {
  const normalized = ((deg % 360) + 360) % 360;
  const dirs = [
    { code: "N", label: "North" },
    { code: "NE", label: "Northeast" },
    { code: "E", label: "East" },
    { code: "SE", label: "Southeast" },
    { code: "S", label: "South" },
    { code: "SW", label: "Southwest" },
    { code: "W", label: "West" },
    { code: "NW", label: "Northwest" },
  ];
  const index = Math.round(normalized / 45) % 8;
  return dirs[index];
}

export default function MagneticCompass({ compact = false }: MagneticCompassProps) {
  const [heading, setHeading] = useState<number>(38);
  const [status, setStatus] = useState<SensorStatus>("checking");

  const handleOrientation = useCallback((event: Event) => {
    const e = event as DeviceOrientationEventWithWebkit;
    let nextHeading: number | null = null;

    if (typeof e.webkitCompassHeading === "number") {
      nextHeading = Math.round(e.webkitCompassHeading);
    } else if (typeof e.alpha === "number") {
      nextHeading = Math.round((360 - e.alpha) % 360);
    }

    if (nextHeading !== null && !Number.isNaN(nextHeading)) {
      setHeading(((nextHeading % 360) + 360) % 360);
      setStatus("live");
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("DeviceOrientationEvent" in window)) {
      setStatus("demo");
      return;
    }

    const DeviceOrientationCtor =
      window.DeviceOrientationEvent as unknown as DeviceOrientationConstructorWithPermission;

    if (typeof DeviceOrientationCtor.requestPermission === "function") {
      setStatus("permission-needed");
      return;
    }

    let received = false;
    const onFirstReading = (event: Event) => {
      const e = event as DeviceOrientationEventWithWebkit;
      if (typeof e.webkitCompassHeading === "number" || typeof e.alpha === "number") {
        received = true;
        handleOrientation(event);
      }
    };

    window.addEventListener("deviceorientationabsolute", onFirstReading, true);
    window.addEventListener("deviceorientation", onFirstReading, true);

    const fallbackTimer = setTimeout(() => {
      if (!received) {
        setStatus("demo");
      }
    }, 1200);

    return () => {
      clearTimeout(fallbackTimer);
      window.removeEventListener("deviceorientationabsolute", onFirstReading, true);
      window.removeEventListener("deviceorientation", onFirstReading, true);
    };
  }, [handleOrientation]);

  const requestSensorPermission = async () => {
    try {
      const DeviceOrientationCtor =
        window.DeviceOrientationEvent as unknown as DeviceOrientationConstructorWithPermission;
      if (typeof DeviceOrientationCtor.requestPermission === "function") {
        const result = await DeviceOrientationCtor.requestPermission();
        if (result === "granted") {
          window.addEventListener("deviceorientation", handleOrientation, true);
          setStatus("live");
        } else {
          setStatus("demo");
        }
      }
    } catch {
      setStatus("demo");
    }
  };

  const cardinal = getCardinalDirection(heading);
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#082B49] text-cyan-300">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#082B49]">Marine Magnetic Compass</h3>
            <p className="text-xs text-slate-500">
              {status === "live"
                ? "Live device orientation sensor active"
                : status === "permission-needed"
                ? "Tap Enable Sensor to use device compass"
                : "Demo Mode — Orientation sensor unavailable on this device"}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            status === "live"
              ? "bg-teal-50 text-teal-700"
              : "bg-amber-50 text-amber-700"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              status === "live" ? "bg-teal-500" : "bg-amber-500"
            }`}
          />
          {status === "live" ? "Live Sensor" : "Demo Mode"}
        </span>
      </div>

      {/* Compass Dial */}
      <div className={`mt-5 flex flex-col items-center ${compact ? "gap-4" : "gap-5"}`}>
        <div
          className={`relative flex items-center justify-center rounded-full bg-gradient-to-b from-[#061A2E] via-[#082B49] to-[#0A3A60] p-3 shadow-xl ring-4 ring-slate-100 ${
            compact ? "h-52 w-52" : "h-60 w-60 sm:h-64 sm:w-64"
          }`}
        >
          {/* Inner dial */}
          <div className="relative flex h-full w-full items-center justify-center rounded-full border border-cyan-400/25 bg-[#07223B]/90">
            {/* Degree ticks */}
            {ticks.map((deg) => {
              const isMajor = deg % 90 === 0;
              const isMid = deg % 45 === 0 && !isMajor;
              return (
                <div
                  key={deg}
                  className="absolute inset-0 flex justify-center"
                  style={{ transform: `rotate(${deg}deg)` }}
                >
                  <div
                    className={`rounded-full ${
                      isMajor
                        ? "mt-1.5 h-3 w-0.5 bg-cyan-300"
                        : isMid
                        ? "mt-1.5 h-2 w-0.5 bg-sky-300/60"
                        : "mt-2 h-1.5 w-px bg-sky-200/30"
                    }`}
                  />
                </div>
              );
            })}

            {/* Cardinal & Intercardinal Labels */}
            <span className="absolute top-4 text-xs font-bold tracking-wider text-rose-400">N</span>
            <span className="absolute right-4 text-xs font-bold text-sky-100">E</span>
            <span className="absolute bottom-4 text-xs font-bold text-sky-100">S</span>
            <span className="absolute left-4 text-xs font-bold text-sky-100">W</span>

            <span className="absolute right-8 top-8 text-[10px] font-semibold text-sky-300/80">NE</span>
            <span className="absolute bottom-8 right-8 text-[10px] font-semibold text-sky-300/80">SE</span>
            <span className="absolute bottom-8 left-8 text-[10px] font-semibold text-sky-300/80">SW</span>
            <span className="absolute left-8 top-8 text-[10px] font-semibold text-sky-300/80">NW</span>

            {/* Rotating Needle */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out"
              style={{ transform: `rotate(${heading}deg)` }}
            >
              <div className="relative flex h-36 w-4 flex-col items-center justify-between">
                {/* North tip (Red/Coral) */}
                <div
                  className="h-16 w-0 border-b-[64px] border-l-[7px] border-r-[7px] border-b-rose-500 border-l-transparent border-r-transparent drop-shadow"
                  aria-hidden="true"
                />
                {/* South tip (Aqua/White) */}
                <div
                  className="h-16 w-0 border-l-[7px] border-r-[7px] border-t-[64px] border-l-transparent border-r-transparent border-t-cyan-200/90"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Center Hub */}
            <div className="z-10 flex h-12 w-12 flex-col items-center justify-center rounded-full border border-cyan-300/40 bg-[#082B49] text-white shadow-inner">
              <span className="text-xs font-bold leading-none">{heading}°</span>
              <span className="mt-0.5 text-[10px] font-semibold text-cyan-300">{cardinal.code}</span>
            </div>
          </div>
        </div>

        {/* Heading Readout */}
        <div className="w-full rounded-xl bg-slate-50 px-4 py-3 text-center">
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#082B49]">
            <Navigation className="h-4 w-4 text-[#087E9E]" />
            <span>
              Heading {heading}° {cardinal.code} ({cardinal.label})
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Demo heading for interface preview only. Not intended for marine navigation.
          </p>
        </div>

        {/* Permission or Demo Controls */}
        {status === "permission-needed" && (
          <button
            type="button"
            onClick={requestSensorPermission}
            className="w-full rounded-xl bg-[#087E9E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066985]"
          >
            Enable Device Compass Sensor
          </button>
        )}

        {status === "demo" && (
          <div className="w-full space-y-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span className="flex items-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#087E9E]" />
                Demo Heading Control
              </span>
              <span className="font-mono font-semibold text-[#082B49]">{heading}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={359}
              value={heading}
              onChange={(e) => setHeading(Number(e.target.value))}
              aria-label="Adjust demo compass heading"
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#087E9E]"
            />
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { label: "N (0°)", val: 0 },
                { label: "E (90°)", val: 90 },
                { label: "S (180°)", val: 180 },
                { label: "W (270°)", val: 270 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setHeading(preset.val)}
                  className="rounded-lg border border-slate-200 bg-white py-1 text-xs font-medium text-slate-700 transition hover:border-[#087E9E] hover:text-[#087E9E]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <p className="flex items-start gap-1.5 text-[11px] text-slate-500">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
              Simulated demo heading. Not live GPS or magnetic sensor data.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

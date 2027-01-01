"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

type Props = { inputClass: string; labelClass: string };

export function SupplyFields({ inputClass, labelClass }: Props) {
  const [type, setType] = useState("");
  return (
    <fieldset className="space-y-3">
      <legend className={labelClass}>Order type (optional)</legend>
      <div className="grid grid-cols-2 gap-2">
        {["Bulk Order", "Regular Supply"].map(option => (
          <button key={option} type="button" aria-pressed={type === option}
            onClick={() => setType(type === option ? "" : option)}
            className="min-h-11 rounded-lg border border-green-700 px-2 text-sm font-semibold text-green-800 aria-pressed:bg-green-700 aria-pressed:text-white">
            {option}
          </button>
        ))}
      </div>
      <input type="hidden" name="requirementType" value={type} />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={labelClass}>
          {type === "Regular Supply" ? "Units per delivery *" : type ? "Quantity *" : "Quantity (optional)"}
          <input name="quantity" type="number" inputMode="numeric" min={1} max={2147483647}
            step={1} required={!!type} className={inputClass} placeholder="Number of units" />
        </label>
        {type === "Bulk Order" && (
          <label className={labelClass}>Requested delivery date
            <input className={inputClass} type="date" name="deliveryDate" />
          </label>
        )}
        {type === "Regular Supply" && (
          <label className={labelClass}>Delivery frequency *
            <select name="supplyFrequency" className={inputClass} defaultValue="" required>
              <option value="">Select frequency</option>
              {["Weekly", "Monthly", "Quarterly"].map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
        )}
      </div>
    </fieldset>
  );
}

export function LocationFields({ inputClass, labelClass }: Props) {
  const [pin, setPin] = useState<GeolocationCoordinates | null>(null);
  const [share, setShare] = useState(false);
  const [notice, setNotice] = useState("");
  const request = useRef(0);
  const [waiting, setWaiting] = useState(false);
  useEffect(() => () => { request.current++; }, []);

  function clear() {
    request.current++;
    setShare(false);
    setPin(null);
    setWaiting(false);
    setNotice("");
  }

  function detect() {
    if (!navigator.geolocation) {
      setNotice("Location is unavailable. You can enter an address below.");
      return;
    }
    const attempt = ++request.current;
    setWaiting(true);
    setNotice("Finding your location…");
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (attempt !== request.current) return;
      setWaiting(false);
      setPin(coords);
      setNotice("Location found. Confirm below to include this pin with your enquiry.");
    }, () => {
      if (attempt !== request.current) return;
      setWaiting(false);
      setNotice("Could not get your location. Enter your address below or try again.");
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
  }

  return (
    <details className="rounded-xl border border-gray-200 p-3 text-sm">
      <summary className="cursor-pointer font-semibold text-green-800">Delivery or service location (optional)</summary>
      <div className="mt-3 grid gap-3 sm:grid-cols-2" onChange={clear}>
        <label className={labelClass + " sm:col-span-2"}>Street address
          <input name="address" autoComplete="street-address" maxLength={300} className={inputClass} />
        </label>
        <label className={labelClass}>Area
          <input name="area" autoComplete="address-level3" maxLength={100} className={inputClass} />
        </label>
        <label className={labelClass}>City
          <input name="city" autoComplete="address-level2" maxLength={100} className={inputClass} />
        </label>
        <label className={labelClass}>PIN code
          <input name="pincode" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} className={inputClass} />
        </label>
      </div>
      <button type="button" onClick={pin || waiting ? clear : detect}
        className="inline-flex min-h-11 items-center gap-2 font-semibold text-green-800">
        <MapPin size={16} />{pin ? "Remove pin" : waiting ? "Cancel detection" : "Detect my location"}
      </button>
      <p role="status" className="text-xs text-gray-600">{notice}</p>
      {pin && (
        <div className="mt-2 rounded-lg bg-green-50 p-3 text-xs">
          <p>{pin.latitude.toFixed(5)}, {pin.longitude.toFixed(5)} · Accuracy about {Math.ceil(pin.accuracy)} m</p>
          <label className="mt-2 flex items-center gap-2">
            <input type="checkbox" name="shareCoordinates" value="yes" checked={share} onChange={e => setShare(e.target.checked)} />
            Share this precise location with Ashmiti Enterprise when I submit.
          </label>
          <input disabled={!share} type="hidden" name="latitude" value={pin.latitude} />
          <input disabled={!share} type="hidden" name="longitude" value={pin.longitude} />
          <input disabled={!share} type="hidden" name="accuracy" value={pin.accuracy} />
        </div>
      )}
    </details>
  );
}

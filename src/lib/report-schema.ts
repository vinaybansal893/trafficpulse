/**
 * Rules every traffic report must pass, for guests and registered citizens alike.
 * The form uses this in the browser; the server will run the SAME schema again before
 * saving, because checks in the browser can be bypassed.
 */
import { z } from "zod";

import { getCity } from "./regions";

export const MAX_PHOTOS = 3;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

const photoSchema = z.object({
  name: z.string().max(255),
  size: z.number().int().positive().max(MAX_PHOTO_BYTES, "Each photo must be 5 MB or smaller"),
  type: z.string().refine((value) => PHOTO_TYPES.includes(value), "Photos must be JPEG, PNG or WebP"),
});

export const reportInputSchema = z.object({
  type: z.enum(["congestion", "accident", "roadblock", "road_condition", "incident"]),
  severity: z.enum(["severe", "heavy", "moderate", "clear"]),
  cityId: z.string().refine((value) => getCity(value) !== undefined, "Choose a city from the list"),
  latitude: z.number("Place a pin on the map or use your location").min(-90).max(90),
  longitude: z.number("Place a pin on the map or use your location").min(-180).max(180),
  /** How the coordinates were obtained: the device (with permission) or a pin placed by hand. */
  locationSource: z.enum(["device", "manual"]),
  locationText: z.string().trim().max(200, "Keep the location note under 200 characters"),
  details: z.string().trim().max(1000, "Keep the details under 1000 characters"),
  photos: z.array(photoSchema).max(MAX_PHOTOS, `Attach up to ${MAX_PHOTOS} photos`),
});

export type ReportInput = z.infer<typeof reportInputSchema>;

/**
 * Tracking codes look like TP-XXXX-XXXX-XXXX. They are created on the server from a secure
 * random source; this only checks the shape of what a visitor typed.
 */
export const trackingCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^TP(-[A-Z0-9]{4}){3}$/, "Tracking codes look like TP-XXXX-XXXX-XXXX");

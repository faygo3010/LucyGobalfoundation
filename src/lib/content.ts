// The parts of the site the admin panel can edit: the current appeal, the
// gallery and the donation details. site-config.ts holds the defaults;
// anything saved in the admin panel overrides them.
import { unstable_cache } from "next/cache";
import {
  appeal as defaultAppeal,
  gallery as defaultGallery,
  defaultDonationDetails,
  type GalleryItem,
} from "@/lib/site-config";
import { getJSON } from "@/lib/store";

export type Appeal = typeof defaultAppeal;

export type StoredContent = {
  appeal?: Partial<Appeal>;
  gallery?: GalleryItem[];
  details?: { donationDetails?: string };
};

export const CONTENT_KEY = "content";
export const CONTENT_TAG = "content";

export async function readStoredContent(): Promise<StoredContent> {
  return (await getJSON<StoredContent>(CONTENT_KEY)) ?? {};
}

/** Everything the public pages need, with admin edits applied. */
export const getContent = unstable_cache(
  async () => {
    const stored = await readStoredContent();
    return {
      appeal: { ...defaultAppeal, ...stored.appeal } as Appeal,
      gallery: stored.gallery ?? defaultGallery,
      details: {
        donationDetails: stored.details?.donationDetails || defaultDonationDetails,
      },
    };
  },
  ["site-content"],
  { tags: [CONTENT_TAG] },
);

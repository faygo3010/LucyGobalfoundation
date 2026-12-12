"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import {
  ADMIN_COOKIE,
  SESSION_SECONDS,
  createSessionToken,
  passwordMatches,
} from "@/lib/admin-token";
import { requireAdmin } from "@/lib/admin-auth";
import { CONTENT_KEY, CONTENT_TAG, readStoredContent, type Appeal } from "@/lib/content";
import { ENQUIRY_STATUSES, deleteEnquiry, updateEnquiry, type EnquiryStatus } from "@/lib/enquiries";
import { setJSON } from "@/lib/store";
import { saveImage } from "@/lib/uploads";
import { gallery as defaultGallery, type GalleryItem } from "@/lib/site-config";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/admin",
};

// ---- helpers ----------------------------------------------------------------

const text = (fd: FormData, name: string, max = 2000) => {
  const v = fd.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
};

/** One item per line, blank lines dropped. */
const lines = (fd: FormData, name: string) =>
  text(fd, name, 4000)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "photo";

/** Runs a save; on failure, comes back to the page with the reason. */
async function attempt(back: string, fn: () => Promise<void>) {
  let error = "";
  try {
    await fn();
  } catch (err) {
    console.error(err);
    error = err instanceof Error ? err.message : "Something went wrong.";
  }
  // redirect() works by throwing, so it stays outside the try.
  redirect(error ? `${back}?error=${encodeURIComponent(error)}` : `${back}?saved=1`);
}

/** Rebuild the public pages so edits show straight away. */
function publish() {
  updateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
}

// ---- login ------------------------------------------------------------------

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!process.env.ADMIN_PASSWORD) {
    return { error: "No admin password set yet. Add ADMIN_PASSWORD in Vercel's environment variables." };
  }
  if (!(await passwordMatches(text(formData, "password", 200)))) {
    await new Promise((r) => setTimeout(r, 800)); // slows down guessing
    return { error: "That password isn't right." };
  }
  (await cookies()).set(ADMIN_COOKIE, await createSessionToken(), {
    ...COOKIE_OPTIONS,
    maxAge: SESSION_SECONDS,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: COOKIE_OPTIONS.path });
  redirect("/admin/login");
}

// ---- enquiries --------------------------------------------------------------

export async function saveEnquiry(formData: FormData) {
  await requireAdmin();
  const status = text(formData, "status") as EnquiryStatus;
  const back = text(formData, "back") || "/admin";
  await attempt(back.split("?")[0], async () => {
    if (!ENQUIRY_STATUSES.includes(status)) throw new Error("Unknown status.");
    await updateEnquiry(text(formData, "id", 100), { status, notes: text(formData, "notes") });
  });
}

export async function removeEnquiry(formData: FormData) {
  await requireAdmin();
  await attempt("/admin", () => deleteEnquiry(text(formData, "id", 100)));
}

// ---- appeal & donation details ----------------------------------------------

export async function saveAppeal(formData: FormData) {
  await requireAdmin();
  await attempt("/admin/appeal", async () => {
    // One gift per line, written "amount | what it provides".
    const gifts = lines(formData, "gifts").map((l) => {
      const [amount, ...rest] = l.split("|");
      const item = rest.join("|").trim();
      return item
        ? { amount: amount.trim(), item }
        : { amount: "", item: amount.trim() };
    });
    const appeal: Appeal = {
      active: formData.get("active") === "on",
      label: text(formData, "label", 80),
      headline: text(formData, "headline", 80),
      summary: text(formData, "summary", 600),
      target: text(formData, "target", 60),
      gifts,
      terms: text(formData, "terms", 600),
    };
    if (!appeal.label || !appeal.headline) throw new Error("The label and headline can't be empty.");
    const stored = await readStoredContent();
    await setJSON(CONTENT_KEY, { ...stored, appeal });
    publish();
  });
}

export async function saveDetails(formData: FormData) {
  await requireAdmin();
  await attempt("/admin/appeal", async () => {
    const stored = await readStoredContent();
    // Empty means "use the default from site-config".
    await setJSON(CONTENT_KEY, {
      ...stored,
      details: { donationDetails: text(formData, "donationDetails", 1500) || undefined },
    });
    publish();
  });
}

// ---- gallery ----------------------------------------------------------------

export async function saveGalleryItem(formData: FormData) {
  await requireAdmin();
  await attempt("/admin/gallery", async () => {
    const title = text(formData, "title", 80);
    if (!title) throw new Error("The title can't be empty.");

    const stored = await readStoredContent();
    const list: GalleryItem[] = [...(stored.gallery ?? defaultGallery)];
    const originalSlug = text(formData, "originalSlug", 100);
    const index = list.findIndex((w) => w.slug === originalSlug);

    let slug = index >= 0 ? originalSlug : slugify(title);
    if (index < 0) {
      // Keep slugs unique when two photos share a title.
      for (let n = 2; list.some((w) => w.slug === slug); n++) slug = `${slugify(title)}-${n}`;
    }

    let image = text(formData, "existingImage", 500);
    const file = formData.get("image");
    if (file instanceof File && file.size > 0) image = await saveImage(file, slug);
    if (!image) throw new Error("Please choose a photo to upload.");

    const item: GalleryItem = {
      slug,
      title,
      location: text(formData, "location", 80),
      summary: text(formData, "summary", 600),
      image,
      alt: text(formData, "alt", 200) || title,
    };

    if (index >= 0) list[index] = item;
    else list.unshift(item); // newest first

    await setJSON(CONTENT_KEY, { ...stored, gallery: list });
    publish();
  });
}

export async function removeGalleryItem(formData: FormData) {
  await requireAdmin();
  await attempt("/admin/gallery", async () => {
    const slug = text(formData, "slug", 100);
    const stored = await readStoredContent();
    const list = (stored.gallery ?? defaultGallery).filter((w) => w.slug !== slug);
    await setJSON(CONTENT_KEY, { ...stored, gallery: list });
    publish();
  });
}

export async function moveGalleryItem(formData: FormData) {
  await requireAdmin();
  await attempt("/admin/gallery", async () => {
    const slug = text(formData, "slug", 100);
    const dir = text(formData, "dir") === "up" ? -1 : 1;
    const stored = await readStoredContent();
    const list = [...(stored.gallery ?? defaultGallery)];
    const i = list.findIndex((w) => w.slug === slug);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    await setJSON(CONTENT_KEY, { ...stored, gallery: list });
    publish();
  });
}

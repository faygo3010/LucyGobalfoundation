import { readStoredContent } from "@/lib/content";
import { appeal as defaultAppeal, defaultDonationDetails } from "@/lib/site-config";
import { saveAppeal, saveDetails } from "@/app/admin/actions";
import { Button, Field, Notice, Panel, TextArea, type AdminSearchParams } from "@/components/admin/ui";

export default async function AppealPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const { saved, error } = await searchParams;
  const stored = await readStoredContent();
  const appeal = { ...defaultAppeal, ...stored.appeal };

  return (
    <>
      <h1 className="font-display text-4xl text-ink">Appeal &amp; donations</h1>
      <Notice saved={saved} error={error} />

      <Panel title="Current appeal">
        <form action={saveAppeal} className="grid gap-5">
          <label className="flex items-center gap-3 rounded-xl border border-hairline px-4 py-3">
            <input type="checkbox" name="active" defaultChecked={appeal.active} className="size-4 accent-[var(--signal)]" />
            <span className="text-[14px] text-ink">
              Appeal is live
              <span className="block text-[12px] text-ink/70">
                Untick to hide the appeal box on the homepage.
              </span>
            </span>
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="label" title="Small label" defaultValue={appeal.label} required />
            <Field name="headline" title="Headline" defaultValue={appeal.headline} required />
          </div>
          <TextArea name="summary" title="Summary" rows={3} defaultValue={appeal.summary} />
          <Field
            name="target"
            title="Target amount"
            defaultValue={appeal.target}
            placeholder="GHS 20,000"
            hint="Leave empty to hide the target."
          />
          <TextArea
            name="gifts"
            title="What a gift provides (one per line)"
            rows={5}
            defaultValue={appeal.gifts
              .map((g) => (g.amount ? `${g.amount} | ${g.item}` : g.item))
              .join("\n")}
            hint="Write each line as: GHS 50 | A set of exercise books and pens"
          />
          <TextArea
            name="terms"
            title="Small print"
            rows={2}
            defaultValue={appeal.terms}
          />
          <div>
            <Button type="submit">Save appeal</Button>
          </div>
        </form>
      </Panel>

      <Panel title="Donation details">
        <form action={saveDetails} className="grid gap-5">
          <TextArea
            name="donationDetails"
            title="How to give (one line each)"
            rows={5}
            defaultValue={stored.details?.donationDetails ?? defaultDonationDetails}
            hint="Shown on the Get involved page: Mobile Money number, bank details. Clear it to go back to the default."
          />
          <div>
            <Button type="submit">Save donation details</Button>
          </div>
        </form>
      </Panel>
    </>
  );
}

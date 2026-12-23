# Hidden Sections

**Date hidden:** December 22, 2026, per Ashton.

**What was hidden:** Process ("How We Work" / "Our Process") and Resources (the
blog hub). Both were removed from the homepage and navigation only. No route or
component was deleted, and both pages still load if visited directly.

> **Two copies of the source.** Next.js serves routes from `app/`, while the
> `@/` import alias resolves to `src/`. Every edit below was made to both
> copies, and every restore must be too. Edit `src/`, then run from the project root:
>
> ```bash
> for d in app components lib; do cp -r src/$d/. $d/; diff -r $d src/$d && echo "$d identical"; done
> ```

## What changed

| Files (root and src) | Process | Resources |
| --- | --- | --- |
| `app/page.tsx`, `src/app/page.tsx` | Removed the "Our Process" section, its `/our-process` link, and the `ProcessSteps` import | No Resources section existed |
| `components/Header.tsx`, `src/components/Header.tsx` | Removed "Process" → `/our-process` from `navLinks` | Removed "Resources" → `/resources` from `navLinks` |
| `components/MobileMenu.tsx`, `src/components/MobileMenu.tsx` | Removed "Process" → `/our-process` from `navLinks` | Removed "Resources" → `/resources` from `navLinks` |
| `components/Footer.tsx`, `src/components/Footer.tsx` | Removed "Our Process" → `/our-process` from the Company list | Removed "Resources" → `/resources` from the Company list |

No other visible page linked to either section.

## Where the preserved code lives

Each path exists in the root copy and under `src/`.

- **Process page:** `app/our-process/page.tsx`
- **Process steps grid:** `components/ProcessSteps.tsx`
- **Resources hub:** `app/resources/page.tsx`
- **Article:** `app/resources/how-to-choose-a-general-contractor-in-las-vegas/page.tsx`
- **Article list:** `lib/articles-data.ts`

The page copy and titles were cleaned up on the same date. The "Coming Soon"
topic list on `/resources` was replaced with an estimate call to action.

## Sitemap status

`/our-process`, `/resources`, and the article are **still in `app/sitemap.ts`**
and can still be indexed by search engines. To hide them from search as well,
remove `"/our-process"`, `"/resources"`, and `articleRoutes` from the sitemap,
and add `robots: { index: false, follow: true }` to each page's `metadata`.

## Restore Process

1. In `src/components/Header.tsx` and `src/components/MobileMenu.tsx`, add this to
   `navLinks` after Projects:
   ```tsx
   { href: "/our-process", label: "Process" },
   ```
2. In `src/components/Footer.tsx`, add this to the Company list after About:
   ```tsx
   <li><Link href="/our-process" className="hover:text-gold-400 transition-colors">Our Process</Link></li>
   ```
3. In `src/app/page.tsx`, add the import:
   ```tsx
   import ProcessSteps from "@/components/ProcessSteps";
   ```
4. In the same file, add this section between "WHY G3P" and "FEATURED PROJECTS":
   ```tsx
   {/* PROCESS */}
   <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
     <SectionHeading
       eyebrow="How We Work"
       title="Our Process"
       description="Transparency creates trust. Here's exactly what to expect from consult to completion."
     />
     <div className="mt-14">
       <ProcessSteps />
     </div>
     <div className="mt-10">
       <Link
         href="/our-process"
         className="text-xs font-medium tracking-[0.14em] uppercase text-ink-950 hover:text-gold-700"
       >
         See the Full Process →
       </Link>
     </div>
   </section>
   ```
5. Run the copy command above, then `npm run build`.

## Restore Resources

1. In `src/components/Header.tsx` and `src/components/MobileMenu.tsx`, add this to
   `navLinks` after About:
   ```tsx
   { href: "/resources", label: "Resources" },
   ```
2. In `src/components/Footer.tsx`, add this to the Company list before Contact:
   ```tsx
   <li><Link href="/resources" className="hover:text-gold-400 transition-colors">Resources</Link></li>
   ```
3. Run the copy command above, then `npm run build`.

## Also hidden: Nevada contractor license number

The number is not known yet. `license` in `src/lib/site-config.ts` and
`lib/site-config.ts` is set to `"TODO: Add NV Contractor License #"`, and the
footer omits the license text while the value is empty or starts with `TODO`.

To publish it, verify the number with the Nevada State Contractors Board, then
replace the value in both files with the number only. The footer will show
"NV License #…" automatically. Do not add "Licensed & Insured" claims until both
the license and insurance are confirmed.

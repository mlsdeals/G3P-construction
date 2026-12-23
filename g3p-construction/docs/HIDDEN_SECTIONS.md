# Hidden Sections

> **After the obsidian-and-gold redesign (December 23, 2026):** the snippets below
> already use the new dark palette. Three locations changed:
>
> - Header and mobile menu links now share one `navLinks` list in
>   `src/components/NavLinks.tsx`. Edit that instead of `Header.tsx` and `MobileMenu.tsx`.
> - Footer links use `className="tap"`.
> - `HeroArt` was removed. Leave it out of the Final CTA snippet.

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
   <li><Link href="/our-process" className="hover:text-gold-light transition-colors">Our Process</Link></li>
   ```
3. In `src/app/page.tsx`, add the import:
   ```tsx
   import ProcessSteps from "@/components/ProcessSteps";
   ```
4. In the same file, add this section between "WHY G3P" and "FEATURED PROJECTS":
   ```tsx
   {/* PROCESS */}
   <section className="shell py-16 sm:py-20 lg:py-24">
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
         className="text-xs font-medium tracking-[0.14em] uppercase text-chrome hover:text-gold-light"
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
   <li><Link href="/resources" className="hover:text-gold-light transition-colors">Resources</Link></li>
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

---

# December 23, 2026: Services, About, and Contact hidden; homepage simplified

**What was hidden:** Services, About, and Contact were removed from the header
nav, mobile menu, and footer. Process and Resources stay hidden (see above). No
route or component was deleted: `/services`, the individual service pages,
`/about`, and `/contact` still load if visited directly, are still in the
sitemap, and are still linked from some inner pages.

The nav is now Projects and Legacy Warranty only. "Request Estimate" links in the
header and mobile menu point to `/#estimate` instead of `/contact`.

## Files changed

Edit `src/`, then mirror to the root copy:

```bash
for d in app components lib; do rm -rf $d && cp -r src/$d $d; done
for d in app components lib; do diff -rq $d src/$d; done   # should print nothing
```

| File (`src/` and root copy) | Change |
| --- | --- |
| `components/Header.tsx` | Removed Services, About, Contact from `navLinks`; added Legacy Warranty; estimate links go to `/#estimate`; logo is now a plain `<img>` |
| `components/MobileMenu.tsx` | Same `navLinks` change; the estimate button goes to `/#estimate` |
| `components/Footer.tsx` | Removed the Services column, the About and Contact links, the description, and the service area line; added Legacy Warranty |
| `app/page.tsx` | Removed TrustBar, Core Services, Why G3P, Who We Work With, Service Area, and the final CTA; added Legacy Warranty and Contact & Estimate |

## Restore Services, About, or Contact

1. **Header and mobile menu.** In `src/components/Header.tsx` and
   `src/components/MobileMenu.tsx`, add any of these to `navLinks`:
   ```tsx
   { href: "/services", label: "Services" },
   { href: "/about", label: "About" },
   { href: "/contact", label: "Contact" },
   ```
2. **Footer: About and Contact.** In `src/components/Footer.tsx`, add to the list
   that holds Projects:
   ```tsx
   <li><Link href="/about" className="tap">About</Link></li>
   <li><Link href="/contact" className="tap">Contact</Link></li>
   ```
3. **Footer: Services column.** Add the import, then the list next to the others:
   ```tsx
   import { services } from "@/lib/services-data";
   ```
   ```tsx
   <ul className="space-y-2.5 text-sm">
     {services.map((s) => (
       <li key={s.slug}>
         <Link href={`/services/${s.slug}`} className="tap">{s.shortName}</Link>
       </li>
     ))}
   </ul>
   ```
4. **Estimate links (optional).** Change `/#estimate` back to `/contact` in both
   nav components.
5. Mirror to root, then `npm run build`.

## Restore homepage sections

Paste any section below into the returned JSX of `src/app/page.tsx`, add its
imports, mirror to root, and build. The full earlier page is also in git:
`git show b78160b:g3p-construction/src/app/page.tsx`.

### TrustBar

Add `import TrustBar from "@/components/TrustBar";` and place this after the hero:

```tsx
<TrustBar />
```

### Core Services

Imports: `ServiceCard` from `@/components/ServiceCard` and `services` from `@/lib/services-data`.

```tsx
{/* CORE SERVICES */}
<section className="shell py-16 sm:py-20 lg:py-24">
  <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
    <SectionHeading
      eyebrow="What We Do"
      title="One team, accountable for the whole job."
      description="Whether you're remodeling the home you love or preparing a property to sell or lease, G3P manages the work from first site walk to final walkthrough."
    />
    <Link
      href="/services"
      className="text-xs font-medium tracking-[0.14em] uppercase text-chrome hover:text-gold-light whitespace-nowrap"
    >
      View All Services →
    </Link>
  </div>
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
    {services.map((service, i) => (
      <ServiceCard key={service.slug} service={service} index={i} />
    ))}
  </div>
</section>
```

### Why G3P

No extra imports.

```tsx
{/* WHY G3P */}
<section className="border-b border-chrome/[0.14] py-16 sm:py-20 lg:py-24">
  <div className="shell">
    <SectionHeading
      eyebrow="Why G3P"
      title="Three principles. No exceptions."
    />
    <div className="mt-14 grid md:grid-cols-3 gap-px bg-chrome/[0.14]">
      {[
        {
          title: "Quality",
          body: "Materials, methods, and finish work chosen to last. We check the work at every phase, while problems are still easy to fix.",
        },
        {
          title: "Integrity",
          body: "A written scope, a schedule you can hold us to, and no change orders built without your approval.",
        },
        {
          title: "Results",
          body: "A finished project measured against the goal you started with: a home that works better or a property ready for market.",
        },
      ].map((item) => (
        <div key={item.title} className="bg-carbon p-10">
          <h3 className="font-display text-2xl text-gold">{item.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-silver">{item.body}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

### Who We Work With

No extra imports.

```tsx
{/* WHO WE WORK WITH */}
<section className="shell py-16 sm:py-20 lg:py-24">
  <SectionHeading eyebrow="Who We Work With" title="Your goals set the plan." />
  <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
    {[
      { title: "Homeowners", body: "Remodels planned around your household, your budget, and how you want to live." },
      { title: "Investors", body: "Flips and rental renovations scoped to your numbers and your exit." },
      { title: "Realtors", body: "A responsive construction partner for your listings and your clients." },
      { title: "Property Owners", body: "Repairs and upgrades that get a property ready to sell or lease." },
    ].map((item) => (
      <div key={item.title} className="border border-chrome/[0.14] p-7">
        <h3 className="font-display text-lg text-chrome">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-silver">{item.body}</p>
      </div>
    ))}
  </div>
</section>
```

### Service Area

No extra imports.

```tsx
{/* SERVICE AREA */}
<section className="border-y border-chrome/[0.14] bg-carbon/70 py-16 sm:py-20 lg:py-24">
  <div className="shell grid lg:grid-cols-2 gap-14 items-center">
    <div>
      <SectionHeading
        eyebrow="Service Area"
        title="Working across the Las Vegas Valley."
        description="We're based in Las Vegas and work on homes and investment properties throughout the valley. Not sure if you're in our area? Just ask."
      />
    </div>
    <div className="flex flex-wrap gap-3">
      {siteConfig.serviceAreas.map((area) => (
        <span
          key={area}
          className="border border-chrome/[0.14] px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase text-silver"
        >
          {area}
        </span>
      ))}
    </div>
  </div>
</section>
```

### Final CTA

```tsx
{/* FINAL CTA */}
<section className="border-b border-chrome/[0.14] py-20 sm:py-24 lg:py-28 relative overflow-hidden">
  <div className="relative shell text-center">
    <h2 className="font-display text-4xl sm:text-5xl leading-tight max-w-2xl mx-auto">
      Let&rsquo;s build something <span className="text-gold">better.</span>
    </h2>
    <p className="mt-5 text-silver max-w-md mx-auto">
      Tell us what you have in mind and we&rsquo;ll talk through scope, budget, and next steps.
    </p>
    <div className="mt-10">
      <CTAButton href="#estimate">
        Request a Project Estimate
      </CTAButton>
    </div>
  </div>
</section>
```

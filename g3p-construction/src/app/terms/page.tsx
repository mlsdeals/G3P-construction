import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalContact, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply to your use of the G3P Construction website, including estimate requests.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <LegalSection title="Acceptance of these terms">
        <p>
          These Terms of Use apply to the website operated by G3P Construction
          (&ldquo;G3P,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) in Las Vegas, Nevada. By using
          this website, you agree to these terms. If you do not agree, please do not use the
          website.
        </p>
      </LegalSection>

      <LegalSection title="Using this website">
        <p>
          You may use this website to learn about our services and to contact us about a project.
          You agree not to:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Submit false or misleading information, or impersonate another person</li>
          <li>Use the website for any unlawful purpose</li>
          <li>Interfere with the website or try to gain unauthorized access to it</li>
          <li>Use automated tools to send spam or misuse our forms</li>
        </ul>
      </LegalSection>

      <LegalSection title="Estimates and construction agreements">
        <p>
          Submitting a request through this website does not create a contract, reserve a place on
          our schedule, or obligate either of us to move forward. Estimates and any budget,
          pricing, or timeline information we share are not binding contracts, and they may
          change as site conditions, scope, materials, or permit requirements become known.
        </p>
        <p>
          Construction work is governed only by a written agreement signed by you and G3P. That
          agreement sets the scope, price, schedule, payment terms, and any warranties. If it
          conflicts with these terms or with anything on this website, the signed agreement
          controls.
        </p>
      </LegalSection>

      <LegalSection title="Website information">
        <p>
          Content on this website is general information, not legal, financial, engineering, or
          other professional advice for your property. We work to keep it accurate, but we do not
          promise that it is always complete, current, or free of errors. Projects shown here do
          not guarantee a particular result, cost, timeline, or investment return.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual property">
        <p>
          The text, logos, graphics, design, and other content on this website belong to G3P or
          are used with permission, and are protected by applicable law. You may view and print
          pages for personal, non-commercial use. Any other copying, distribution, or use
          requires our written permission.
        </p>
      </LegalSection>

      <LegalSection title="Privacy">
        <p>
          Our{" "}
          <Link href="/privacy" className="text-gold-700 hover:text-gold-600">
            Privacy Policy
          </Link>{" "}
          explains how we handle information submitted through this website.
        </p>
      </LegalSection>

      <LegalSection title="Third-party links">
        <p>
          This website may link to websites we do not control. We are not responsible for their
          content or practices, and a link is not an endorsement.
        </p>
      </LegalSection>

      <LegalSection title="Disclaimer and limitation of liability">
        <p>
          This website is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without
          warranties of any kind, express or implied, to the fullest extent permitted by law.
        </p>
        <p>
          To the fullest extent permitted by law, G3P is not liable for indirect, incidental,
          special, or consequential damages arising from your use of this website or your
          inability to use it. This section covers use of the website only. It does not limit
          rights or obligations under a signed construction agreement, or any liability that
          cannot be limited by law.
        </p>
      </LegalSection>

      <LegalSection title="Governing law">
        <p>
          These terms are governed by the laws of the State of Nevada, without regard to its
          conflict-of-law rules.
        </p>
      </LegalSection>

      <LegalSection title="Changes to these terms">
        <p>
          We may update these terms from time to time. The current version will be posted on this
          page with a revised &ldquo;Last updated&rdquo; date. Continued use of the website after
          an update means you accept the revised terms.
        </p>
      </LegalSection>

      <LegalSection title="Contact us">
        <p>For questions about these terms, contact:</p>
        <LegalContact />
      </LegalSection>
    </LegalPage>
  );
}

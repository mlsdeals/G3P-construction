import type { Metadata } from "next";
import LegalPage, { LegalContact, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How G3P Construction collects, uses, stores, and protects information submitted through this website.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        G3P Construction (&ldquo;G3P,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) is a construction
        and renovation company in Las Vegas, Nevada. This policy explains what information we
        collect through this website, how we use it, and the choices you have.
      </p>

      <LegalSection title="Information we collect">
        <p>When you submit our estimate request form, we collect the information you enter:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Your name, email address, and phone number</li>
          <li>The project address or ZIP code, if you provide it</li>
          <li>
            Project details, such as project type, approximate budget, desired start date, and
            your description of the work
          </li>
        </ul>
        <p>
          If you call or email us, we also receive the contact details and information you choose
          to share. Please don&rsquo;t send sensitive information, such as Social Security or
          bank account numbers, through the form.
        </p>
        <p>
          Like most websites, ours runs on hosting services that may automatically record basic
          technical information, such as IP address, browser type, and the time of a request, to
          deliver the site and keep it secure.
        </p>
      </LegalSection>

      <LegalSection title="How we use your information">
        <p>We use the information you provide to:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Respond to your request by phone or email</li>
          <li>Evaluate your project, arrange site visits, and prepare estimates</li>
          <li>Plan and carry out work you hire us to do</li>
          <li>Keep business records and meet legal obligations</li>
          <li>Protect the website against misuse and fraud</li>
        </ul>
      </LegalSection>

      <LegalSection title="Cookies and tracking">
        <p>
          We do not use advertising cookies on this website, and we do not knowingly allow third
          parties to track your activity across other websites through it. Because we don&rsquo;t
          track visitors this way, the site does not respond differently to browser &ldquo;Do Not
          Track&rdquo; signals. If we add analytics tools, we will update this policy.
        </p>
      </LegalSection>

      <LegalSection title="How we share information">
        <p>
          <strong>We do not sell your personal information.</strong> We share it only in these
          situations:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Service providers.</strong> Companies that provide website hosting, database
            storage, email, and similar services process information on our behalf.
          </li>
          <li>
            <strong>Project partners.</strong> We may share relevant details with subcontractors,
            suppliers, or permitting agencies when needed to estimate or perform your project.
          </li>
          <li>
            <strong>Legal reasons.</strong> We may disclose information when the law requires it
            or when necessary to protect our rights, our clients, or the public.
          </li>
          <li>
            <strong>Business transfers.</strong> Information may transfer to a successor if our
            business is sold or reorganized.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Storage and security">
        <p>
          Estimate requests are stored in a database hosted by a third-party cloud provider. We
          take reasonable steps to protect your information, but no website, database, or method
          of transmission is completely secure, and we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep information">
        <p>
          We keep information for as long as we need it to respond to your request, manage a
          project, maintain business records, resolve disputes, and meet legal obligations. You
          can ask us to delete it sooner, as described below.
        </p>
      </LegalSection>

      <LegalSection title="Your choices and rights">
        <p>
          You may ask to review, correct, or delete the personal information you submitted, or
          ask us to stop contacting you. You may also direct us not to sell your information,
          although we do not sell it. To make a request, use the contact details below. We may
          need to verify your identity first, and we may keep certain records where the law
          requires or permits it.
        </p>
      </LegalSection>

      <LegalSection title="Children's privacy">
        <p>
          This website is intended for adults. We do not knowingly collect personal information
          from children under 13. If you believe a child has sent us information, contact us and
          we will delete it.
        </p>
      </LegalSection>

      <LegalSection title="Links to other websites">
        <p>
          If this site links to a website we don&rsquo;t operate, that website&rsquo;s own
          privacy policy applies to your visit there.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          We may update this policy from time to time. We will post the current version on this
          page and revise the &ldquo;Last updated&rdquo; date above.
        </p>
      </LegalSection>

      <LegalSection title="Contact us">
        <p>For privacy questions or requests, contact:</p>
        <LegalContact />
      </LegalSection>
    </LegalPage>
  );
}

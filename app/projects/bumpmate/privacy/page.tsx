import type { Metadata } from "next";
import type { ReactNode } from "react";

import { BumpMateShell, Card, PageTitle, bumpmate, link, serif } from "../BumpMateShell";

export const metadata: Metadata = {
  title: "BumpMate — Privacy Policy",
  description:
    "How BumpMate, the week-by-week pregnancy app for partners, handles the due date, her name and everything you tick. It all stays on your iPhone.",
};

const sections: { heading: string; body: ReactNode }[] = [
  {
    heading: "What you tell BumpMate",
    body: (
      <>
        <p>BumpMate only needs one thing: the due date. Everything else is optional.</p>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>The due date, or the first day of her last period if you use that instead</li>
          <li>Her first name, if you add it, so the daily job can use it</li>
          <li>The birth date, once you tell BumpMate the baby has arrived</li>
          <li>Your reminder time and the app language</li>
        </ul>
      </>
    ),
  },
  {
    heading: "What BumpMate keeps",
    body: (
      <>
        <p>
          To show your progress, BumpMate keeps the jobs you&apos;ve ticked off, your streak, the badges you&apos;ve
          earned, your hospital bag checklist and your baby name shortlist.
        </p>
        <p className="mt-4">
          All of it is stored on your iPhone. There is no account, no sign-up and no BumpMate server, so we can&apos;t
          see any of it.
        </p>
      </>
    ),
  },
  {
    heading: "Widgets",
    body: (
      <p>
        The Home Screen widgets show the week, the baby&apos;s size, the countdown and today&apos;s job. They read these
        from a small shared space on your iPhone that only BumpMate can open. Tapping Done on the widget ticks the job
        on your iPhone, the same as in the app.
      </p>
    ),
  },
  {
    heading: "Reminders",
    body: (
      <p>
        If you allow notifications, BumpMate schedules your daily reminder on your iPhone at the time you pick. iOS
        delivers it. No push server is involved.
      </p>
    ),
  },
  {
    heading: "Share cards",
    body: (
      <p>
        Week cards and badge cards are drawn on your iPhone. They only go somewhere when you choose where to send them
        from the share sheet. BumpMate never asks for access to your photos.
      </p>
    ),
  },
  {
    heading: "Purchases",
    body: (
      <>
        <p>
          The week, the countdown, the baby&apos;s size and share cards are free. Everything else unlocks with the
          one-time Pregnancy Pass or the yearly plan, which starts with a 7-day free trial. Apple handles the payment
          through the App Store. We never see your card or payment details.
        </p>
        <p className="mt-4">
          Purchases are managed with RevenueCat. It receives your App Store purchase record and a random app
          identifier, so your purchase unlocks BumpMate and can be restored if you reinstall. It does not receive the
          due date, her name or anything you&apos;ve ticked. RevenueCat&apos;s use of that data is covered by its{" "}
          <a href="https://www.revenuecat.com/privacy" className={link}>
            privacy policy
          </a>
          .
        </p>
      </>
    ),
  },
  {
    heading: "Analytics and ads",
    body: (
      <p>
        BumpMate has no ads, no advertising trackers and no analytics service. If you&apos;ve chosen to share crash
        reports with app developers in iOS Settings, Apple may pass us anonymous crash reports. That&apos;s Apple&apos;s
        setting, and you can turn it off.
      </p>
    ),
  },
  {
    heading: "Links to sources",
    body: (
      <p>
        The weekly content cites medical organisations such as ACOG and the NHS. Tapping a source opens their website in
        your browser, where their own privacy policies apply.
      </p>
    ),
  },
  {
    heading: "What we never do",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Sell or rent your data</li>
        <li>Upload the due date, her name or anything you tick</li>
        <li>Show ads or share data with advertisers</li>
        <li>Ask you to create an account</li>
      </ul>
    ),
  },
  {
    heading: "Deleting your data",
    body: (
      <p>
        In BumpMate, open Settings → End tracking → End tracking and delete data. This removes the dates, her name,
        your progress, badges, checklist and name shortlist from your iPhone. Deleting the app removes everything too. A
        purchase stays with your Apple ID, so you can restore it later.
      </p>
    ),
  },
  {
    heading: "Not medical advice",
    body: (
      <p>
        BumpMate is general information and support for partners. It is not medical advice. If something feels wrong,
        call her midwife or doctor.
      </p>
    ),
  },
  {
    heading: "Children's privacy",
    body: (
      <p>
        BumpMate is not directed at children under 13, and we do not knowingly collect data from children under 13.
      </p>
    ),
  },
  {
    heading: "Changes to this policy",
    body: (
      <p>
        If this policy changes, we will update the effective date above. Continuing to use BumpMate after a change means
        you accept the updated policy.
      </p>
    ),
  },
];

export default function BumpMatePrivacyPage() {
  return (
    <BumpMateShell>
      <PageTitle eyebrow="Effective December 13, 2026" title="Privacy," accent="kept simple.">
        BumpMate (&ldquo;the app&rdquo;, &ldquo;we&rdquo;) is a week-by-week pregnancy app for partners, published by
        Gunal M. This page explains what BumpMate uses, where it stays, and what, if anything, leaves your iPhone.
      </PageTitle>

      <div className="rounded-3xl bg-[#A9521A] p-6 text-white sm:p-8">
        <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-white/60">The short version</p>
        <p className={`${serif} mt-3 text-2xl leading-snug sm:text-3xl`}>
          No account, no ads, no tracking. The due date, her name and everything you tick stay on your iPhone. The only
          thing that leaves is your App Store purchase record.
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {sections.map((section, i) => (
          <Card key={section.heading}>
            <div className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-10">
              <div className="flex items-baseline gap-3">
                <span className="text-[13px] tabular-nums text-[#A9521A]">{String(i + 1).padStart(2, "0")}</span>
                <h2 className={`${serif} text-xl tracking-[-0.01em]`}>{section.heading}</h2>
              </div>
              <div className="text-[15px] leading-relaxed text-[#67625E] sm:text-base">{section.body}</div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <p className={`${serif} text-xl`}>Questions about this policy?</p>
        <a
          href={`mailto:${bumpmate.email}`}
          className="inline-flex w-fit items-center rounded-full bg-[#A9521A] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8E4415]"
        >
          {bumpmate.email}
        </a>
      </Card>
    </BumpMateShell>
  );
}

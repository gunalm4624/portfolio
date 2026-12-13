import { ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { BumpMateShell, Card, PageTitle, bumpmate, link, serif } from "../BumpMateShell";

export const metadata: Metadata = {
  title: "BumpMate — Support",
  description: "Help and frequently asked questions for BumpMate, the week-by-week pregnancy app for partners.",
};

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "The due date is wrong, or it changed",
    answer: (
      <p>
        Open Settings (the gear on Home) and change the due date. Every week, card and reminder updates to match. If
        you only know the first day of her last period, BumpMate can work the due date out from that.
      </p>
    ),
  },
  {
    question: "How do I tick off today's job?",
    answer: (
      <p>
        Tap Done on the job card on Home. You can also tap Done on the medium BumpMate widget without opening the app.
        Each day you tick adds to your streak, and some streaks earn a badge.
      </p>
    ),
  },
  {
    question: "How do I add the widget?",
    answer: (
      <p>
        Touch and hold an empty spot on your Home Screen, tap Edit → Add Widget, then choose BumpMate. The small widget
        shows the week, the baby&apos;s size and the countdown. The medium one adds today&apos;s job and a Done
        button. There are Lock Screen widgets too.
      </p>
    ),
  },
  {
    question: "My daily reminder didn't arrive",
    answer: (
      <p>
        In BumpMate, open Settings and check that Daily reminder is on and the time is right. Then check iOS Settings →
        Notifications → BumpMate and make sure notifications are allowed. Focus modes can hold reminders back too.
      </p>
    ),
  },
  {
    question: "Can I change her name, or leave it out?",
    answer: (
      <p>
        Yes. Her name is optional and only used in your daily job. Change it or clear it in Settings → Her name.
      </p>
    ),
  },
  {
    question: "The baby has arrived. What now?",
    answer: (
      <p>
        Congratulations. Open Settings and tap Baby has arrived, then add the birth date. BumpMate switches to the
        first year, with jobs for new dads and partners, week by week.
      </p>
    ),
  },
  {
    question: "What's free, and what's in the Pregnancy Pass?",
    answer: (
      <p>
        The week, the countdown, the baby&apos;s size and share cards are free. The Pregnancy Pass is a one-time
        purchase that unlocks everything for the pregnancy and the first year. There&apos;s also a yearly plan with the
        same features.
      </p>
    ),
  },
  {
    question: "How does the free trial work, and how do I cancel?",
    answer: (
      <p>
        The yearly plan starts with a 7-day free trial for new subscribers. You&apos;re charged when it ends unless you
        cancel at least 24 hours before. To cancel, open iOS Settings → your name → Subscriptions → BumpMate. Deleting
        the app does not cancel a subscription. The Pregnancy Pass is paid once, so there&apos;s nothing to cancel.
      </p>
    ),
  },
  {
    question: "I paid, but BumpMate is still locked",
    answer: (
      <p>
        Open Settings and tap Restore purchases. Make sure you&apos;re signed in to the Apple ID you bought it with. If
        it still doesn&apos;t unlock, email me with the purchase date and I&apos;ll sort it out.
      </p>
    ),
  },
  {
    question: "I got a new iPhone. How do I get everything back?",
    answer: (
      <p>
        Install BumpMate, sign in to the same Apple ID and tap Restore purchases in Settings. Your purchase comes back.
        Your progress lives on your old iPhone, so it moves across only if you set up the new iPhone from a backup or
        with Quick Start.
      </p>
    ),
  },
  {
    question: "Can I use BumpMate in another language?",
    answer: <p>Yes. Open Settings → Language and pick yours. BumpMate speaks 28 languages.</p>,
  },
  {
    question: "Is this medical advice?",
    answer: (
      <p>
        No. BumpMate is general information and support for partners, with sources listed in Settings → Sources. If
        something feels wrong, call her midwife or doctor. In an emergency, call your local emergency number.
      </p>
    ),
  },
  {
    question: "How do I delete my data?",
    answer: (
      <p>
        Open Settings → End tracking → End tracking and delete data. This removes everything BumpMate has stored on your
        iPhone. See the{" "}
        <Link href={bumpmate.privacyHref} className={link}>
          Privacy Policy
        </Link>{" "}
        for exactly what that is.
      </p>
    ),
  },
];

export default function BumpMateSupportPage() {
  return (
    <BumpMateShell>
      <PageTitle eyebrow="Support" title="Need a hand?" accent="Start here.">
        Most answers are below. If yours isn&apos;t, email me and I&apos;ll get back to you, usually within a day or
        two.
      </PageTitle>

      <div className="rounded-3xl bg-[#A9521A] p-6 text-white sm:p-8">
        <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-white/60">Contact</p>
        <a
          href={`mailto:${bumpmate.email}?subject=BumpMate%20support`}
          className={`${serif} mt-3 block break-all text-2xl underline decoration-white/30 underline-offset-4 hover:decoration-white sm:text-3xl`}
        >
          {bumpmate.email}
        </a>
        <p className="mt-3 text-sm text-white/70">If you can, include your iPhone model and iOS version.</p>
      </div>

      <h2 className={`${serif} mt-12 text-3xl tracking-[-0.01em] sm:text-4xl`}>Common questions</h2>
      <div className="mt-5 flex flex-col gap-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl border border-[#1D1A17]/[0.07] bg-white px-6"
          >
            <summary
              className={`${serif} flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg [&::-webkit-details-marker]:hidden`}
            >
              {faq.question}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FBE7D8] text-[#A9521A] transition-transform group-open:rotate-180">
                <ChevronDown size={18} />
              </span>
            </summary>
            <div className="pb-6 text-[15px] leading-relaxed text-[#67625E] sm:text-base">{faq.answer}</div>
          </details>
        ))}
      </div>

      <Card className="mt-4">
        <p className="text-[15px] leading-relaxed text-[#67625E] sm:text-base">
          Still stuck? Email{" "}
          <a href={`mailto:${bumpmate.email}?subject=BumpMate%20support`} className={link}>
            {bumpmate.email}
          </a>{" "}
          with a short description of what happened. Your iPhone model and iOS version help me track it down faster.
        </p>
      </Card>
    </BumpMateShell>
  );
}

import React from 'react'

// Verbatim content from carqure.com/terms_and_conditions
export default function TermsAndConditions() {
  return (
    <main className="bg-white py-20">
      <article className="mx-auto max-w-4xl px-6">
        <h1 className="text-4xl font-black tracking-tight text-brand-ink">Terms and Conditions</h1>
        <p className="mt-3 text-sm font-semibold text-brand-ink-mute">Last Updated: November 17, 2025</p>

        <div className="mt-10 space-y-8 leading-8 text-brand-ink-soft">
          <section>
            <h2 className="text-2xl font-extrabold text-brand-ink">1. Acceptance and Scope of Agreement</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-brand-ink">1.1 Acceptance of Terms:</strong> By accessing or using the CarQure mobile
                application (the “App”) and/or booking any services through the platform, you acknowledge and agree to be bound
                by these Terms and Conditions (“T&C”).
              </li>
              <li>
                <strong className="text-brand-ink">1.2 Capacity and Eligibility:</strong> You affirm you are at least 18 years old
                and possess the legal capacity to enter into this agreement.
              </li>
              <li>
                <strong className="text-brand-ink">1.3 Updates:</strong> CarQure reserves the right to update or modify these T&Cs
                at any time. You will be notified of material changes, and continued use of the App constitutes acceptance of new T&Cs.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-brand-ink">2. Service Description and Platform Role</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-brand-ink">2.1 Role of CarQure:</strong> CarQure is a technology platform connecting
                customers with independent, third-party automotive service providers. CarQure is not the direct provider of services.
              </li>
              <li>
                <strong className="text-brand-ink">2.2 Service Providers:</strong> Service Partners are independent contractors,
                not employees or agents of CarQure. CarQure only facilitates booking and payment.
              </li>
              <li>
                <strong className="text-brand-ink">2.3 Booking Process:</strong> All bookings are subject to availability and
                confirmation by the Service Partner. Customers must provide accurate and complete vehicle information at booking.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-brand-ink">3. Payment, Estimation, and Customer Approval</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-brand-ink">3.1 Pricing and Fees:</strong> Prices are set by Service Partners. CarQure may
                charge a non-refundable booking or service fee, clearly indicated at booking.
              </li>
              <li>
                <strong className="text-brand-ink">3.2 Mandatory Estimation Process:</strong>
                <ul className="mt-2 list-[circle] space-y-2 pl-6">
                  <li>
                    The appointed Service Partner must conduct an inspection or assessment and provide a detailed Service Estimation
                    before beginning any service, unless it is a fixed-price package (e.g., oil change).
                  </li>
                  <li>The estimation must itemize all required parts, labor, and additional fees.</li>
                </ul>
              </li>
              <li>
                <strong className="text-brand-ink">3.3 Customer Approval Rights:</strong>
                <ul className="mt-2 list-[circle] space-y-2 pl-6">
                  <li>
                    The Customer has the right to review and approve the estimation; no additional work will proceed without
                    explicit documented approval through the App or designated channel.
                  </li>
                  <li>
                    Customer may choose to:
                    <ul className="mt-2 list-[square] space-y-1 pl-6">
                      <li><strong className="text-brand-ink">Fully Approve:</strong> Authorize all listed work.</li>
                      <li><strong className="text-brand-ink">Partially Approve:</strong> Authorize only selected items.</li>
                      <li><strong className="text-brand-ink">Decline:</strong> Reject the estimation and be liable only for the agreed diagnostic or call-out fee, if applicable.</li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <strong className="text-brand-ink">3.4 Unauthorized Charges:</strong> If the final invoice exceeds the approved
                estimate without further documented authorization, the Customer can dispute the excess amount.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-brand-ink">4. Cancellation and Rescheduling Policy</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-brand-ink">4.1 Customer-Initiated Cancellation:</strong>
                <ul className="mt-2 list-[circle] space-y-2 pl-6">
                  <li>
                    Cancellations made more than 24 hours before the scheduled appointment are eligible for a refund of any deposit,
                    excluding any non-refundable booking fee.
                  </li>
                  <li>
                    Cancellations made within 24 hours may incur a cancellation fee and result in forfeiture of any deposit or specific charge.
                  </li>
                </ul>
              </li>
              <li>
                <strong className="text-brand-ink">4.2 Service Partner-Initiated Cancellation:</strong> If the Service Partner cancels,
                you will receive a full refund and priority rebooking assistance.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-brand-ink">5. Customer Refund and Dispute Policy</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-brand-ink">5.1 Failure to Render Service:</strong> If the Service Partner fails to show up or
                perform the service for reasons attributable to them, you are entitled to a full refund.
              </li>
              <li>
                <strong className="text-brand-ink">5.2 Substandard Service Claim:</strong> Submit formal disputes with evidence
                (photos, video, etc.) within 48 hours of service completion for substandard work or damage. CarQure will investigate
                and may issue refunds.
              </li>
              <li>
                <strong className="text-brand-ink">5.3 Disputes Over Unauthorized Charges:</strong> If a charge exceeds the approved
                estimation without your approval, you may be refunded the difference upon verification.
              </li>
              <li>
                <strong className="text-brand-ink">5.4 Warranty and Mediation:</strong> CarQure does not provide warranties for parts
                or labor; these are solely from the Service Partner. CarQure can mediate disputes regarding warranty claims.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-brand-ink">6. Limitation of Liability and Indemnity</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-brand-ink">6.1 Limitation of Liability:</strong> CarQure’s liability is strictly limited to the
                Service Fee paid for the relevant booking. CarQure is not liable for indirect, incidental, punitive, or consequential damages.
              </li>
              <li>
                <strong className="text-brand-ink">6.2 Service Partner Liability:</strong> CarQure is not liable for acts, errors, or
                negligence of Service Partners. All quality or performance claims must be directed to the Service Partner.
              </li>
              <li>
                <strong className="text-brand-ink">6.3 Indemnity:</strong> You agree to indemnify and hold CarQure harmless from any
                claims, damages, or expenses resulting from misuse of the App or breach of these terms.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-brand-ink">7. Other Important Terms</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>These T&Cs are governed by the laws of India.</li>
              <li>If any part of these T&Cs is deemed unenforceable, the rest remains in effect.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-brand-ink">8. Contact Information</h2>
            <p className="mt-3">For questions or complaints, please contact us:</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-brand-surface p-6">
                <p className="font-bold text-brand-ink">Email Us</p>
                <a href="mailto:support@carqure.com" className="mt-1 block text-brand-primary">support@carqure.com</a>
              </div>
              <div className="rounded-2xl bg-brand-surface p-6">
                <p className="font-bold text-brand-ink">Visit Us</p>
                <p className="mt-1">Chennai, Tamil Nadu, India</p>
              </div>
            </div>
          </section>

          <p className="border-t border-brand-surface-2 pt-6 text-sm text-brand-ink-mute">© 2025 Hue Touch. All rights reserved.</p>
        </div>
      </article>
    </main>
  )
}

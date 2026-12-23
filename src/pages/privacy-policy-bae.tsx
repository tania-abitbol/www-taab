import { ReactNode } from "react";

import { ProgressBar } from "~/components/progressBar";
import "~/app/globals.css";

const CONTACT = "contact@taabapps.com";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-bold mb-4 text-blue-600">{title}</h2>
    {children}
  </section>
);

const P = ({ children }: { children: ReactNode }) => (
  <p className="text-lg mb-3 text-gray-700 leading-relaxed">{children}</p>
);

const List = ({ children }: { children: ReactNode }) => (
  <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed ml-4 space-y-2 mb-3">
    {children}
  </ul>
);

const ExtLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="text-blue-500 underline hover:text-blue-700 transition-colors"
  >
    {children}
  </a>
);

const Mail = () => (
  <a
    href={`mailto:${CONTACT}`}
    className="text-blue-500 underline hover:text-blue-700 transition-colors"
  >
    {CONTACT}
  </a>
);

const PrivacyPolicyForBae = () => (
  <main>
    <div className="min-h-screen px-8 md:px-32 pt-12 pb-16 max-w-5xl m-auto">
      <ProgressBar color="bg-yellow" bg="bg-yellow-lighter" />

      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-center text-blue-700">
        Privacy Policy
      </h1>
      <p className="text-sm text-center text-gray-500 mb-8">
        Last updated: December 23, 2026
      </p>
      <P>
        This policy explains what data the Bae app collects, why, who receives
        it, how long it is kept, and how you can control it. Bae is published
        by TAAB ("we", "us"), reachable at <Mail />, which is responsible for
        this data (the "controller" under the GDPR).
      </P>

      <Section title="1. Data we collect">
        <P>
          <strong>Data you enter in the app</strong>
        </P>
        <List>
          <li>The first names of the two players.</li>
          <li>
            Your couple profile: how long you have been together, the type of
            relationship, whether you live together, the moods you like (for
            example fun, romantic, intimate or spicy), your goals, and the
            topics you want to avoid.
          </li>
          <li>Your reactions to questions (for example liking or skipping one).</li>
          <li>The questions you write yourself.</li>
        </List>
        <P>
          <strong>Data collected automatically</strong>
        </P>
        <List>
          <li>
            A random account identifier created when you first open the app.
            You never need an email address or a password.
          </li>
          <li>
            How you use the app: screens viewed, questions played and time
            spent on them, packs opened, subscription offers viewed and
            purchases.
          </li>
          <li>
            Device information: device model, iOS version, language, app
            version, and Apple's vendor identifier.
          </li>
          <li>
            Your subscription and purchase history. Payments are handled by
            Apple: we never see your card details.
          </li>
          <li>
            For advertising and campaign measurement, and only as described in
            section 4: Apple's advertising identifier (IDFA), your approximate
            location derived from your IP address and, up to version 5 of the
            app, data about the ads you see and tap.
          </li>
        </List>
        <P>
          Some profile answers, such as the intimate or spicy moods and the
          topics you avoid, may say something about your private life. We use
          them only to choose the questions you see. They are never used for
          advertising, never shared with advertisers and never sold.
        </P>
      </Section>

      <Section title="2. Why we use it, and on what legal basis">
        <List>
          <li>
            <strong>Running the app and choosing your questions</strong> (first
            names, couple profile, reactions, your own questions, account
            identifier, purchases): necessary to provide the service you ask
            for. By completing the couple profile, you also explicitly consent
            to the use of its more personal answers for this purpose. You can
            withdraw this consent at any time by deleting your data from the
            app's "•••" menu.
          </li>
          <li>
            <strong>Understanding and improving Bae</strong> (usage statistics
            stored in our own database and linked to the random account
            identifier, not to your name): our legitimate interest in knowing
            which questions and features work.
          </li>
          <li>
            <strong>Google Analytics and AppsFlyer</strong> (detailed usage
            analytics, and measuring which ad campaigns bring new players): in
            Bae 6, never used in the European Economic Area, the United Kingdom
            and Switzerland. Bae 5 and earlier use them there only with your
            consent (see section 4).
          </li>
          <li>
            <strong>Ads</strong>, only in the free version of Bae 5 and
            earlier: your consent for personalized ads. Without it, ads are not
            personalized. Bae 6 shows no ads.
          </li>
          <li>
            <strong>Answering your messages</strong>: our legitimate interest in
            helping you.
          </li>
        </List>
      </Section>

      <Section title="3. Who receives your data">
        <P>
          We use the following providers. They process data on our behalf or,
          for advertising, as independent companies under their own policies:
        </P>
        <List>
          <li>
            <strong>Google Firebase</strong>: anonymous sign-in, database
            hosting, remote settings and Google Analytics.{" "}
            <ExtLink href="https://firebase.google.com/support/privacy">
              Privacy
            </ExtLink>
          </li>
          <li>
            <strong>Google AdMob</strong> and Google's consent form, only in
            Bae 5 and earlier: ads in the free version, and recording your ad
            choices. Bae 6 no longer contains them.{" "}
            <ExtLink href="https://policies.google.com/technologies/partner-sites">
              How Google uses data
            </ExtLink>
          </li>
          <li>
            <strong>AppsFlyer</strong>: measuring installs and ad campaigns.{" "}
            <ExtLink href="https://www.appsflyer.com/legal/services-privacy-policy/">
              Privacy
            </ExtLink>
          </li>
          <li>
            <strong>RevenueCat</strong>: managing subscriptions.{" "}
            <ExtLink href="https://www.revenuecat.com/privacy">Privacy</ExtLink>
          </li>
          <li>
            <strong>Superwall</strong>: displaying subscription offers.{" "}
            <ExtLink href="https://superwall.com/privacy">Privacy</ExtLink>
          </li>
          <li>
            <strong>Apple</strong>: payments and the App Store.
          </li>
        </List>
        <P>We do not sell your personal data.</P>
      </Section>

      <Section title="4. Measurement, tracking and your choices">
        <P>
          <strong>Bae 6.</strong> In the European Economic Area, the United
          Kingdom and Switzerland, Google Analytics and AppsFlyer stay off, and
          Bae does not ask to track you. Outside these regions, Google Analytics
          and AppsFlyer run without the advertising identifier unless you allow
          tracking when iOS asks. This only serves to learn which ad campaign
          brought you to the app.
        </P>
        <P>
          <strong>Bae 5 and earlier.</strong> In the European Economic Area, the
          United Kingdom and Switzerland, Google's consent form asks for your
          choice when you first open the app. If you refuse, Google Analytics
          and AppsFlyer stay off, and ads are not personalized. You can change
          your choice at any time from the app's "•••" menu, under your ad
          choices, or update to Bae 6. Everywhere, iOS also asks whether Bae may
          track you across other companies' apps and websites. If you refuse,
          the advertising identifier is not available, and ads are not
          personalized.
        </P>
        <P>
          You can change your tracking choice at any time in iOS Settings &gt;
          Privacy &amp; Security &gt; Tracking.
        </P>
      </Section>

      <Section title="5. International transfers">
        <P>
          Some providers are based in, or access data from, the United States
          and other countries outside the European Union. These transfers rely
          on the EU-U.S. Data Privacy Framework where the provider is certified,
          or on the European Commission's Standard Contractual Clauses.
        </P>
      </Section>

      <Section title="6. How long we keep data">
        <List>
          <li>
            Couple profile, reactions and personalization: until you delete the
            couple profile in the app.
          </li>
          <li>
            Your own questions and other account data: as long as you use Bae,
            or until you delete your data.
          </li>
          <li>
            Detailed usage events in our database: 14 months. After that, we
            keep only totals that identify no one.
          </li>
          <li>
            Google Analytics: 14 months. Other providers keep data according to
            their own policies.
          </li>
        </List>
        <P>
          Uninstalling the app stops all new collection, but does not erase
          data already stored on our servers. To erase it, open the app's
          "•••" menu and choose "Delete my data": this removes your couple
          profile, your own questions, your reactions, your detailed usage
          events and your account. Your subscription is handled by Apple and
          continues until you cancel it in your App Store settings. You can
          also write to us.
        </P>
      </Section>

      <Section title="7. Your rights">
        <P>
          You can ask to access, correct or erase your data, to receive a copy
          of it, and to restrict or object to its use, including when it is
          based on our legitimate interest. You can withdraw your consent at
          any time; this does not affect what happened before. Write to{" "}
          <Mail />. We answer within one month.
        </P>
        <P>
          You can also complain to your data protection authority: in France,
          the CNIL (<ExtLink href="https://www.cnil.fr">www.cnil.fr</ExtLink>).
        </P>
      </Section>

      <Section title="8. Security">
        <P>
          Data is sent over encrypted connections and stored with Google
          Firebase. We limit what we collect to what Bae needs, but no system
          is perfectly secure.
        </P>
      </Section>

      <Section title="9. Age">
        <P>
          Bae is intended for adults. We do not knowingly collect data from
          minors. If you believe a minor has used Bae, contact us and we will
          delete the data.
        </P>
      </Section>

      <Section title="10. Changes">
        <P>
          We will update this page when Bae's use of data changes, and show the
          date of the last update at the top.
        </P>
      </Section>

      <Section title="11. Contact">
        <P>
          For any question or request about your data: <Mail />.
        </P>
      </Section>
    </div>
  </main>
);

export default PrivacyPolicyForBae;

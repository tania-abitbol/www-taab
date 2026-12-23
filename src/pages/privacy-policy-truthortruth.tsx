import { ProgressBar } from "~/components/progressBar";
import "~/app/globals.css";

const PrivacyPolicyTruthOrTruth = () => (
  <main>
    <div className="min-h-screen px-8 md:px-32 pt-12 max-w-5xl m-auto">
      <ProgressBar color="bg-yellow" bg="bg-yellow-lighter" />

      <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center text-blue-700">
        Privacy Policy Truth or Truth
      </h1>
      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3 text-blue-600">
          1. What we collect
        </h2>
        <p className="text-lg mb-3 text-gray-700 leading-relaxed">
          Truth or Truth does not ask for an account, your name or your email
          address. Version 4.0.0 and later show no ads. Earlier versions show
          ads through Google AdMob, which may use your device&apos;s advertising
          identifier if you allowed tracking.
        </p>
        <ul className="list-disc pl-5 mb-3 text-lg text-gray-700 leading-relaxed">
          <li>
            <strong>Usage data:</strong> the screens you open, the themes and
            questions you play, the time spent on them, your app version and
            language. This data is attached to a random identifier, not to your
            name.
          </li>
          <li>
            <strong>Your own questions:</strong> the questions you write in the
            app are stored online with a random identifier created on your
            phone. Please do not write personal information in them.
          </li>
          <li>
            <strong>Purchases:</strong> Apple handles the payment. We receive
            the subscription status, never your card details.
          </li>
          <li>
            <strong>How you found the app:</strong> for example a TikTok or App
            Store campaign. Your device&apos;s advertising identifier is used
            only if you allow tracking.
          </li>
        </ul>
        <p className="text-lg mb-3 text-gray-700 leading-relaxed">
          The first names of the players stay on your phone. We do not receive
          them.
        </p>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3 text-blue-600">
          2. How we use it
        </h2>
        <ul className="list-disc pl-5 mb-3 text-lg text-gray-700 leading-relaxed">
          <li>
            To run the app, unlock your subscription and keep your own
            questions.
          </li>
          <li>
            To understand which themes and questions people enjoy and to improve
            the app. For your own questions, we only look at overall topics.
          </li>
          <li>To measure our own advertising campaigns.</li>
        </ul>
        <p className="text-lg mb-3 text-gray-700 leading-relaxed">
          We do not sell your data.
        </p>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3 text-blue-600">
          3. Services we use
        </h2>
        <ul className="list-disc pl-5 mb-3 text-lg text-gray-700 leading-relaxed">
          <li>
            <strong>Google Firebase:</strong> usage statistics and storage of
            your own questions.
          </li>
          <li>
            <strong>RevenueCat:</strong> subscription management.
          </li>
          <li>
            <strong>Superwall:</strong> display of the subscription page.
          </li>
          <li>
            <strong>AppsFlyer:</strong> measurement of our campaigns.
          </li>
          <li>
            <strong>Apple:</strong> payment.
          </li>
        </ul>
        <p className="text-lg mb-3 text-gray-700 leading-relaxed">
          Versions before 4.0.0 also use Google AdMob to show ads. These
          services may process data outside your country, under their own
          privacy policies.
        </p>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3 text-blue-600">
          4. Your choices
        </h2>
        <ul className="list-disc pl-5 mb-3 text-lg text-gray-700 leading-relaxed">
          <li>
            You can refuse tracking when the app asks, or change it later in
            Settings, Privacy &amp; Security, Tracking. The game works the same.
          </li>
          <li>You can delete your own questions in the app at any time.</li>
          <li>
            You can ask us to access, correct or delete your data, or object to
            its use, by writing to{" "}
            <a
              href="mailto:contact@taabapps.com"
              className="text-blue-500 underline"
            >
              contact@taabapps.com
            </a>
            .
          </li>
        </ul>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3 text-blue-600">5. Changes</h2>
        <p className="text-lg mb-3 text-gray-700 leading-relaxed">
          We update this page when the app changes. Last update: December 23,
          2026.
        </p>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3 text-blue-600">6. Contact</h2>
        <p className="text-lg mb-3 text-gray-700 leading-relaxed">
          <a
            href="mailto:contact@taabapps.com"
            className="text-blue-500 underline"
          >
            contact@taabapps.com
          </a>
        </p>
      </section>
    </div>
  </main>
);

export default PrivacyPolicyTruthOrTruth;

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | WSL Guide',
  description: 'How WSL Guide handles visitor data, browser storage, and Google AdSense.',
}

export default function PrivacyPolicyPage() {
  return (
    <article className="prose prose-gray dark:prose-invert max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1>Privacy Policy</h1>
      <p>This policy covers WSL Guide at vinberg88.github.io, maintained by Mattias Vinberg in Sweden.</p>

      <h2>Website hosting and preferences</h2>
      <p>
        GitHub Pages hosts this website. GitHub logs visitors’ IP addresses for security.
        The site saves your theme preference in your browser’s local storage so it can
        remember your choice. Your browser may also connect to Google Fonts to load
        the site’s typeface.
      </p>
      <p><a href="https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages">About GitHub Pages</a></p>

      <h2>Google AdSense</h2>
      <p>
        This site uses Google AdSense for advertising. When the advertising script runs,
        your browser shares data such as your IP address and browser information with Google.
        Google and its advertising partners may use cookies, web beacons, and other identifiers
        to deliver and measure ads, prevent fraud, and personalize ads depending on your
        consent and settings.
      </p>
      <ul>
        <li><a href="https://policies.google.com/technologies/partner-sites">How Google uses data from sites that use its services</a></li>
        <li><a href="https://myadcenter.google.com/">Manage Google ad personalization</a></li>
      </ul>
      <p>If the site offers an ad privacy prompt, use its controls to review or change your consent choices.</p>

      <h2>Contact and privacy rights</h2>
      <p>
        If you contact the site, the details you share are used to read and respond to your message.
        For privacy questions or requests about your personal data, contact
        {' '}<a href="https://www.linkedin.com/in/mattias-vinberg/">Mattias Vinberg via LinkedIn</a>.
      </p>
      <p>
        Depending on the circumstances, you may have rights to access, correct, or delete your
        personal data, restrict or object to its use, receive a copy in a portable format, or
        withdraw consent. You can also lodge a complaint with
        {' '}<a href="https://www.imy.se/">the Swedish Authority for Privacy Protection (IMY)</a>.
      </p>
    </article>
  )
}

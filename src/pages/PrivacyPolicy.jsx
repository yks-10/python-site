import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../components/Layout/Footer';
import { useSEO } from '../hooks/useSEO';

const LAST_UPDATED = 'December 2026';

function Section({ title, children }) {
  return (
    <section className="mb-10">
      <h2 className="font-mono font-bold text-lg text-[#e8eaf0] mb-4 pb-2 border-b border-[#2a3040]">
        {title}
      </h2>
      <div className="space-y-3 font-serif text-sm text-[#9ca3af] leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function P({ children }) {
  return <p>{children}</p>;
}

function Ul({ items }) {
  return (
    <ul className="space-y-1.5 ml-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="text-[#3b82f6] mt-0.5 flex-shrink-0">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPolicy() {
  useSEO({
    title: 'Privacy Policy',
    description: 'Learn how PyPath stores progress locally, loads fonts and Python tools, and handles messages you choose to send.',
    path: '/privacy-policy',
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="min-h-screen pt-14"
      style={{ background: '#0f1117' }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 font-mono text-xs text-[#6b7280] mb-4">
            <Link to="/" className="hover:text-[#9ca3af] transition-colors">Home</Link>
            <span>›</span>
            <span className="text-[#9ca3af]">Privacy Policy</span>
          </div>
          <h1 className="font-mono font-bold text-3xl text-[#e8eaf0] mb-3">Privacy Policy</h1>
          <p className="font-mono text-xs text-[#6b7280]">Last updated: {LAST_UPDATED}</p>
          <div
            className="mt-4 p-4 rounded-xl border border-[#2a3040] font-mono text-xs text-[#9ca3af] leading-relaxed"
            style={{ background: '#161b27' }}
          >
            PyPath is a free educational platform. We are committed to being transparent about how we operate. This policy explains what data is collected, by whom, and how it is used when you visit this website.
          </div>
        </div>

        {/* Sections */}
        <Section title="1. Who We Are">
          <P>
            PyPath (<strong className="text-[#e8eaf0]">py-path.com</strong>) is a free, independent Python learning platform. We provide structured Python tutorials, curriculum, interview preparation, and an in-browser Python compiler. This site is operated independently and is not affiliated with the Python Software Foundation.
          </P>
        </Section>

        <Section title="2. Information We Collect">
          <P>We do <strong className="text-[#e8eaf0]">not</strong> require you to create an account or provide personal information to use PyPath. However, some information is collected automatically or through third-party services:</P>

          <div>
            <p className="font-mono text-xs text-[#6b7280] uppercase tracking-widest mb-2 mt-4">a) Data stored locally on your device</p>
            <P>Your learning progress (topics completed, streaks, activity dates) is stored entirely in your browser&apos;s <strong className="text-[#e8eaf0]">localStorage</strong>. This data never leaves your device and is never transmitted to our servers. You can clear it at any time by resetting progress in the Dashboard or clearing your browser storage.</P>
          </div>

          <P>When your browser requests a page, font or runtime file, the server receiving that request can see connection information such as your IP address and browser type.</P>
        </Section>

        <Section title="3. Browser storage">
          <P>PyPath uses local storage for progress. Clearing site data removes saved progress. Browser settings can restrict cookies and local storage separately.</P>
        </Section>

        <Section title="4. Advertising and analytics">
          <P>PyPath currently serves no ads and does not load Google Analytics. The AdSense verification tag and public ads.txt file identify the publisher account. They do not request ads or set advertising cookies.</P>
        </Section>

        <Section title="5. Contact messages">
          <P>The contact form prepares a draft in your email application. When you send it, we receive your message and email address so we can respond. Please remove passwords and private data from code samples.</P>
        </Section>

        <Section title="6. Third-Party Services">
          <P>PyPath integrates with the following third-party services:</P>
          <Ul items={[
            'Google Fonts — used to load typography. Google may collect your IP address when fonts are fetched.',
            'jsDelivr — supplies the Pyodide runtime for the browser playground.',
          ]} />
          <P>Each of these third parties has its own privacy policy governing their data practices. We are not responsible for the privacy practices of these third parties.</P>
        </Section>

        <Section title="7. How We Use Information">
          <P>PyPath uses saved progress to show completed lessons and study streaks. We use feedback you send to investigate problems and improve lessons.</P>
          <P>We do <strong className="text-[#e8eaf0]">not</strong> sell, rent, or trade any personal information to third parties.</P>
        </Section>

        <Section title="8. Children's Privacy">
          <P>
            PyPath is intended for general audiences and is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided personal information, please contact us and we will delete it promptly.
          </P>
        </Section>

        <Section title="9. Your Rights (GDPR / CCPA)">
          <P>Depending on your location, you may have the following rights regarding your data:</P>
          <Ul items={[
            'Right to access — request a copy of personal data held about you',
            'Right to deletion — request deletion of your personal data',
            'Right to opt out — opt out of the sale of personal data (California residents)',
            'Right to object — object to processing of your data for advertising purposes',
          ]} />
          <P>Contact us about information you shared directly. For data processed independently by a third-party service, contact that provider.</P>
        </Section>

        <Section title="10. Data Security">
          <P>All traffic to PyPath is served over HTTPS. Your locally stored progress data is protected by your browser&apos;s same-origin policy and is never transmitted over the network. We follow industry best practices to maintain the security of this site.</P>
        </Section>

        <Section title="11. Changes to This Policy">
          <P>We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the top of this page. We encourage you to review this page periodically. Continued use of PyPath after changes constitutes acceptance of the updated policy.</P>
        </Section>

        <Section title="12. Contact Us">
          <P>If you have any questions about this Privacy Policy, want to exercise your data rights, or want to report a concern, please reach out via our <Link to="/contact" className="text-[#3b82f6] hover:underline">Contact page</Link>.</P>
        </Section>
      </div>

      <Footer />
    </motion.div>
  );
}

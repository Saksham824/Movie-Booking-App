import React, { useState } from "react";
import {
  ShieldCheck,
  Lock,
  Cookie,
  Users,
  Mail,
  Globe,
  Database,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

// BlurCircle component definition
const BlurCircle = ({ left, right, top, bottom, size = "w-64 h-64", opacity = "opacity-20" }) => (
  <div
    className={`absolute ${size} ${opacity} bg-gradient-to-r from-red-500 to-pink-500 rounded-full blur-3xl pointer-events-none z-0`}
    style={{
      left: left || 'auto',
      right: right || 'auto',
      top: top || 'auto',
      bottom: bottom || 'auto',
    }}
  />
);

const sections = [
  { id: "info", label: "Information We Collect", icon: <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "use", label: "How We Use Your Information", icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "cookies", label: "Cookies & Tracking", icon: <Cookie className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "security", label: "Data Security", icon: <Lock className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "sharing", label: "Sharing Your Information", icon: <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "thirdparty", label: "Third-Party Services", icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "retention", label: "Data Retention", icon: <Database className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "rights", label: "Your Rights & Choices", icon: <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "children", label: "Children's Privacy", icon: <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "international", label: "International Data Transfers", icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "changes", label: "Changes to This Policy", icon: <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
  { id: "contact", label: "Contact Us", icon: <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" /> },
];

export default function PrivacyPolicy() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleSectionClick = () => {
    setIsMobileMenuOpen(false);
  };

  const scroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div
      className="min-h-screen px-3 sm:px-4 lg:px-6 xl:px-8 py-6 sm:py-8 lg:py-10"
      style={{
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8">
        {/* Background blur circles */}
        <BlurCircle top="10%" left="5%" size="w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64" />
        <BlurCircle top="60%" right="5%" size="w-40 h-40 sm:w-56 sm:h-56 lg:w-72 lg:h-72" />
        <BlurCircle bottom="20%" left="10%" size="w-36 h-36 sm:w-52 sm:h-52 lg:w-60 lg:h-60" />

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden fixed top-4 right-4 z-50">
          <button
            onClick={toggleMobileMenu}
            className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 text-white hover:bg-white/20 transition-all"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Table of Contents - Mobile Overlay */}
        <div
          className={`lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
            isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={toggleMobileMenu}
        >
          <aside
            className={`fixed left-0 top-0 h-full w-80 max-w-[85vw] bg-gray-900/95 backdrop-blur-md border-r border-white/10 p-4 sm:p-6 overflow-y-auto transform transition-transform duration-300 ${
              isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pt-16">
              <h3 className="text-lg sm:text-xl font-bold text-red-400 mb-4 sm:mb-6 tracking-wide">
                Table of Contents
              </h3>
              <ul className="space-y-3">
                {sections.map((section) => (
                  <li key={section.id}>
                    <Link
                      to={`#${section.id}`}
                      onClick={handleSectionClick}
                      className="flex items-center text-gray-200 hover:text-red-400 transition-colors font-medium text-sm sm:text-base py-2 px-3 rounded-lg hover:bg-white/5"
                    >
                      {section.icon}
                      <span className="truncate">{section.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Table of Contents - Desktop Sidebar */}
        <aside className="hidden lg:block lg:w-1/4 xl:w-1/3 mb-8 lg:mb-0 sticky top-6 self-start z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-4 xl:p-6 border border-white/10">
            <h3 className="text-lg xl:text-xl font-bold text-red-400 mb-4 xl:mb-6 tracking-wide">
              Table of Contents
            </h3>
            <ul className="space-y-2 xl:space-y-3">
              {sections.map((section) => (
                <li key={section.id}>
                  <Link
                    to={`#${section.id}`}
                    className="flex items-center text-gray-200 hover:text-red-400 transition-colors font-medium text-sm xl:text-base py-2 px-3 rounded-lg hover:bg-white/5"
                  >
                    {section.icon}
                    <span className="truncate">{section.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 mt-8 sm:mt-12 lg:mt-0 relative z-10">
          {/* Page Header */}
          <div className="text-center mb-8 sm:mb-10 lg:mb-12">
            <ShieldCheck className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 mx-auto text-red-500 mb-3 sm:mb-4 drop-shadow-xl" />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-3 sm:mb-4 drop-shadow-lg tracking-tight px-2">
              Privacy Policy
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-4 leading-relaxed">
              At <span className="text-red-400 font-semibold">MovieTime</span>, your privacy is our top priority. This page explains how we collect, use, and protect your information when you use our movie booking platform.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6 sm:space-y-8 lg:space-y-10">
            {/* Section 1 */}
            <section id="info" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    1. Information We Collect
                  </h2>
                </div>
                <ul className="list-disc list-inside text-gray-300 space-y-2 sm:space-y-3 text-sm sm:text-base leading-relaxed">
                  <li>
                    <span className="font-semibold">Personal Information:</span> Name, email address, phone number, payment details, and booking history.
                  </li>
                  <li>
                    <span className="font-semibold">Usage Data:</span> Device type, browser, IP address, location (if permitted), and interaction logs.
                  </li>
                  <li>
                    <span className="font-semibold">Cookies & Tracking:</span> We use cookies and similar technologies to enhance your experience and remember preferences.
                  </li>
                  <li>
                    <span className="font-semibold">Feedback & Support:</span> Any information you provide when contacting support or submitting feedback.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 2 */}
            <section id="use" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    2. How We Use Your Information
                  </h2>
                </div>
                <ul className="list-disc list-inside text-gray-300 space-y-2 sm:space-y-3 text-sm sm:text-base leading-relaxed">
                  <li>Securely process your bookings and payments.</li>
                  <li>Send booking confirmations, reminders, and updates.</li>
                  <li>Provide customer support and resolve issues.</li>
                  <li>Personalize recommendations based on your watch history and interests.</li>
                  <li>Improve website performance, analytics, and security.</li>
                  <li>Share promotional offers (only if you have opted-in).</li>
                  <li>Comply with legal obligations and prevent fraud.</li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section id="cookies" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Cookie className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    3. Cookies & Tracking
                  </h2>
                </div>
                <p className="text-gray-300 mb-2 sm:mb-3 text-sm sm:text-base leading-relaxed">
                  We use cookies and tracking technologies to:
                </p>
                <ul className="list-disc list-inside text-gray-300 space-y-2 sm:space-y-3 text-sm sm:text-base leading-relaxed">
                  <li>Enhance your browsing experience and keep you logged in.</li>
                  <li>Analyze site traffic and usage patterns.</li>
                  <li>Remember your preferences and settings.</li>
                  <li>Deliver relevant advertisements (if applicable).</li>
                </ul>
                <p className="text-gray-400 mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed">
                  You can manage cookies in your browser settings, but disabling them may affect some features.
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section id="security" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Lock className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    4. Data Security
                  </h2>
                </div>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  We apply industry-standard encryption and security practices to protect your data, including:
                </p>
                <ul className="list-disc list-inside text-gray-300 space-y-2 sm:space-y-3 mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed">
                  <li>SSL/TLS encryption for data transmission.</li>
                  <li>Regular security audits and vulnerability assessments.</li>
                  <li>Access controls and authentication mechanisms.</li>
                </ul>
                <p className="text-gray-400 mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed">
                  However, no system is completely secure. We recommend using strong passwords and keeping your login details confidential.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="sharing" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    5. Sharing Your Information
                  </h2>
                </div>
                <ul className="list-disc list-inside text-gray-300 space-y-2 sm:space-y-3 text-sm sm:text-base leading-relaxed">
                  <li>
                    We do <span className="font-semibold">not</span> sell or rent your information.
                  </li>
                  <li>
                    We may share your data with trusted partners (payment gateways, cinemas) to complete your booking.
                  </li>
                  <li>
                    We may disclose information when required by law or to protect our rights.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 6 - Third-Party Services */}
            <section id="thirdparty" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Globe className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    6. Third-Party Services
                  </h2>
                </div>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Our platform may contain links to third-party websites or services (such as payment processors or social media logins). We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies before providing any information.
                </p>
              </div>
            </section>

            {/* Section 7 - Data Retention */}
            <section id="retention" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Database className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    7. Data Retention
                  </h2>
                </div>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  We retain your personal information only as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements. When your data is no longer needed, we securely delete or anonymize it.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section id="rights" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    8. Your Rights & Choices
                  </h2>
                </div>
                <ul className="list-disc list-inside text-gray-300 space-y-2 sm:space-y-3 text-sm sm:text-base leading-relaxed">
                  <li>Access, update, or delete your information anytime.</li>
                  <li>Opt-out of marketing emails using the unsubscribe link.</li>
                  <li>Manage cookie preferences in your browser settings.</li>
                  <li>Request a copy of your data or object to certain uses.</li>
                </ul>
              </div>
            </section>

            {/* Section 9 */}
            <section id="children" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    9. Children's Privacy
                  </h2>
                </div>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Our services are not intended for children under 13. We do not knowingly collect data from children. If you believe a child has provided personal info, please contact us immediately.
                </p>
              </div>
            </section>

            {/* Section 10 - International Data Transfers */}
            <section id="international" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Globe className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    10. International Data Transfers
                  </h2>
                </div>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Your information may be transferred to and processed in countries outside your own. We ensure appropriate safeguards are in place to protect your data in accordance with applicable laws.
                </p>
              </div>
            </section>

            {/* Section 11 */}
            <section id="changes" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    11. Changes to This Policy
                  </h2>
                </div>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  We may update this Privacy Policy from time to time. Significant updates will be posted here with the latest revision date.
                </p>
              </div>
            </section>

            {/* Section 12 */}
            <section id="contact" className="group relative">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/10 transition-all duration-300 group-hover:scale-[1.01] lg:group-hover:scale-[1.02]">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-red-400 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-400">
                    12. Contact Us
                  </h2>
                </div>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Have questions about your privacy? Reach out to us anytime at{" "}
                  <Link
                  onClick={scroll}
                    to="/contact"
                    className="text-red-400 hover:text-red-300 underline transition-colors"
                  >
                    our contact page
                  </Link>
                  {" "}— we're here to help!
                </p>
              </div>
            </section>
          </div>

          {/* Bottom spacing */}
          <div className="h-8 sm:h-12 lg:h-16"></div>
        </main>
      </div>
    </div>
  );
}
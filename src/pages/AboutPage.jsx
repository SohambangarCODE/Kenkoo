import React from "react";
import { href, useNavigate } from "react-router-dom";

const AboutKenko = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: "📱",
      title: "Mobile-First Design",
      description:
        "Access your health data anywhere, anytime with our intuitive mobile application designed for modern healthcare needs.",
    },
    {
      icon: "🔒",
      title: "Secure & Private",
      description:
        "Bank-level encryption and HIPAA compliance ensure your sensitive medical information remains completely secure and confidential.",
    },
    {
      icon: "🏥",
      title: "DICOM Viewer",
      description:
        "Built-in medical imaging viewer that allows you to open and understand MRI, CT scans, and other medical images directly on your device.",
    },
    {
      icon: "💰",
      title: "Price Comparison",
      description:
        "Real-time cost comparisons for lab tests and treatments across different hospitals, helping you make informed, cost-effective healthcare decisions.",
    },
    {
      icon: "🌍",
      title: "Universal Access",
      description:
        "Whether you're in a metropolitan area or remote town, your health data stays portable and always within reach.",
    },
    {
      icon: "📊",
      title: "Comprehensive Records",
      description:
        "Store everything from prescriptions and test results to medical imaging in one centralized, organized location.",
    },
  ];

  const benefits = [
    "Eliminate the need to carry physical medical records",
    "Reduce duplicate tests and procedures",
    "Improve communication with healthcare providers",
    "Make informed decisions about your health",
    "Save time and money on healthcare costs",
    "Maintain complete control over your medical data",
  ];

  const statistics = [
    { number: "10M+", label: "Medical Records Stored" },
    { number: "500+", label: "Hospitals Connected" },
    { number: "99.9%", label: "Uptime Reliability" },
    { number: "24/7", label: "Customer Support" },
  ];

  return (
    <div className="min-h-screen bg-white text-blue-900">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-blue-900 mb-6">
            About Kenko Healthcare
          </h1>
          <p className="text-xl text-blue-800 max-w-4xl mx-auto leading-relaxed">
            We're revolutionizing how patients access and control their medical
            information. Kenko puts the power of your health data back in your
            hands, making healthcare more accessible, affordable, and
            transparent than ever before.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-4xl font-bold text-blue-900 mb-8">
              🤔 Why We Exist
            </h2>
            <p className="text-xl text-blue-800 leading-relaxed max-w-4xl mx-auto">
              In India, critical medical decisions are still made with:
              <br />
              Paper prescriptions that get lost
              <br />
              CD-ROM scans that can’t be opened on phones
              <br />
              WhatsApp-forwarded reports with missing pages
              <br />
              Kenko bridges this gap with AI-powered document intelligence and
              India’s first true mobile DICOM solution.
              <br />
              🔍 What Makes Us Different
              <br />
              1. Built for Indian Healthcare’s Realities Regional Language OCR:
              Reads handwritten prescriptions in Hindi, Marathi, etc.
              <br />
              Lab Report AI: Trained on 50K+ Indian diagnostic formats
              (Thyrocare, SRL, etc.)
              <br />
              Offline Mode: Works in clinics with patchy internet
              <br />
              2. Beyond Generic Scanners DICOM-to-Mobile: View MRIs/CTs with
              windowing controls on any smartphone Smart NFC Cards: Share
              records faster than WhatsApp (even with non-techies) AI Safety
              Checks: Flags drug conflicts in regional meds (e.g., Dolo-650 +
              ACE inhibitors)
              <br />
              3. Doctor-First Design 1-Click EMR Sync: Works with Practo, Bajaj
              Finserv Health, etc. Voice-to-SOAP Notes: AI drafts clinical
              summaries during consults Rural Optimized: 10MB app size
              for low-end phones
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-900 text-center mb-12">
            Why Choose Kenko?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-blue-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-blue-800 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-xl p-12">
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Kenko by the Numbers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {statistics.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-blue-200 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <h2 className="text-4xl font-bold text-blue-900 text-center mb-12">
              Benefits for Patients
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="text-green-500 text-xl mt-1">✓</div>
                  <p className="text-lg text-blue-800">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl shadow-xl p-12 text-white">
            <h2 className="text-4xl font-bold text-center mb-8">
              Cutting-Edge Technology
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Advanced Security</h3>
                <ul className="space-y-2 text-purple-100">
                  <li>• End-to-end encryption</li>
                  <li>• HIPAA compliance</li>
                  <li>• Multi-factor authentication</li>
                  <li>• Regular security audits</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Smart Features</h3>
                <ul className="space-y-2 text-purple-100">
                  <li>• AI-powered insights</li>
                  <li>• Automated reminders</li>
                  <li>• Intelligent data organization</li>
                  <li>• Seamless integration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <h2 className="text-4xl font-bold text-blue-900 text-center mb-12">
              Contact Us
            </h2>
            <p className="text-xl text-blue-800 text-center mb-12 max-w-3xl mx-auto">
              Get in touch with our team for support, partnerships, or any
              questions about Kenko Healthcare.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {/* Email */}
              <div className="text-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">Email</h3>
                <a
                  className="text-blue-700 font-medium"
                  onClick={() =>
                    (window.location.href =
                      "mailto:kenkoohealth@gmail.com?subject=Hello&body=I%20want%20to%20contact%20you")
                  }
                >
                  kenkoohealth@gmail.com
                </a>
                <p className="text-blue-600 text-sm mt-2">
                  General inquiries & support
                </p>
              </div>

              {/* Phone */}
              <div className="text-center p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-colors">
                <div className="text-4xl mb-4">📞</div>
                <h3 className="text-xl font-bold text-green-900 mb-2">Phone</h3>
                <a
                  href="https://wa.me/919356382295"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 font-medium"
                >
                  +91 9356382295
                </a>
                <p className="text-green-600 text-sm mt-2">
                  24/7 customer support
                </p>
              </div>

              {/* Instagram */}
              <div className="text-center p-6 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors">
                <div className="text-4xl mb-4">📸</div>
                <h3 className="text-xl font-bold text-pink-900 mb-2">
                  Instagram
                </h3>
                <p className="text-pink-700 font-medium">@kenkohealthcare</p>
                <p className="text-pink-600 text-sm mt-2">
                  Health tips & updates
                </p>
              </div>

              {/* LinkedIn */}
              <div
                className="text-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                onClick={() =>
                  window.open(
                    "https://www.linkedin.com/in/vedant-borhade-920a8a287/",
                    "_blank"
                  )
                }
              >
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  LinkedIn
                </h3>
                <p className="text-blue-700 font-medium">Kenko Healthcare</p>
                <p className="text-blue-600 text-sm mt-2">
                  Professional network
                </p>
              </div>

              {/* GitHub */}
              <div className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="text-4xl mb-4">🐙</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">GitHub</h3>
                <p className="text-gray-700 font-medium">
                  github.com/kenkohealth
                </p>
                <p className="text-gray-600 text-sm mt-2">
                  Open source projects
                </p>
              </div>

              {/* Office Address */}
              <div className="text-center p-6 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors">
                <div className="text-4xl mb-4">🏢</div>
                <h3 className="text-xl font-bold text-purple-900 mb-2">
                  Office
                </h3>
                <p className="text-purple-700 font-medium">Pune</p>
                <p className="text-purple-600 text-sm mt-2">
                  Maharashtra, India
                </p>
              </div>
            </div>

            {/* Contact Form Placeholder */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Have a Specific Question?
              </h3>
              <p className="text-blue-700 mb-6">
                Our team is here to help you with any questions about Kenko
                Healthcare.
              </p>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Send us a Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-6">
              Ready to Take Control?
            </h2>
            <p className="text-xl text-blue-800 mb-8 max-w-2xl mx-auto">
              Join thousands of patients who have already transformed their
              healthcare experience with Kenko.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  navigate("/login");
                  // Scroll to top of the new page
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }, 100);
                }}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Get Started Today
              </button>
              <button
                onClick={() => navigate("/blogs")}
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600 hover:text-white transition-colors"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Logo and Description */}
            <div>
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-2">
                  <svg
                    className="w-5 h-5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <span className="text-white text-lg font-bold">Kenko</span>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered digital health vault for the future of healthcare.
              </p>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="text-white text-base font-semibold mb-2">
                Product
              </h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <a
                    href="/features"
                    className="hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="/security"
                    className="hover:text-white transition-colors"
                  >
                    Security
                  </a>
                </li>
                <li>
                  <a
                    href="/abdm"
                    className="hover:text-white transition-colors"
                  >
                    ABDM Integration
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-white text-base font-semibold mb-2">
                Company
              </h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <a
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/careers"
                    className="hover:text-white transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="text-white text-base font-semibold mb-2">Legal</h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <a
                    href="/privacy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="hover:text-white transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="/hipaa"
                    className="hover:text-white transition-colors"
                  >
                    HIPAA Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-6 pt-4 text-center text-sm">
            <p>
              © 2025 Kenko. All rights reserved. Built for better healthcare.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutKenko;

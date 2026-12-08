import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account Deletion Instructions - Tiamo Live Pro",
  description: "Official Account Deletion instructions and web deletion request form for Tiamo Live Pro in compliance with Google Play Policies.",
};

export default function AccountDeletePage() {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="p-8 sm:p-14 rounded-3xl glass-panel border border-white/10 space-y-8">
        
        <div className="space-y-3 border-b border-white/10 pb-6">
          <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider">
            Google Play Compliance
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">Account Deletion Request &amp; Instructions</h1>
          <div className="flex flex-wrap gap-4 text-xs text-gray-400">
            <p><span className="font-semibold text-gray-300">App Name:</span> Tiamo Live Pro</p>
            <p><span className="font-semibold text-gray-300">Package:</span> <code className="bg-white/10 px-1.5 py-0.5 rounded text-pink-400">com.tiamolivepro.app</code></p>
          </div>
        </div>

        <div className="space-y-8 text-gray-300 text-sm sm:text-base leading-relaxed">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
            <p>
              In compliance with <strong className="text-white">Google Play Developer Data Deletion Policies</strong>, <strong className="text-white">Tiamo Live Pro</strong> provides all users with full control to delete their account and associated personal data at any time.
            </p>
          </div>

          {/* Method 2 */}
          <section className="space-y-4 border-b border-white/5 pb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">How to Request Account Deletion</h2>
            <p>You can request deletion of your account at any time, even if you have uninstalled the app or lost access to your device. Send us an email request:</p>
            
            <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3">
              <ol className="list-decimal pl-5 space-y-2.5 text-sm text-gray-200">
                <li>
                  Send an email to{" "}
                  <a href="mailto:tiamolivepro@gmail.com" className="text-pink-400 font-mono underline">
                    tiamolivepro@gmail.com
                  </a>{" "}
                  from the email address registered with your Tiamo Live Pro account.
                </li>
                <li>
                  Set the email subject as: <code className="bg-white/10 px-1.5 py-0.5 rounded text-pink-300">&quot;Account Deletion Request - [Your Registered Email / User ID]&quot;</code>.
                </li>
                <li>
                  Include the following details in your email body:
                  <ul className="list-disc pl-5 pt-1 space-y-1 text-gray-300 text-xs sm:text-sm">
                    <li>Your <strong className="text-white">User Name &amp; User ID</strong> (if known).</li>
                    <li>Your <strong className="text-white">Registered Email Address or Phone Number</strong>.</li>
                    <li>A brief statement: <em>&quot;I request the permanent deletion of my Tiamo Live Pro account and all associated personal data.&quot;</em></li>
                  </ul>
                </li>
              </ol>
              <p className="text-xs text-gray-400 italic pt-2">
                Our support team will verify your identity and process your deletion request within 7 days.
              </p>
            </div>
          </section>

          {/* What Happens */}
          <section className="space-y-4 border-b border-white/5 pb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">What Happens When You Delete Your Account?</h2>
            <p>Upon account deletion:</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-300">
              <li>Your profile credentials, display name, avatar, bio, and social feeds will be permanently removed.</li>
              <li>Your authentication records, direct messages, and chat history will be purged from active databases within <strong className="text-white">30 days</strong>.</li>
              <li>All unused virtual items, coin balances, diamond rewards, VIP badges, and levels will be forfeited immediately and cannot be recovered.</li>
              <li>Your device ID hardware association with your user account will be unlinked.</li>
            </ul>
          </section>

          {/* Contact */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Need Assistance?</h2>
            <p>If you experience any issues deleting your account, contact customer support:</p>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-3">
              <p className="text-sm">
                <strong className="text-white">Customer Support Email:</strong>{" "}
                <a href="mailto:tiamolivepro@gmail.com" className="text-pink-400 font-mono underline">
                  tiamolivepro@gmail.com
                </a>
              </p>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}

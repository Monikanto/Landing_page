export default function PricingPage() {
  return (
    <section className="min-h-screen pt-40 px-10 text-center">
      <h1 className="text-5xl font-bold mb-6">Pricing Plans</h1>
      <p className="text-gray-400 mb-16">
        Simple pricing for everyone
      </p>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {/* Free */}
        <div className="bg-gray-900 p-8 rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Free</h2>
          <p className="text-4xl font-bold mb-6">$0</p>
          <ul className="text-gray-400 space-y-2 mb-6">
            <li>✔ Basic UI</li>
            <li>✔ Limited Features</li>
            <li>✔ Community Support</li>
          </ul>
          <button className="border px-6 py-2 rounded-lg hover:bg-gray-800 transition">
            Get Started
          </button>
        </div>

        {/* Pro */}
        <div className="bg-purple-600 p-8 rounded-2xl scale-105">
          <h2 className="text-2xl font-semibold mb-4">Pro</h2>
          <p className="text-4xl font-bold mb-6">$19</p>
          <ul className="space-y-2 mb-6">
            <li>✔ Everything in Free</li>
            <li>✔ Advanced UI</li>
            <li>✔ Priority Support</li>
          </ul>
          <button className="bg-black px-6 py-2 rounded-lg hover:opacity-90 transition">
            Buy Now
          </button>
        </div>

        {/* Enterprise */}
        <div className="bg-gray-900 p-8 rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Enterprise</h2>
          <p className="text-4xl font-bold mb-6">$49</p>
          <ul className="text-gray-400 space-y-2 mb-6">
            <li>✔ Custom Solutions</li>
            <li>✔ Dedicated Support</li>
            <li>✔ SLA</li>
          </ul>
          <button className="border px-6 py-2 rounded-lg hover:bg-gray-800 transition">
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
}

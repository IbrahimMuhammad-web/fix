import Link from 'next/link';

export default function Home() {
  return (
    <div className="pt-0 md:pt-20">
      <section className="relative bg-gradient-to-br from-dw-cream via-dw-sand to-dw-warm py-16 md:py-24 overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h1 className="text-4xl md:text-5xl font-bold text-dw-charcoal mb-6 leading-tight">
                Dignified Work. Real Income.
              </h1>
              <p className="text-lg text-dw-charcoal mb-8 leading-relaxed">
                Digital Works Infrastructure connects skilled workers with families in Northern Nigeria. Earn halal income through simple, honest services. No tricks. No exploitation. Just dignity and fair payment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/request-worker" className="btn-primary text-center">
                  Request a Worker
                </Link>
                <Link href="/become-worker" className="btn-secondary text-center">
                  Become a Worker
                </Link>
              </div>
              <div className="mt-8 text-sm text-dw-olive">
                <p>✓ Verified workers • ✓ Protected payments • ✓ Transparent pricing</p>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative w-full h-80 md:h-96 rounded-xl overflow-hidden shadow-lg">
                <img
                    src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=700&h=500&fit=crop&q=80"
                    alt="Community workers in Nigeria"
                    style={{ width: '100%', height: 380, objectFit: 'cover', display: 'block' }}
                  />
                <div className="absolute inset-0 bg-gradient-to-t from-dw-forest/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-dw-light">
        <div className="mx-auto w-full max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dw-charcoal mb-4">
              Built on Trust
            </h2>
            <p className="text-lg text-dw-olive max-w-2xl mx-auto">
              Your safety and dignity matter. Every worker is verified. Every payment is protected.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-dw-cream p-8 rounded-lg shadow-sm border border-dw-sand hover:shadow-lg transition">
              <div className="w-12 h-12 bg-dw-forest text-white rounded-full flex items-center justify-center mb-4 text-xl">
                ✓
              </div>
              <h3 className="text-xl font-bold text-dw-charcoal mb-3">Verified Workers</h3>
              <p className="text-dw-olive">
                Every worker is checked and verified. We confirm their skills and trustworthiness before they connect with clients.
              </p>
            </div>

            <div className="bg-dw-cream p-8 rounded-lg shadow-sm border border-dw-sand hover:shadow-lg transition">
              <div className="w-12 h-12 bg-dw-forest text-white rounded-full flex items-center justify-center mb-4 text-xl">
                🔒
              </div>
              <h3 className="text-xl font-bold text-dw-charcoal mb-3">Payment Protection</h3>
              <p className="text-dw-olive">
                Payments are held safely until work is complete. Disputes are resolved fairly. Your money is always protected.
              </p>
            </div>

            <div className="bg-dw-cream p-8 rounded-lg shadow-sm border border-dw-sand hover:shadow-lg transition">
              <div className="w-12 h-12 bg-dw-forest text-white rounded-full flex items-center justify-center mb-4 text-xl">
                💙
              </div>
              <h3 className="text-xl font-bold text-dw-charcoal mb-3">Dignity First</h3>
              <p className="text-dw-olive">
                We believe in honest work at fair prices. No exploitation. No hidden fees. Just respectful, transparent service.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dw-charcoal mb-4">
              Services We Offer
            </h2>
            <p className="text-lg text-dw-olive max-w-2xl mx-auto">
              Simple services. Skilled hands. Fair prices.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Cleaning', 'Laundry', 'Cooking', 'Home Help', 'Errands', 'Gardening', 'Delivery', 'Repairs'].map((service) => (
              <div key={service} className="bg-dw-light p-6 rounded-lg text-center hover:bg-dw-sand transition border border-dw-sand">
                <p className="font-bold text-dw-charcoal text-lg">{service}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-dw-light">
        <div className="mx-auto w-full max-w-7xl px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-dw-charcoal mb-12 text-center">
            How It Works
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-dw-forest mb-8">For Those Requesting Help</h3>
              <div className="space-y-6">
                {[
                  { num: 1, title: 'Tell Us What You Need', desc: 'Describe the service you need, date, time, and location. It takes just 5 minutes.' },
                  { num: 2, title: 'We Find Your Worker', desc: 'We match you with a verified, skilled worker. You\'ll get their details and can discuss the job.' },
                  { num: 3, title: 'Agree on Details', desc: 'Confirm the price, time, and exactly what work will be done. Everything is clear before they arrive.' },
                  { num: 4, title: 'Pay Safely', desc: 'Payment is held safely until the job is done to your satisfaction.' },
                ].map((step) => (
                  <div key={step.num} className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-dw-forest text-white text-xl font-bold">
                        {step.num}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-dw-charcoal mb-2">{step.title}</h4>
                      <p className="text-dw-olive">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-dw-forest mb-8">For Those Wanting to Work</h3>
              <div className="space-y-6">
                {[
                  { num: 1, title: 'Sign Up', desc: 'Tell us about yourself and your skills. Show us you\'re ready to work hard and earn fair wages.' },
                  { num: 2, title: 'Get Verified', desc: 'We verify your information and skills. This builds trust with clients and protects everyone.' },
                  { num: 3, title: 'Receive Job Requests', desc: 'See opportunities that match your skills. Accept the ones you want. Decline the ones you don\'t.' },
                  { num: 4, title: 'Earn & Build Your Reputation', desc: 'Do great work, get paid fairly, build a reputation. More jobs and higher rates come with great reviews.' },
                ].map((step) => (
                  <div key={step.num} className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-dw-gold text-white text-xl font-bold">
                        {step.num}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-dw-charcoal mb-2">{step.title}</h4>
                      <p className="text-dw-olive">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dw-charcoal mb-4">
              Real Stories from Our Community
            </h2>
            <p className="text-lg text-dw-olive max-w-2xl mx-auto">
              Lives changing through honest work and fair pay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Amina Hassan',
                role: 'Cleaner & Home Helper',
                story: 'I was struggling to provide for my family. Now I earn 15,000 naira a week doing honest work. This platform gave me dignity back.',
              },
              {
                name: 'Ibrahim Musa',
                role: 'Handyman & Repairs',
                story: 'My skills are valued here. I set my own rates and build my reputation. Last month I earned 200,000 naira.',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop'
              },
              {
                name: 'Zainab Mohammed',
                role: 'Cooking & Catering',
                story: 'I love cooking. Now families pay me fairly for meals. This work is halal, honest, and supports my children\'s school fees.',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop'
              }
            ].map((story, index) => (
              <div key={index} className="bg-dw-cream p-6 rounded-lg shadow-sm border border-dw-sand">
                
                <h3 className="text-lg font-bold text-dw-charcoal mb-1">{story.name}</h3>
                <p className="text-sm text-dw-gold font-semibold mb-3">{story.role}</p>
                <p className="text-dw-olive italic">"{story.story}"</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/success-stories" className="btn-secondary">
              View All Stories
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-dw-forest text-dw-cream">
        <div className="mx-auto w-full max-w-7xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-dw-sand mb-8 max-w-2xl mx-auto">
            Whether you need help or want to earn, Digital Works Infrastructure is here. Fair prices. Real work. Honest money.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/request-worker" className="btn-tertiary">
              Request a Worker
            </Link>
            <Link href="/become-worker" className="inline-block bg-dw-cream text-dw-forest hover:bg-dw-sand font-semibold px-7 py-3.5 rounded-lg transition shadow-sm hover:shadow-md">
              Become a Worker
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

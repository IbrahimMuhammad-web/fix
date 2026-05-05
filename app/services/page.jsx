import Link from 'next/link';

export default function Services() {
  const services = [
    {
      name: 'Cleaning',
      description: 'Professional home and office cleaning. From daily tidying to deep cleaning. Trusted, thorough, respectful service.',
      icon: '🧹',
      tasks: ['Room cleaning', 'Kitchen cleaning', 'Bathroom cleaning', 'Dusting & vacuuming', 'Window cleaning'],
      image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=600&h=400&fit=crop'
    },
    {
      name: 'Laundry',
      description: 'Laundry and ironing services. Your clothes handled with care. Delivered fresh and ready to wear.',
      icon: '👕',
      tasks: ['Hand washing delicate items', 'Machine washing', 'Drying & pressing', 'Ironing', 'Stain removal'],
      image: 'https://images.unsplash.com/photo-1517677298990-c7426bbb5e7d?w=600&h=400&fit=crop'
    },
    {
      name: 'Cooking',
      description: 'Meal preparation and cooking. Halal, fresh, delicious food. From daily meals to special occasions.',
      icon: '🍳',
      tasks: ['Daily meal prep', 'Lunch box preparation', 'Dinner cooking', 'Catering', 'Special diets'],
      image: 'https://images.unsplash.com/photo-1495195134817-aeb325ef3c61?w=600&h=400&fit=crop'
    },
    {
      name: 'Home Assistance',
      description: 'General household help. Care for the elderly and children. Supporting daily living with dignity and kindness.',
      icon: '🏠',
      tasks: ['Childcare', 'Elderly care', 'Household management', 'Shopping assistance', 'Meal feeding'],
      image: 'https://images.unsplash.com/photo-1559339007-acf11bde5bf3?w=600&h=400&fit=crop'
    },
    {
      name: 'Errands',
      description: 'Run your errands. Pick-ups, deliveries, payments, shopping. Saving you time and effort.',
      icon: '🏪',
      tasks: ['Grocery shopping', 'Bill payments', 'Pick & drop', 'Market runs', 'Banking tasks'],
      image: 'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?w=600&h=400&fit=crop'
    },
    {
      name: 'Gardening',
      description: 'Garden and yard maintenance. Planting, weeding, watering. Create a beautiful green space.',
      icon: '🌿',
      tasks: ['Lawn mowing', 'Weeding', 'Planting', 'Watering', 'Hedge trimming'],
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&h=400&fit=crop'
    },
    {
      name: 'Delivery',
      description: 'Fast, reliable delivery services. Within Abuja and surrounding areas. Your packages in safe hands.',
      icon: '📦',
      tasks: ['Same-day delivery', 'Market delivery', 'Package pickup', 'Errand delivery', 'Food delivery'],
      image: 'https://images.unsplash.com/photo-1494976388531-d1058bb78471?w=600&h=400&fit=crop'
    },
    {
      name: 'Repairs',
      description: 'Handyman and repair services. Maintenance and fixes. Professional and trustworthy.',
      icon: '🔧',
      tasks: ['Furniture repair', 'Basic plumbing', 'Electrical fixes', 'Door locks', 'General repairs'],
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop'
    }
  ];

  return (
    <div className="pt-20 md:pt-32 pb-16">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-dw-charcoal mb-4">
            Our Services
          </h1>
          <p className="text-lg text-dw-olive max-w-2xl mx-auto">
            Quality work at fair prices. Skilled professionals. Honest service. Whatever you need, we've got you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-dw-light rounded-xl overflow-hidden shadow-sm border border-dw-sand hover:shadow-lg transition">
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-2xl font-bold text-dw-charcoal">{service.name}</h3>
                  <span className="text-4xl">{service.icon}</span>
                </div>

                <p className="text-dw-olive mb-4 leading-relaxed">
                  {service.description}
                </p>

                <div className="mb-6">
                  <p className="text-sm font-bold text-dw-charcoal mb-3">What's Included:</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.tasks.map((task, i) => (
                      <li key={i} className="text-sm text-dw-olive">
                        • {task}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href="/request-worker" className="btn-primary inline-block w-full text-center">
                  Request This Service
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-dw-forest text-dw-cream rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Don't See What You Need?
          </h2>
          <p className="text-lg text-dw-sand mb-6 max-w-2xl mx-auto">
            We're flexible. Tell us what you need, and we'll find someone who can help. Contact us directly.
          </p>
          <Link href="/contact" className="btn-tertiary inline-block">
            Send a Custom Request
          </Link>
        </div>

        <div className="mt-16 bg-dw-cream p-8 rounded-lg border border-dw-sand">
          <h3 className="text-2xl font-bold text-dw-charcoal mb-4">About Our Pricing</h3>
          <p className="text-dw-olive mb-4 leading-relaxed">
            Prices for our services vary based on complexity, location, and time. When you submit a request, we match you with a worker and discuss fair pricing together. No hidden fees. No surprises. Just honest, transparent pricing that reflects quality work.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div>
              <p className="font-bold text-dw-forest mb-2">Budget Range</p>
              <p className="text-sm text-dw-olive">5,000 - 50,000+ naira per service, depending on scope</p>
            </div>
            <div>
              <p className="font-bold text-dw-forest mb-2">Flexibility</p>
              <p className="text-sm text-dw-olive">We work with your budget and timeline</p>
            </div>
            <div>
              <p className="font-bold text-dw-forest mb-2">Transparency</p>
              <p className="text-sm text-dw-olive">Price agreed before work begins. No surprises.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

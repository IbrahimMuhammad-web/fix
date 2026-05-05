import Link from 'next/link';

export default function SuccessStories() {
  const stories = [
    {
      name: 'Amina Hassan',
      location: 'Abuja, Nigeria',
      role: 'Cleaner & Home Helper',
      story: 'I was struggling to provide for my family. Then I joined Digital Works. Now I earn 15,000 naira a week doing honest work. This platform gave me dignity back. My children are back in school.',
      date: 'March 2024',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      earnings: '15,000/week',
      jobs: '12 completed'
    },
    {
      name: 'Ibrahim Musa',
      location: 'Kado, Abuja',
      role: 'Handyman & Repairs',
      story: 'My skills were always there, but I needed the right platform. Digital Works connected me with clients who value quality work. Last month I earned 200,000 naira. I\'m proud of my work.',
      date: 'February 2024',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      earnings: '200,000/month',
      jobs: '8 completed'
    },
    {
      name: 'Zainab Mohammed',
      location: 'Wuse, Abuja',
      role: 'Cooking & Catering',
      story: 'Cooking is my passion. Now I get paid fairly for what I do. My meals are halal, fresh, and delicious. Families come back because they trust my work. This is real income for my family.',
      date: 'April 2024',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      earnings: '25,000/week',
      jobs: '18 completed'
    },
    {
      name: 'Fatima Adamu',
      location: 'Garki, Abuja',
      role: 'Laundry & Ironing',
      story: 'I started with just 3 clients. Now I have 15. People respect the quality of my work. I deliver on time, I handle their clothes with care, and I take pride in what I do. Digital Works made this possible.',
      date: 'January 2024',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      earnings: '12,000/week',
      jobs: '25 completed'
    },
    {
      name: 'Aliyu Hassan',
      location: 'Kubwa, Abuja',
      role: 'Gardening & Landscaping',
      story: 'I love working with plants and making spaces beautiful. Digital Works helped me turn this passion into income. I\'ve beautified 10 homes and counting. People refer me to friends.',
      date: 'March 2024',
      image: 'https://images.unsplash.com/photo-1507539926313-c5a5f3d70349?w=400&h=400&fit=crop',
      earnings: '18,000/week',
      jobs: '10 completed'
    },
    {
      name: 'Hauwa Sani',
      location: 'Maitama, Abuja',
      role: 'Nanny & Childcare',
      story: 'I care for children like they\'re my own. Digital Works helped me build a reputation for being trustworthy and kind. I now look after 4 families regularly. My income is stable and honest.',
      date: 'April 2024',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      earnings: '20,000/week',
      jobs: '16 completed'
    }
  ];

  const stats = [
    { number: '200+', label: 'Active Workers', icon: '👥' },
    { number: '800+', label: 'Completed Jobs', icon: '✓' },
    { number: '2.5M+', label: 'Naira Earned', icon: '💰' },
    { number: '4.8/5', label: 'Average Rating', icon: '⭐' }
  ];

  return (
    <div className="pt-20 md:pt-32 pb-16">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-dw-charcoal mb-4">
            Success Stories
          </h1>
          <p className="text-lg text-dw-olive max-w-2xl mx-auto">
            Real people. Real work. Real income. These are the stories of our community.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-dw-light p-6 rounded-lg border border-dw-sand text-center">
              <p className="text-4xl mb-2">{stat.icon}</p>
              <p className="text-3xl font-bold text-dw-forest mb-1">{stat.number}</p>
              <p className="text-sm text-dw-olive">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {stories.map((story, index) => (
            <div key={index} className="bg-dw-cream rounded-xl overflow-hidden shadow-sm border border-dw-sand hover:shadow-lg transition">
              

              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-dw-charcoal">{story.name}</h3>
                  <p className="text-sm text-dw-gold font-semibold">{story.role}</p>
                  <p className="text-xs text-dw-olive">{story.location}</p>
                </div>

                <p className="text-dw-olive italic mb-6 leading-relaxed">
                  "{story.story}"
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-dw-light rounded">
                  <div>
                    <p className="text-xs text-dw-olive">Earnings</p>
                    <p className="font-bold text-dw-forest">{story.earnings}</p>
                  </div>
                  <div>
                    <p className="text-xs text-dw-olive">Completed</p>
                    <p className="font-bold text-dw-forest">{story.jobs}</p>
                  </div>
                </div>

                <p className="text-xs text-dw-olive text-right">{story.date}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-dw-charcoal mb-8 text-center">
            What Clients Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-dw-light p-6 rounded-lg border border-dw-sand">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-dw-gold text-lg">
                    ⭐
                  </span>
                ))}
              </div>
              <p className="text-dw-olive italic mb-4">
                "Amina cleaned my house in less than 3 hours and everything was spotless. Professional, respectful, and reliable."
              </p>
              <p className="font-bold text-dw-charcoal text-sm">Mrs. Ngozi - Maitama</p>
            </div>

            <div className="bg-dw-light p-6 rounded-lg border border-dw-sand">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-dw-gold text-lg">
                    ⭐
                  </span>
                ))}
              </div>
              <p className="text-dw-olive italic mb-4">
                "Ibrahim fixed my kitchen cabinet perfectly. I appreciated his honesty about the price and the quality of work."
              </p>
              <p className="font-bold text-dw-charcoal text-sm">Alhaji Ahmed - Wuse</p>
            </div>

            <div className="bg-dw-light p-6 rounded-lg border border-dw-sand">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-dw-gold text-lg">
                    ⭐
                  </span>
                ))}
              </div>
              <p className="text-dw-olive italic mb-4">
                "Zainab's meals are delicious and she understands halal standards. My family loves her cooking. Highly recommended."
              </p>
              <p className="font-bold text-dw-charcoal text-sm">Hajiya Aisha - Garki</p>
            </div>
          </div>
        </div>

        <div className="bg-dw-forest text-dw-cream rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Story?
          </h2>
          <p className="text-lg text-dw-sand mb-8 max-w-2xl mx-auto">
            Whether you're looking for help or wanting to earn, your success story can start today.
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
      </div>
    </div>
  );
}

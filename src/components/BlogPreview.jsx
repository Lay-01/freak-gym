import React from 'react';

export default function BlogPreview({ setActivePage }) {
  const posts = [
    {
      id: 1,
      category: 'Training',
      date: 'Dec 15, 2025',
      title: '5 Compound Exercises That Build Total-Body Strength',
      desc: 'Master the deadlift, squat, bench press, overhead press, and barbell row for maximum muscle development.',
      image: 'gymui.pdthemes.de/html/assets/images/photo-1517836357463-d25dfe09ce18.jpg'
    },
    {
      id: 2,
      category: 'Nutrition',
      date: 'Dec 10, 2025',
      title: 'The Ultimate Guide to Pre & Post Workout Nutrition',
      desc: 'Fuel your performance and optimize recovery with the right macro nutrients at the right time.',
      image: 'gymui.pdthemes.de/html/assets/images/photo-1490645935967-10de6ba17061.jpg'
    },
    {
      id: 3,
      category: 'Wellness',
      date: 'Dec 5, 2025',
      title: 'Why Flexibility Training Is the Missing Piece in Your Routine',
      desc: 'Improve joint mobility, prevent injury, and enhance power output with dedicated stretching sessions.',
      image: 'gymui.pdthemes.de/html/assets/images/photo-1518611012118-696072aa579a.jpg'
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#0f0f0f] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-14 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 bg-brand rounded-full"></div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand font-oswald">
                Latest News
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-oswald font-extrabold uppercase leading-tight tracking-wide">
              From Our <span className="text-brand">Blog</span>
            </h2>
          </div>
          <button
            onClick={() => setActivePage('blog')}
            className="text-sm font-bold uppercase tracking-wider text-gray-400 hover:text-brand transition flex items-center gap-2 group py-2"
          >
            View All Posts
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div
              key={post.id}
              onClick={() => setActivePage('blog')}
              className="group cursor-pointer bg-[#141414] rounded-md overflow-hidden border border-white/10 hover:border-brand/40 transition-all duration-300 shadow-lg hover:-translate-y-1.5"
            >
              <div className="overflow-hidden h-56 relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-brand text-black px-3 py-1 text-[10px] font-bold uppercase font-oswald rounded-xs">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-[11px] text-gray-400 font-medium">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>5 Min Read</span>
                </div>
                <h3 className="font-oswald font-bold uppercase text-xl text-white group-hover:text-brand transition-colors leading-snug mb-3">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {post.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

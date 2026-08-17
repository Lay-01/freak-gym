import React, { useState } from 'react';

export default function Programs({ setIsEnrollOpen }) {
  const [activeTab, setActiveTab] = useState('strength');

  const programsData = {
    strength: {
      title: 'Strength & Power Training',
      badge: 'Popular',
      image: 'gymui.pdthemes.de/html/assets/images/photo-1581009146145-b5ef050c2e1e.jpg',
      description:
        'Build raw strength and explosive power with our periodized training programs. Using progressive overload principles, our certified coaches will guide you through compound movements, isolation exercises, and advanced techniques to maximize muscle growth and performance.',
      stats: [
        { label: 'Week Programs', value: '12', highlight: true },
        { label: 'Per Week', value: '5x' },
        { label: 'Min Sessions', value: '60' },
        { label: 'Levels', value: 'All', highlight: true }
      ]
    },
    cardio: {
      title: 'HIIT & Cardio Blast',
      badge: 'Trending',
      image: 'gymui.pdthemes.de/html/assets/images/photo-1538805060514-97d9cc17730c.jpg',
      description:
        'Ignite your metabolism with our high-intensity interval training sessions. Designed to burn maximum calories in minimum time, our cardio programs combine treadmill intervals, cycling, rowing, and functional circuits for a full-body cardiovascular experience.',
      stats: [
        { label: 'Cal/Session', value: '800+', highlight: true },
        { label: 'Per Week', value: '4x' },
        { label: 'Min Sessions', value: '45' },
        { label: 'Levels', value: 'All', highlight: true }
      ]
    },
    yoga: {
      title: 'Yoga & Flexibility Flow',
      badge: 'Mindful',
      image: 'gymui.pdthemes.de/html/assets/images/photo-1518611012118-696072aa579a.jpg',
      description:
        'Find your balance between strength and flexibility. Our yoga programs blend traditional Hatha, Vinyasa flow, and power yoga to improve mobility, reduce stress, and enhance mind-body connection. Perfect for recovery days or as a standalone practice.',
      stats: [
        { label: 'Week Programs', value: '8', highlight: true },
        { label: 'Per Week', value: '3x' },
        { label: 'Min Sessions', value: '75' },
        { label: 'Levels', value: 'All', highlight: true }
      ]
    },
    crossfit: {
      title: 'CrossFit WOD & Conditioning',
      badge: 'Intense',
      image: 'gymui.pdthemes.de/html/assets/images/photo-1534438327276-14e5300c3a48.jpg',
      description:
        'Challenge yourself with constantly varied, high-intensity functional movements. Our CrossFit programming includes Olympic lifts, gymnastics, and metabolic conditioning to build well-rounded fitness. Compete against yourself and the community.',
      stats: [
        { label: 'Ongoing', value: '∞', highlight: true },
        { label: 'Per Week', value: '5x' },
        { label: 'Min Sessions', value: '60' },
        { label: 'Level', value: 'Int+', highlight: true }
      ]
    },
    boxing: {
      title: 'Boxing & Combat MMA',
      badge: 'New',
      image: 'gymui.pdthemes.de/html/assets/images/photo-1549719386-74dfcbf7dbed.jpg',
      description:
        'Learn the sweet science of boxing and mixed martial arts. From footwork and technique to sparring and conditioning, our combat programs build confidence, coordination, and explosive power. No prior experience needed.',
      stats: [
        { label: 'Week Programs', value: '10', highlight: true },
        { label: 'Per Week', value: '3x' },
        { label: 'Min Sessions', value: '90' },
        { label: 'Levels', value: 'All', highlight: true }
      ]
    }
  };

  const currentProgram = programsData[activeTab];

  const tabs = [
    { id: 'strength', label: 'Strength' },
    { id: 'cardio', label: 'Cardio' },
    { id: 'yoga', label: 'Yoga' },
    { id: 'crossfit', label: 'CrossFit' },
    { id: 'boxing', label: 'Boxing' }
  ];

  return (
    <section id="programs" className="py-24 px-6 bg-[#0f0f0f] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-2 h-2 bg-brand rounded-full"></div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand font-oswald">
              Our Programs
            </span>
            <div className="w-2 h-2 bg-brand rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-oswald font-extrabold uppercase leading-tight tracking-wide">
            Training <span className="text-brand">Programs</span>
          </h2>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-7 py-3 font-oswald font-bold uppercase text-sm tracking-wider transition-all rounded-sm shadow-md ${
                activeTab === tab.id
                  ? 'bg-brand text-black scale-105 shadow-brand/20'
                  : 'bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#252525]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Program Active Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14 items-center bg-[#141414] p-6 sm:p-10 rounded-lg border border-white/10 shadow-2xl transition-all duration-300">
          {/* Image & Badge */}
          <div className="relative overflow-hidden rounded-md group">
            <img
              src={currentProgram.image}
              alt={currentProgram.title}
              className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 bg-brand text-black px-4 py-1.5 text-xs font-bold uppercase tracking-wider font-oswald rounded-xs shadow-md">
              {currentProgram.badge}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>

          {/* Details */}
          <div>
            <h3 className="text-3xl sm:text-4xl font-oswald font-bold uppercase mb-4 text-white">
              {currentProgram.title}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-8">
              {currentProgram.description}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {currentProgram.stats.map((stat, idx) => (
                <div key={idx} className="glass p-4 rounded-sm border border-white/10 text-center">
                  <p className={`text-3xl font-oswald font-extrabold ${stat.highlight ? 'text-brand' : 'text-white'}`}>
                    {stat.value}
                  </p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1 font-bold">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Action */}
            <button
              onClick={() => setIsEnrollOpen(true)}
              className="w-full sm:w-auto bg-brand text-black font-oswald font-bold uppercase text-sm px-10 py-4 tracking-widest hover:bg-white transition-colors rounded-sm shadow-md active:scale-95"
            >
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';

export default function Schedule() {
  const redirectUrl = "https://the-social-dev.vercel.app/";
  const [selectedDay, setSelectedDay] = useState('monday');

  const days = [
    { id: 'monday', label: 'Monday' },
    { id: 'tuesday', label: 'Tuesday' },
    { id: 'wednesday', label: 'Wednesday' },
    { id: 'thursday', label: 'Thursday' },
    { id: 'friday', label: 'Friday' },
    { id: 'saturday', label: 'Saturday' }
  ];

  const scheduleData = {
    monday: [
      { time: '06:00', title: 'Weight Loss Cardio', coach: 'Emily Chen', location: 'Studio A', duration: '60 min', highlighted: false },
      { time: '08:00', title: 'Muscle Build Heavy Free Weights', coach: 'Daniel Costa', location: 'Arena', duration: '60 min', highlighted: false },
      { time: '10:00', title: 'Zumba High Energy Dance', coach: 'Marcus Rivera', location: 'Studio B', duration: '45 min', highlighted: false },
      { time: '14:00', title: 'Hypertrophy Powerlifting', coach: 'Alexandra Hayes', location: 'Main Floor', duration: '75 min', highlighted: true },
      { time: '17:00', title: 'Steam Bath Recovery Session', coach: 'Spa Zone', location: 'Steam Suite', duration: '45 min', highlighted: false }
    ],
    tuesday: [
      { time: '07:00', title: 'Zumba Calorie Shred', coach: 'Emily Chen', location: 'Studio A', duration: '45 min', highlighted: false },
      { time: '09:30', title: 'Muscle Build Compound Barbell', coach: 'Alexandra Hayes', location: 'Main Floor', duration: '60 min', highlighted: false },
      { time: '12:00', title: 'Weight Loss Express HIIT', coach: 'Marcus Rivera', location: 'Studio B', duration: '30 min', highlighted: true },
      { time: '16:00', title: 'Steam Bath Detox', coach: 'Spa Zone', location: 'Steam Suite', duration: '45 min', highlighted: false }
    ],
    wednesday: [
      { time: '06:30', title: 'Metabolic Fat Burn', coach: 'Marcus Rivera', location: 'Studio A', duration: '45 min', highlighted: false },
      { time: '09:00', title: 'Muscle Build Up Hypertrophy', coach: 'Daniel Costa', location: 'Main Floor', duration: '60 min', highlighted: false },
      { time: '12:00', title: 'Zumba Rhythm Fitness', coach: 'Alexandra Hayes', location: 'Studio B', duration: '60 min', highlighted: true }
    ],
    thursday: [
      { time: '06:00', title: 'Weight Loss Morning Blast', coach: 'Emily Chen', location: 'Studio A', duration: '60 min', highlighted: false },
      { time: '08:30', title: 'Muscle Build Squat & Deadlift', coach: 'Alexandra Hayes', location: 'Main Floor', duration: '75 min', highlighted: true }
    ],
    friday: [
      { time: '07:00', title: 'Zumba Party Fitness', coach: 'Daniel Costa', location: 'Studio A', duration: '60 min', highlighted: false },
      { time: '14:00', title: 'Muscle Build Friday Pump', coach: 'Alexandra Hayes', location: 'Main Floor', duration: '60 min', highlighted: true }
    ],
    saturday: [
      { time: '08:00', title: 'Freak Mode Full Body Workout', coach: 'Marcus Rivera', location: 'Main Arena', duration: '90 min', highlighted: true },
      { time: '11:00', title: 'Post-Workout Steam Bath', coach: 'Spa Zone', location: 'Steam Suite', duration: '60 min', highlighted: false }
    ]
  };

  const currentSchedule = scheduleData[selectedDay] || [];

  return (
    <section id="schedule" className="py-24 px-6 bg-[#0a0a0a] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-2 h-2 bg-brand rounded-full"></div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand font-oswald">
              Weekly Schedule
            </span>
            <div className="w-2 h-2 bg-brand rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-oswald font-extrabold uppercase leading-tight tracking-wide text-white">
            Class <span className="text-brand">Schedule</span>
          </h2>
        </div>

        {/* Day Selector Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {days.map((day) => (
            <button
              key={day.id}
              onClick={() => setSelectedDay(day.id)}
              className={`px-6 py-2.5 font-oswald font-bold uppercase text-xs sm:text-sm tracking-wider transition-all rounded-sm ${
                selectedDay === day.id
                  ? 'bg-brand text-black scale-105 shadow-md shadow-brand/20'
                  : 'bg-[#141414] border border-white/10 text-gray-400 hover:text-white hover:border-brand/40'
              }`}
            >
              {day.label}
            </button>
          ))}
        </div>

        {/* Class Sessions List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {currentSchedule.map((item, idx) => (
            <div
              key={idx}
              className={`grid grid-cols-[80px_1fr_100px] sm:grid-cols-[110px_1fr_140px] items-center p-4 sm:p-5 rounded-md transition-all duration-300 ${
                item.highlighted
                  ? 'bg-brand text-black shadow-lg scale-[1.01]'
                  : 'bg-[#121212] border border-white/10 text-white hover:border-brand/40 hover:bg-[#1a1a1a]'
              }`}
            >
              {/* Time */}
              <span
                className={`text-base sm:text-xl font-oswald font-extrabold ${
                  item.highlighted ? 'text-black' : 'text-brand'
                }`}
              >
                {item.time}
              </span>

              {/* Title & Details */}
              <div className="px-2">
                <h3 className="font-oswald font-bold uppercase text-base sm:text-lg leading-tight">
                  {item.title}
                </h3>
                <p
                  className={`text-xs mt-0.5 ${
                    item.highlighted ? 'text-black/70 font-medium' : 'text-gray-400'
                  }`}
                >
                  {item.coach} • {item.location}
                </p>
              </div>

              {/* Duration & Action Redirect */}
              <div className="text-right">
                <span
                  className={`text-xs font-bold uppercase tracking-wider block ${
                    item.highlighted ? 'text-black/80' : 'text-gray-400'
                  }`}
                >
                  {item.duration}
                </span>
                <a
                  href={redirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-1 text-[11px] font-oswald font-bold uppercase px-3 py-1 rounded-xs transition-colors inline-block ${
                    item.highlighted
                      ? 'bg-black text-white hover:bg-white hover:text-black'
                      : 'bg-white/10 text-brand hover:bg-brand hover:text-black'
                  }`}
                >
                  Book Seat
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

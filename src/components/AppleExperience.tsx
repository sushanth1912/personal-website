'use client';

export default function AppleExperience() {
  const experiences = [
    {
      company: "B2B Softech Inc.",
      role: "Intern - AI Team",
      location: "Los Angeles, CA, USA",
      period: "May 2025 - Present",
      achievements: [
        "Led 5+ weekly AI project cycles with 90% on-time delivery",
        "Boosted team productivity by 25% through structured mentoring",
        "Facilitated 10+ cross-team review meetings",
        "Prototyped AI models for business requirements"
      ],
      color: "from-blue-500 to-purple-600"
    },
    {
      company: "Aurobindo Pharma USA, Inc.",
      role: "Supply Chain Analyst Intern",
      location: "East Windsor, NJ, USA", 
      period: "Jun 2024 - Aug 2024",
      achievements: [
        "Reduced report generation time by 40% with Python automation",
        "Achieved 100% on-time delivery, cut logistics costs by 15%",
        "Reduced excess stock by 25% through trend analysis",
        "Generated 150+ automated purchase orders in Oracle EBS"
      ],
      color: "from-green-500 to-emerald-600"
    },
    {
      company: "Sri Lakshmi Road Transport",
      role: "Logistics and Supply Chain Intern",
      location: "Hyderabad, India",
      period: "Sep 2022 - Feb 2023", 
      achievements: [
        "Reduced transportation costs by 30% with Power BI dashboards",
        "Cut manual workload by 20% through Python automation",
        "Improved delivery times by 25% via route optimization",
        "Enhanced cross-functional efficiency across teams"
      ],
      color: "from-orange-500 to-red-600"
    }
  ];

  return (
    <section id="experience" className="apple-section bg-gradient-to-br from-gray-100 via-white to-blue-50 dark:from-gray-900 dark:via-black dark:to-blue-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-apple-gray-900 dark:text-white mb-8">
            Professional Journey
          </h2>
          <p className="text-xl sm:text-2xl text-apple-gray-600 dark:text-apple-gray-400">
            Leading innovation across AI and supply chain domains
          </p>
        </div>

        <div className="space-y-12 animate-scale-in">
          {experiences.map((exp, index) => (
            <div key={index} className="apple-card p-8 hover-lift hover-glow">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-apple-gray-900 dark:text-white mb-2">
                    {exp.role}
                  </h3>
                  <div className={`text-xl font-semibold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent mb-1`}>
                    {exp.company}
                  </div>
                  <p className="text-apple-gray-600 dark:text-apple-gray-400">{exp.location}</p>
                </div>
                <div className="mt-4 lg:mt-0">
                  <span className="inline-block px-4 py-2 bg-apple-blue/10 text-apple-blue rounded-full text-sm font-medium">
                    {exp.period}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exp.achievements.map((achievement, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-silver-600 rounded-full mt-2"></div>
                    <p className="text-matte-black-700 dark:text-silver-300">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

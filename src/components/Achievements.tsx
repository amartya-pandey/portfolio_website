import { Trophy, Calendar, Award } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      year: "2025",
      event: "Prototype 'Satya Setu' selected for SIH 2025",
      description:
        "Led a team to develop an AI-powered government service platform that was selected among top 100 teams nationwide.",
      type: "competition",
      status: "recent",
    },
    {
      year: "2024",
      event: "Built Structify AI at IIT Bombay Techfest",
      description:
        "Developed an innovative document classification system during the prestigious Techfest hackathon.",
      type: "hackathon",
      status: "completed",
    },
    {
      year: "2023",
      event: "Top ranker in Kaggle NLP competition",
      description:
        "Achieved top 5% ranking in a global natural language processing competition with novel ensemble methods.",
      type: "competition",
      status: "completed",
    },
    // Removed research paper achievement as requested
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "competition":
        return <Trophy className="w-5 h-5" />;
      case "hackathon":
        return <Award className="w-5 h-5" />;
      case "research":
        return <Calendar className="w-5 h-5" />;
      default:
        return <Award className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    return status === "recent"
      ? "border-secondary text-secondary"
      : "border-primary text-primary";
  };

  return (
    <section id="achievements" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 glow-green">
            &lt;achievements /&gt;
          </h2>
          <div className="section-divider"></div>
          <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto">
            // Milestones and recognition in my AI/ML journey
          </p>
        </div>

        {/* Timeline */}
        <div className="relative fade-in">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary transform md:-translate-x-0.5"></div>

          <div className="space-y-12">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.event}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full transform -translate-x-2 md:-translate-x-2 ${getStatusColor(
                    achievement.status
                  )} border-2 bg-background z-10`}
                ></div>

                {/* Content */}
                <div
                  className={`w-full md:w-5/12 ${
                    index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                  } ml-12 md:ml-0`}
                >
                  <div className="bg-card/50 p-6 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover-glow-green group">
                    {/* Year and Type */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`flex items-center gap-2 px-3 py-1 rounded-full border ${getStatusColor(
                          achievement.status
                        )} text-sm font-mono`}
                      >
                        {getTypeIcon(achievement.type)}
                        <span>{achievement.year}</span>
                      </div>
                      {achievement.status === "recent" && (
                        <span className="px-2 py-1 bg-secondary/20 text-secondary text-xs rounded-full font-mono animate-pulse">
                          Latest
                        </span>
                      )}
                    </div>

                    {/* Event Title */}
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-3 font-mono">
                      {achievement.event}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>

                    {/* Code-style footer */}
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <span className="text-xs text-muted-foreground font-mono">
                        // {achievement.type}.{achievement.year}.achievement
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement Stats */}
        <div className="mt-20 fade-in">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary glow-green">
                3+
              </div>
              <div className="text-muted-foreground font-mono">
                Major Awards
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-secondary glow-pink">
                2
              </div>
              <div className="text-muted-foreground font-mono">
                Hackathons Won
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary glow-green">
                0
              </div>
              <div className="text-muted-foreground font-mono">
                Research Papers
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-secondary glow-pink">
                Top 5%
              </div>
              <div className="text-muted-foreground font-mono">
                Kaggle Ranking
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;

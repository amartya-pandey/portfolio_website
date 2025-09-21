import React from 'react';

const Skills = () => {
  const skillCategories = {
    'Core AI/ML Tools': [
      'Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'JAX'
    ],
    'Data & Backend': [
      'SQL', 'Pandas', 'NumPy', 'FastAPI', 'Apache Spark'
    ],
    'Cloud & MLOps': [
      'AWS', 'GCP', 'Docker', 'Kubernetes', 'MLflow'
    ],
    'Currently Learning': [
      'LLMs', 'Reinforcement Learning', 'Generative AI'
    ],
    'Other Skills': [
      'Problem Solving', 'Communication', 'Teamwork'
    ]
  };

  const getSkillColor = (category: string, index: number) => {
    if (category === 'Currently Learning') return 'border-secondary text-secondary glow-pink';
    return index % 2 === 0 ? 'border-primary text-primary glow-green' : 'border-accent-foreground text-accent-foreground';
  };

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 glow-green">
            &lt;tech_arsenal /&gt;
          </h2>
          <div className="section-divider"></div>
          <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto">
            // My toolkit for building intelligent systems and solving complex problems
          </p>
        </div>

        {/* Skills Grid */}
        <div className="space-y-12 fade-in">
          {Object.entries(skillCategories).map(([category, skills]) => (
            <div key={category} className="space-y-6">
              <h3 className="text-2xl font-bold text-center font-mono">
                <span className="text-muted-foreground">&lt;</span>
                <span className={category === 'Currently Learning' ? 'text-secondary' : 'text-primary'}>
                  {category.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_')}
                </span>
                <span className="text-muted-foreground">&gt;</span>
              </h3>

              <div className="flex flex-wrap justify-center gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={skill}
                    className={`
                      px-6 py-3 rounded-lg border-2 bg-card/50 backdrop-blur-sm
                      hover:bg-card transition-all duration-300 hover:scale-105
                      font-mono text-sm font-medium
                      ${getSkillColor(category, index)}
                    `}
                  >
                    {skill}
                  </div>
                ))}
              </div>

              <div className="text-center">
                <span className="text-muted-foreground font-mono text-sm">
                  &lt;/{category.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_')}&gt;
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="mt-20 fade-in">
          <div className="bg-card/30 p-8 rounded-lg border border-primary/20 max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-primary mb-4 text-center font-mono">
              &lt;philosophy&gt;
            </h3>
            <p className="text-muted-foreground text-center leading-relaxed font-mono">
              "The best code is not just functional, but elegant. The best models are not just accurate, 
              but interpretable. The best solutions are not just complex, but simple enough to be understood."
            </p>
            <p className="text-primary font-mono text-sm text-center mt-4">
              &lt;/philosophy&gt;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
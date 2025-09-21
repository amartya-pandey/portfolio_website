const About = () => {
  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 glow-green">
            &lt;who_am_i /&gt;
          </h2>
          <div className="section-divider"></div>
        </div>

        {/* Summary Section */}
        <div className="mb-20 fade-in">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-mono">
              I'm an AI/ML Engineer passionate about solving complex problems with data and code. 
              I specialize in machine learning, natural language processing, and scalable AI systems, 
              while keeping a hacker mindset for elegant solutions.
            </p>
          </div>
        </div>

        {/* Two Column About */}
        <div className="grid md:grid-cols-2 gap-12 fade-in">
          {/* Left Column */}
          <div className="space-y-6">
            <div className="bg-card/50 p-8 rounded-lg border border-primary/20 hover-glow-green transition-all duration-300">
              <h3 className="text-2xl font-bold text-primary mb-4 font-mono">
                &lt;research_dev&gt;
              </h3>
              <h4 className="text-xl font-semibold text-secondary mb-3">
                AI Research & Development
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Exploring state-of-the-art deep learning models, transformers, and generative AI 
                for real-world applications. I dive deep into cutting-edge research papers and 
                implement novel architectures to push the boundaries of what's possible.
              </p>
              <p className="text-primary font-mono text-sm mt-4">
                &lt;/research_dev&gt;
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="bg-card/50 p-8 rounded-lg border border-secondary/20 hover-glow-pink transition-all duration-300">
              <h3 className="text-2xl font-bold text-secondary mb-4 font-mono">
                &lt;engineering&gt;
              </h3>
              <h4 className="text-xl font-semibold text-primary mb-3">
                Engineering & Deployment
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Bringing ML models from research to production with cloud infrastructure, MLOps 
                pipelines, and scalable architectures. I focus on building robust systems that 
                can handle real-world data at scale.
              </p>
              <p className="text-secondary font-mono text-sm mt-4">
                &lt;/engineering&gt;
              </p>
            </div>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="mt-20 fade-in">
          <div className="bg-card/30 p-8 rounded-lg border border-accent/20">
            <h3 className="text-2xl font-bold text-accent-foreground mb-6 text-center font-mono">
              &lt;fun_facts&gt;
            </h3>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">ML Projects</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary mb-2">3+</div>
                <div className="text-muted-foreground">Years Coding</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">∞</div>
                <div className="text-muted-foreground">Problems Solved</div>
              </div>
            </div>
            <p className="text-accent-foreground font-mono text-sm text-center mt-6">
              &lt;/fun_facts&gt;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
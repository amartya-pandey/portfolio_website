import { Github, ExternalLink, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Projects = () => {
  const projects = [
    {
      title: "Structify AI",
      description:
        "Document classification system built using transformers to organize academic papers. Features intelligent tagging, semantic search, and automated categorization for research workflows.",
      stack: ["Python", "Hugging Face", "PyTorch", "FastAPI", "Redis"],
      github: "#",
      demo: "#",
      status: "production",
      category: "NLP",
    },
    {
      title: "EduVision",
      description:
        "AI-powered educational platform that enhances learning through visual explanations and adaptive feedback. Uses computer vision to analyze freelancer engagement.",
      stack: ["TensorFlow", "React", "Node.js", "OpenCV", "MongoDB"],
      github: "#",
      demo: "#",
      status: "development",
      category: "Computer Vision",
    },
    {
      title: "AI Chatbot Engine",
      description:
        "Conversational assistant powered by large language models with custom knowledge base integration. Features context-aware responses and multi-turn conversations.",
      stack: ["LangChain", "FastAPI", "OpenAI API", "Vector DB", "Docker"],
      github: "#",
      demo: "#",
      status: "production",
      category: "LLM",
    },
    {
      title: "ML Pipeline Orchestrator",
      description:
        "End-to-end MLOps pipeline for automated model training, validation, and deployment. Includes experiment tracking and model versioning.",
      stack: ["MLflow", "Apache Airflow", "Kubernetes", "AWS", "Python"],
      github: "#",
      demo: "#",
      status: "production",
      category: "MLOps",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "production":
        return "text-primary border-primary";
      case "development":
        return "text-secondary border-secondary";
      default:
        return "text-muted-foreground border-muted";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "NLP":
        return "bg-primary/10 text-primary";
      case "Computer Vision":
        return "bg-secondary/10 text-secondary";
      case "LLM":
        return "bg-primary/10 text-primary";
      case "MLOps":
        return "bg-accent/10 text-accent-foreground";
      default:
        return "bg-muted/10 text-muted-foreground";
    }
  };

  return (
    <section id="projects" className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 glow-green">
            &lt;projects /&gt;
          </h2>
          <div className="section-divider"></div>
          <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto">
            // Some of my favorite projects that showcase my journey in AI/ML
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 fade-in">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="bg-card/50 border-border hover:border-primary/50 transition-all duration-300 hover-glow-green group"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Code className="w-5 h-5 text-primary" />
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-mono ${getCategoryColor(
                          project.category
                        )}`}
                      >
                        {project.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors font-mono">
                      {project.title}
                    </CardTitle>
                  </div>
                  <div
                    className={`px-2 py-1 rounded-full border text-xs font-mono ${getStatusColor(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </div>
                </div>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Tech Stack */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-accent-foreground font-mono">
                    &lt;stack&gt;
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-accent/20 text-accent-foreground text-xs rounded-md font-mono border border-accent/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-accent-foreground font-mono">
                    &lt;/stack&gt;
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/20 hover:border-primary hover:bg-primary/10 text-primary hover-glow-green font-mono"
                    asChild
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-secondary/20 hover:border-secondary hover:bg-secondary/10 text-secondary hover-glow-pink font-mono"
                    asChild
                  >
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12 fade-in">
          <Button
            variant="outline"
            size="lg"
            className="border-primary hover:bg-primary hover:text-primary-foreground hover-glow-green font-mono"
            asChild
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5 mr-2" />
              View All Projects on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;

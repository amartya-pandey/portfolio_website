import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

// Using externally hosted Cloudinary image as requested
const profileImage =
  "https://res.cloudinary.com/dzqtx9kms/image/upload/v1758470488/WhatsApp_Image_2025-09-21_at_21.30.23_1ec02116_azmfy7.jpg";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "AI/ML Engineer | Coder | Problem Solver";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com",
      color: "hover-glow-green",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://linkedin.com",
      color: "hover-glow-green",
    },
    {
      name: "Kaggle",
      icon: ExternalLink,
      href: "https://kaggle.com",
      color: "hover-glow-pink",
    },
    {
      name: "Email",
      icon: Mail,
      href: "mailto:amartya@example.com",
      color: "hover-glow-pink",
    },
  ];

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden code-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8 fade-in">
            <div className="space-y-4">
              <p className="text-muted-foreground text-lg font-mono">
                &lt;greeting&gt;
              </p>
              <h1 className="text-4xl md:text-6xl font-bold">
                <span className="text-muted-foreground">Hello World, I am</span>
                <br />
                <span className="text-primary glow-green">Amartya Pandey</span>
              </h1>
              <div className="h-12 flex items-center">
                <p className="text-xl md:text-2xl text-secondary font-mono">
                  {displayText}
                  <span className="animate-blink">|</span>
                </p>
              </div>
              <p className="text-muted-foreground text-lg font-mono">
                &lt;/greeting&gt;
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground max-w-lg">
                I'm an AI/ML Engineer passionate about solving complex problems
                with data and code. I specialize in machine learning, natural
                language processing, and scalable AI systems, while keeping a
                hacker mindset for elegant solutions.
              </p>

              {/* Social Links */}
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <Button
                      key={social.name}
                      variant="outline"
                      size="lg"
                      className={`${social.color} transition-all duration-300 border-primary/20 hover:border-primary bg-card/50`}
                      asChild
                    >
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <IconComponent className="w-5 h-5 mr-2" />
                        {social.name}
                      </a>
                    </Button>
                  );
                })}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary-glow text-primary-foreground hover-glow-green font-mono"
                  onClick={() =>
                    document
                      .querySelector("#projects")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  View My Work
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground hover-glow-pink font-mono"
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Let's Connect
                </Button>
              </div>
            </div>
          </div>

          {/* Right side - Profile image */}
          <div className="flex justify-center lg:justify-end fade-in">
            <div className="relative">
              <div className="w-80 h-80 rounded-lg overflow-hidden glow-green">
                <img
                  src={profileImage}
                  alt="Amartya Pandey - AI/ML Engineer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative code elements */}
              <div className="absolute -top-4 -left-4 text-primary font-mono text-sm opacity-60">
                &lt;AI_Engineer&gt;
              </div>
              <div className="absolute -bottom-4 -right-4 text-secondary font-mono text-sm opacity-60">
                &lt;/Problem_Solver&gt;
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

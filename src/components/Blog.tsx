import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Blog = () => {
  const blogPosts = [
    {
      title: 'The Rise of Large Language Models',
      date: 'Aug 2025',
      readTime: '8 min read',
      excerpt: 'How LLMs are reshaping research and development across industries. A deep dive into transformer architectures, training methodologies, and the future of conversational AI.',
      tags: ['LLM', 'AI Research', 'Transformers'],
      link: '#',
      featured: true
    },
    {
      title: 'AI + Code: Why Coders Should Learn ML',
      date: 'Jun 2025',
      readTime: '6 min read',
      excerpt: 'Bridging the gap between software engineering and AI. Exploring how traditional programmers can transition into the world of machine learning and data science.',
      tags: ['Career', 'Machine Learning', 'Programming'],
      link: '#',
      featured: false
    },
    {
      title: 'Building Production-Ready ML Pipelines',
      date: 'May 2025',
      readTime: '12 min read',
      excerpt: 'A comprehensive guide to MLOps best practices, from model training to deployment and monitoring. Real-world lessons from scaling AI systems.',
      tags: ['MLOps', 'Production', 'DevOps'],
      link: '#',
      featured: false
    },
    {
      title: 'The Ethics of AI: Bias Detection in ML Models',
      date: 'Apr 2025',
      readTime: '10 min read',
      excerpt: 'Exploring fairness, accountability, and transparency in machine learning. Methods for detecting and mitigating bias in AI systems.',
      tags: ['AI Ethics', 'Bias', 'Fairness'],
      link: '#',
      featured: false
    }
  ];

  return (
    <section id="blog" className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 glow-green">
            &lt;blog /&gt;
          </h2>
          <div className="section-divider"></div>
          <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto">
            // Thoughts on AI, ML, and the future of technology
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-12 fade-in">
          {blogPosts
            .filter(post => post.featured)
            .map(post => (
              <Card key={post.title} className="bg-card/50 border-primary/30 hover:border-primary transition-all duration-300 hover-glow-green">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full font-mono">
                      Featured
                    </span>
                  </div>
                  <CardTitle className="text-2xl md:text-3xl font-bold text-foreground hover:text-primary transition-colors font-mono">
                    {post.title}
                  </CardTitle>
                  <div className="flex items-center gap-4 text-muted-foreground text-sm font-mono">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                  <CardDescription className="text-lg leading-relaxed mt-4">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-accent/20 text-accent-foreground text-xs rounded font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      className="border-primary hover:bg-primary hover:text-primary-foreground hover-glow-green font-mono"
                      asChild
                    >
                      <a href={post.link}>
                        Read More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>

        {/* Other Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in">
          {blogPosts
            .filter(post => !post.featured)
            .map(post => (
              <Card key={post.title} className="bg-card/50 border-border hover:border-secondary/50 transition-all duration-300 hover-glow-pink group">
                <CardHeader>
                  <div className="flex items-center gap-4 text-muted-foreground text-sm font-mono mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-secondary transition-colors font-mono line-clamp-2">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-muted/20 text-muted-foreground text-xs rounded font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-between text-secondary hover:text-secondary-foreground hover:bg-secondary/10 hover-glow-pink font-mono"
                      asChild
                    >
                      <a href={post.link}>
                        Read Article
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>

        {/* View All Posts */}
        <div className="text-center mt-12 fade-in">
          <Button
            variant="outline"
            size="lg"
            className="border-primary hover:bg-primary hover:text-primary-foreground hover-glow-green font-mono"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            View All Posts
          </Button>
        </div>

        {/* Blog Stats */}
        <div className="mt-16 fade-in">
          <div className="bg-card/30 p-8 rounded-lg border border-accent/20">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <div className="text-muted-foreground font-mono">Articles Published</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary mb-2">5K+</div>
                <div className="text-muted-foreground font-mono">Total Reads</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">12</div>
                <div className="text-muted-foreground font-mono">Topics Covered</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;

import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Github, Linkedin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent! 🚀",
        description: "Thanks for reaching out! I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'amartya@example.com',
      href: 'mailto:amartya@example.com',
      color: 'text-primary'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'India',
      href: '#',
      color: 'text-secondary'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 XXXXX XXXXX',
      href: 'tel:+91XXXXXXXXX',
      color: 'text-primary'
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com',
      color: 'hover-glow-green',
      username: '@amartya'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://linkedin.com',
      color: 'hover-glow-green',
      username: '/in/amartya-pandey'
    },
    {
      name: 'Kaggle',
      icon: ExternalLink,
      href: 'https://kaggle.com',
      color: 'hover-glow-pink',
      username: '@amartyapandey'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 glow-green">
            &lt;contact_me /&gt;
          </h2>
          <div className="section-divider"></div>
          <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto">
            // Let's build something amazing together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="fade-in">
            <Card className="bg-card/50 border-border">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-primary font-mono">
                  &lt;send_message&gt;
                </CardTitle>
                <CardDescription>
                  Have a project in mind? Want to collaborate? Drop me a message!
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground font-mono">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      required
                      className="bg-input border-border focus:border-primary focus:ring-primary font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground font-mono">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      required
                      className="bg-input border-border focus:border-primary focus:ring-primary font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground font-mono">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project or just say hi!"
                      required
                      rows={6}
                      className="bg-input border-border focus:border-primary focus:ring-primary font-mono resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-glow text-primary-foreground hover-glow-green font-mono"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>

                <p className="text-primary font-mono text-sm mt-6">
                  &lt;/send_message&gt;
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info & Social */}
          <div className="space-y-8 fade-in">
            {/* Contact Information */}
            <Card className="bg-card/50 border-border">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-secondary font-mono">
                  &lt;contact_info&gt;
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg bg-accent/20 ${item.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground font-mono">{item.label}</p>
                        <a
                          href={item.href}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  );
                })}
                <p className="text-secondary font-mono text-sm mt-6">
                  &lt;/contact_info&gt;
                </p>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="bg-card/50 border-border">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-primary font-mono">
                  &lt;social_links&gt;
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {socialLinks.map((social) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-4 p-4 rounded-lg border border-border bg-accent/10 hover:bg-accent/20 transition-all duration-300 ${social.color} group`}
                      >
                        <IconComponent className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                        <div>
                          <p className="font-semibold text-foreground group-hover:text-primary transition-colors font-mono">
                            {social.name}
                          </p>
                          <p className="text-sm text-muted-foreground font-mono">
                            {social.username}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
                <p className="text-primary font-mono text-sm mt-6">
                  &lt;/social_links&gt;
                </p>
              </CardContent>
            </Card>

            {/* Quick Response Time */}
            <div className="bg-card/30 p-6 rounded-lg border border-primary/20">
              <h3 className="text-lg font-bold text-primary mb-3 font-mono">
                &lt;response_time&gt;
              </h3>
              <p className="text-muted-foreground font-mono">
                I typically respond within <span className="text-primary">24 hours</span>. 
                For urgent matters, feel free to reach out on LinkedIn.
              </p>
              <p className="text-primary font-mono text-sm mt-3">
                &lt;/response_time&gt;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
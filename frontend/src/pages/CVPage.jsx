import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, ExternalLink, Briefcase, GraduationCap, Award, Code, Palette, Star } from 'lucide-react';
import { cvData } from '../mock';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';

const CVPage = () => {
  const [activeSection, setActiveSection] = useState('about');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-900">{cvData.personal.name}</h1>
            <div className="hidden md:flex items-center gap-6">
              {['about', 'experience', 'education', 'skills', 'portfolio', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-colors capitalize hover:text-teal-600 ${
                    activeSection === section ? 'text-teal-600' : 'text-slate-600'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <Badge className="mb-4 bg-teal-100 text-teal-700 hover:bg-teal-100">
              {cvData.personal.title}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              {cvData.personal.name}
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed">
              {cvData.personal.tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={() => scrollToSection('portfolio')} 
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                View Portfolio
              </Button>
              <Button 
                onClick={() => scrollToSection('contact')} 
                variant="outline"
                className="border-slate-300 hover:bg-slate-50"
              >
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Palette className="w-6 h-6 text-teal-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">About Me</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                {cvData.personal.bio}
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-700">
                <Mail className="w-5 h-5 text-teal-600" />
                <a href={`mailto:${cvData.personal.email}`} className="hover:text-teal-600 transition-colors">
                  {cvData.personal.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Phone className="w-5 h-5 text-teal-600" />
                <span>{cvData.personal.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <MapPin className="w-5 h-5 text-teal-600" />
                <span>{cvData.personal.location}</span>
              </div>
              <Separator className="my-4" />
              <div className="flex gap-4">
                <a 
                  href={cvData.personal.social.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-teal-600 transition-colors"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a 
                  href={cvData.personal.social.behance} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-teal-600 transition-colors"
                >
                  <ExternalLink className="w-6 h-6" />
                </a>
                <a 
                  href={cvData.personal.social.dribbble} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-teal-600 transition-colors"
                >
                  <ExternalLink className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="w-6 h-6 text-teal-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Experience</h2>
          </div>
          <div className="space-y-8">
            {cvData.experience.map((exp, index) => (
              <Card key={exp.id} className="border-l-4 border-l-teal-500 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <CardTitle className="text-2xl text-slate-900">{exp.title}</CardTitle>
                      <CardDescription className="text-lg text-teal-600 font-medium">
                        {exp.company}
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="w-fit">{exp.period}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 mb-4">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-600">
                        <Star className="w-4 h-4 text-teal-600 mt-1 flex-shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <GraduationCap className="w-6 h-6 text-teal-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Education</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {cvData.education.map((edu) => (
              <Card key={edu.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-900">{edu.degree}</CardTitle>
                  <CardDescription className="text-lg font-medium text-teal-600">
                    {edu.major}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 font-medium mb-2">{edu.school}</p>
                  <Badge variant="outline" className="mb-3">{edu.period}</Badge>
                  {edu.honors && (
                    <div className="flex items-start gap-2 mt-3">
                      <Award className="w-4 h-4 text-teal-600 mt-1" />
                      <p className="text-sm text-slate-600">{edu.honors}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Code className="w-6 h-6 text-teal-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Skills & Expertise</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvData.skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-900">{skill.name}</span>
                  <span className="text-sm text-slate-600">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Palette className="w-6 h-6 text-teal-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Featured Work</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cvData.portfolio.map((project) => (
              <Card 
                key={project.id} 
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden border-0"
                style={{ backgroundColor: project.color + '15' }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge 
                      className="text-white"
                      style={{ backgroundColor: project.color }}
                    >
                      {project.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-slate-900 group-hover:text-teal-600 transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Let's Work Together</h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              onClick={() => window.location.href = `mailto:${cvData.personal.email}`}
              className="bg-teal-600 hover:bg-teal-700 text-white"
            >
              <Mail className="w-4 h-4 mr-2" />
              Email Me
            </Button>
            <Button 
              onClick={() => window.open(cvData.personal.social.linkedin, '_blank')}
              variant="outline"
              className="border-slate-300 hover:bg-slate-50"
            >
              <Linkedin className="w-4 h-4 mr-2" />
              Connect on LinkedIn
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400">
            © {new Date().getFullYear()} {cvData.personal.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default CVPage;
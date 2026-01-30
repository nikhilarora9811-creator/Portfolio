import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin, Linkedin, ExternalLink, Briefcase, GraduationCap, Award, Code, Palette, Star, Sparkles, TrendingUp, Target, Zap, Globe, Search } from 'lucide-react';
import { cvData } from '../mock';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';

const CVPage = () => {
  const [activeSection, setActiveSection] = useState('about');
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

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

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  // Animated Section Component
  const AnimatedSection = ({ children, id, className }) => {
    const [ref, inView] = useInView({
      threshold: 0.1,
      triggerOnce: false
    });

    return (
      <motion.section
        id={id}
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={containerVariants}
        className={className}
      >
        {children}
      </motion.section>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-teal-200/30 to-blue-200/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"
        />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-200 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.h1 
              whileHover={{ scale: 1.05 }}
              className="text-xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent cursor-pointer"
            >
              {cvData.personal.name}
            </motion.h1>
            <div className="hidden md:flex items-center gap-6">
              {['about', 'experience', 'education', 'skills', 'portfolio', 'contact'].map((section) => (
                <motion.button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`text-sm font-medium transition-all capitalize ${
                    activeSection === section 
                      ? 'text-teal-600 font-semibold' 
                      : 'text-slate-600 hover:text-teal-600'
                  }`}
                >
                  {section}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section 
        style={{ opacity, scale }}
        className="pt-32 pb-20 px-6 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Badge className="mb-4 bg-gradient-to-r from-teal-500 to-blue-500 text-white hover:from-teal-600 hover:to-blue-600">
                <Sparkles className="w-3 h-3 mr-1" />
                {cvData.personal.title}
              </Badge>
            </motion.div>
            
            <motion.h1 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-teal-700 to-slate-900 bg-clip-text text-transparent mb-6 leading-tight"
            >
              {cvData.personal.name}
            </motion.h1>
            
            <motion.p 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed"
            >
              {cvData.personal.tagline}
            </motion.p>
            
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  onClick={() => scrollToSection('portfolio')} 
                  className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white shadow-lg"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  View Portfolio
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  onClick={() => scrollToSection('contact')} 
                  variant="outline"
                  className="border-slate-300 hover:bg-slate-50 hover:border-teal-500"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Get in Touch
                </Button>
              </motion.div>
            </motion.div>

            {/* Floating Stats */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 grid grid-cols-3 gap-6"
            >
              {[
                { icon: TrendingUp, label: "3+ Years", sublabel: "Experience" },
                { icon: Target, label: "6+ Projects", sublabel: "Completed" },
                { icon: Zap, label: "AI-Powered", sublabel: "Solutions" }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-slate-200 shadow-sm"
                >
                  <stat.icon className="w-6 h-6 text-teal-600 mb-2" />
                  <div className="font-bold text-slate-900">{stat.label}</div>
                  <div className="text-sm text-slate-600">{stat.sublabel}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* About Section */}
      <AnimatedSection id="about" className="py-20 px-6 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Palette className="w-6 h-6 text-teal-600" />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">About Me</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div variants={itemVariants}>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                {cvData.personal.bio}
              </p>
              
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-teal-600" />
                  Languages
                </h3>
                <div className="flex gap-3">
                  {cvData.personal.languages.map((lang, idx) => (
                    <Badge key={idx} variant="outline" className="px-3 py-1">
                      {lang.name} - {lang.level}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.a 
                href={`mailto:${cvData.personal.email}`}
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center gap-3 text-slate-700 hover:text-teal-600 transition-all p-3 rounded-lg hover:bg-teal-50"
              >
                <Mail className="w-5 h-5 text-teal-600" />
                <span className="hover:underline">{cvData.personal.email}</span>
              </motion.a>
              
              <motion.div 
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center gap-3 text-slate-700 p-3 rounded-lg hover:bg-teal-50 transition-all"
              >
                <Phone className="w-5 h-5 text-teal-600" />
                <span>{cvData.personal.phone}</span>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center gap-3 text-slate-700 p-3 rounded-lg hover:bg-teal-50 transition-all"
              >
                <MapPin className="w-5 h-5 text-teal-600" />
                <span>{cvData.personal.location}</span>
              </motion.div>
              
              <Separator className="my-4" />
              
              <div className="flex gap-4">
                <motion.a 
                  href={cvData.personal.social.linkedin}
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-slate-600 hover:text-teal-600 transition-colors p-2 rounded-lg hover:bg-teal-50"
                >
                  <Linkedin className="w-6 h-6" />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Experience Section */}
      <AnimatedSection id="experience" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-12">
            <Briefcase className="w-6 h-6 text-teal-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Experience</h2>
          </motion.div>
          
          <div className="space-y-8">
            {cvData.experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={cardVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="border-l-4 border-l-teal-500 hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <div>
                        <CardTitle className="text-2xl text-slate-900 flex items-center gap-2">
                          {exp.title}
                          {exp.type === 'current' && (
                            <Badge className="bg-green-100 text-green-700">Current</Badge>
                          )}
                        </CardTitle>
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
                        <motion.li 
                          key={idx}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-start gap-2 text-slate-600"
                        >
                          <Star className="w-4 h-4 text-teal-600 mt-1 flex-shrink-0" />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Education Section */}
      <AnimatedSection id="education" className="py-20 px-6 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-12">
            <GraduationCap className="w-6 h-6 text-teal-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Education & Certifications</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {cvData.education.map((edu) => (
              <motion.div
                key={edu.id}
                variants={cardVariants}
                whileHover={{ scale: 1.05, rotate: 1 }}
              >
                <Card className="hover:shadow-xl transition-all duration-300 h-full bg-gradient-to-br from-white to-slate-50">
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
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Award className="w-6 h-6 text-teal-600" />
              Achievements, Certifications & Activities
            </h3>
            
            {/* Professional Certifications */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-teal-700 mb-4 flex items-center gap-2">
                <Code className="w-5 h-5" />
                Professional Certifications
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                {cvData.certifications.filter(cert => cert.category === 'professional').map((cert) => (
                  <motion.div
                    key={cert.id}
                    whileHover={{ scale: 1.03 }}
                    className="p-6 border-2 border-teal-200 rounded-xl bg-gradient-to-br from-teal-50 to-white hover:shadow-lg transition-all"
                  >
                    <h4 className="font-semibold text-slate-900 mb-2">{cert.title}</h4>
                    <p className="text-teal-600 font-medium mb-2">{cert.organization}</p>
                    <p className="text-sm text-slate-600 mb-2">{cert.description}</p>
                    <Badge variant="outline">{cert.date}</Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Leadership & Society */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-purple-700 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Leadership & Society
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                {cvData.certifications.filter(cert => cert.category === 'leadership').map((cert) => (
                  <motion.div
                    key={cert.id}
                    whileHover={{ scale: 1.03 }}
                    className="p-6 border-2 border-purple-200 rounded-xl bg-gradient-to-br from-purple-50 to-white hover:shadow-lg transition-all"
                  >
                    <h4 className="font-semibold text-slate-900 mb-2">{cert.title}</h4>
                    <p className="text-purple-600 font-medium mb-2">{cert.organization}</p>
                    <p className="text-sm text-slate-600 mb-2">{cert.description}</p>
                    <Badge className="bg-purple-100 text-purple-700">{cert.date}</Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Sports Achievement */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-orange-700 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Sports Achievement
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                {cvData.certifications.filter(cert => cert.category === 'sports').map((cert) => (
                  <motion.div
                    key={cert.id}
                    whileHover={{ scale: 1.03, rotate: 1 }}
                    className="p-6 border-2 border-orange-200 rounded-xl bg-gradient-to-br from-orange-50 to-white hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-slate-900">{cert.title}</h4>
                      <Badge className="bg-orange-500 text-white">🥉 Bronze</Badge>
                    </div>
                    <p className="text-orange-600 font-medium mb-2">{cert.organization}</p>
                    <p className="text-sm text-slate-600 mb-2">{cert.description}</p>
                    <Badge variant="outline">{cert.date}</Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Activities & Social Contributions */}
            <div>
              <h4 className="text-lg font-semibold text-blue-700 mb-4 flex items-center gap-2">
                <Star className="w-5 h-5" />
                Activities & Social Contributions
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                {cvData.certifications.filter(cert => cert.category === 'activities').map((cert) => (
                  <motion.div
                    key={cert.id}
                    whileHover={{ scale: 1.03 }}
                    className="p-6 border-2 border-blue-200 rounded-xl bg-gradient-to-br from-blue-50 to-white hover:shadow-lg transition-all"
                  >
                    <h4 className="font-semibold text-slate-900 mb-2">{cert.title}</h4>
                    <p className="text-blue-600 font-medium mb-2">{cert.organization}</p>
                    <p className="text-sm text-slate-600 mb-2">{cert.description}</p>
                    <Badge variant="outline">{cert.date}</Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Skills Section */}
      <AnimatedSection id="skills" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-12">
            <Code className="w-6 h-6 text-teal-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Skills & Expertise</h2>
          </motion.div>

          {/* AI Skills Highlight */}
          <motion.div 
            variants={itemVariants}
            className="mb-12 p-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl text-white"
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-8 h-8" />
              <h3 className="text-2xl font-bold">AI-Powered Productivity Expert</h3>
            </div>
            <p className="text-lg leading-relaxed">
              Leveraging cutting-edge AI tools to enhance productivity and efficiency in digital marketing and design workflows. Specialized in using AI for content creation, SEO optimization, and data-driven decision making.
            </p>
          </motion.div>

          {/* SEO Tools Mastery */}
          <motion.div 
            variants={itemVariants}
            className="mb-12 p-8 bg-gradient-to-r from-teal-500 to-blue-500 rounded-2xl text-white"
          >
            <div className="flex items-center gap-3 mb-4">
              <Search className="w-8 h-8" />
              <h3 className="text-2xl font-bold">SEO Tools Mastery</h3>
            </div>
            <p className="text-lg mb-4">Core expertise in industry-leading SEO and analytics tools:</p>
            <div className="flex flex-wrap gap-2">
              {cvData.seoTools.map((tool, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Badge className="bg-white text-teal-700 hover:bg-slate-100 px-3 py-1">
                    {tool}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvData.skills.map((skill, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-900">{skill.name}</span>
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="text-sm text-slate-600"
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.05, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-teal-500 to-blue-500 rounded-full"
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Portfolio Section */}
      <AnimatedSection id="portfolio" className="py-20 px-6 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-12">
            <Palette className="w-6 h-6 text-teal-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Featured Work</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cvData.portfolio.map((project, index) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card 
                  className="group cursor-pointer hover:shadow-2xl transition-all duration-300 overflow-hidden border-0 h-full"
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
                    <div className="flex gap-2 text-sm text-slate-600">
                      <Badge variant="outline" className="text-xs">{project.role}</Badge>
                      <Badge variant="outline" className="text-xs">{project.duration}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ scale: 1.1 }}
                        >
                          <Badge variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Contact Section */}
      <AnimatedSection id="contact" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Let's Work Together</h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            <motion.a
              href={`mailto:${cvData.personal.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white shadow-lg"
              >
                <Mail className="w-4 h-4 mr-2" />
                Email Me
              </Button>
            </motion.a>
            
            <motion.a
              href={cvData.personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline"
                className="border-slate-300 hover:bg-slate-50 hover:border-teal-500"
              >
                <Linkedin className="w-4 h-4 mr-2" />
                Connect on LinkedIn
              </Button>
            </motion.a>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-8 px-6 bg-slate-900 text-white relative z-10"
      >
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400">
            © {new Date().getFullYear()} {cvData.personal.name}. All rights reserved.
          </p>
        </div>
      </motion.footer>
    </div>
  );
};

export default CVPage;
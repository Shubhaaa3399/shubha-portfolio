import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Heart, Star, Award, Book, Code, Brain, Sparkles } from 'lucide-react';

import SHUBHA_IMG from './assets/SHUBHALAXMI.jpg';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'education', 'projects', 'achievements', 'aiml', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          return scrollPosition >= offsetTop && scrollPosition < offsetBottom;
        }
        return false;
      });
      
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <div style={styles.navContent}>
            <div style={styles.logo}>
              Shubha ✨
            </div>
            <div style={styles.navLinks}>
              {[
                { id: 'about', label: 'About' },
                { id: 'education', label: 'Education' },
                { id: 'projects', label: 'Projects' },
                { id: 'achievements', label: 'Achievements' },
                { id: 'contact', label: 'Contact' }
              ].map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  style={{
                    ...styles.navButton,
                    ...(activeSection === id ? styles.navButtonActive : {})
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" style={styles.heroSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.heroContent}>
            <div style={styles.avatar}>
              <img 
                src={SHUBHA_IMG}
                alt="Shubha Laxmi Ghimire professional headshot" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} 
              />
            </div>
            <h1 style={styles.heroTitle}>
              Hi, I'm <span style={styles.nameHighlight}>Shubha Laxmi Ghimire</span>
            </h1>
            <p style={styles.heroSubtitle}>
              Full-Stack Developer | AI & ML Enthusiast ✨
            </p>
            <div style={styles.socialLinks}>
              <a href="https://github.com/settings/profile" target="_blank" rel="noopener noreferrer" 
                 style={styles.socialButton}>
                <Github size={24} color="#374151" />
              </a>
              <a href="https://www.linkedin.com/in/shubha-laxmi-ghimire/" target="_blank" rel="noopener noreferrer"
                 style={styles.socialButton}>
                <Linkedin size={24} color="#2563eb" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={styles.section}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionTitle}>
            About Me <Heart size={32} color="#ec4899" style={styles.inlineIcon} />
          </h2>
          <div style={styles.card}>
            <div style={styles.aboutGrid}>
              <div style={styles.aboutText}>
                <p style={styles.paragraph}>
                  I'm a passionate full-stack developer with expertise in <strong style={styles.highlight}>Python, Java, React</strong>, and various other programming languages. I love creating digital solutions that make a difference!
                </p>
                <p style={styles.paragraph}>
                  My heart beats for <strong style={styles.highlight}>AI & ML</strong>, where I explore innovative applications that can solve real-world problems. The intersection of technology and human needs fascinates me endlessly.
                </p>
                <p style={styles.paragraph}>
                  As the <strong style={styles.highlight}>Head of Entrepreneurship at SSRC</strong>, I lead initiatives that foster innovation and creative thinking among students.
                </p>
              </div>
              <div style={styles.aboutVisual}>
                <div style={styles.visualCard}>
                  <div style={styles.visualIcon}>🚀</div>
                  <h3 style={styles.visualTitle}>Always Learning</h3>
                  <p style={styles.visualDesc}>Exploring new technologies and pushing boundaries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" style={styles.sectionAlt}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionTitle}>
            Education <Book size={32} color="#ec4899" style={styles.inlineIcon} />
          </h2>
          <div style={styles.educationGrid}>
            <div style={styles.educationCard}>
              <div style={styles.educationIcon}>🎓</div>
              <div style={styles.educationContent}>
                <h3 style={styles.educationTitle}>Birmingham City University</h3>
                <p style={styles.educationDegree}>Bachelor of Science in Computer Science</p>
                <p style={styles.educationYear}>2024 – Present</p>
              </div>
            </div>
            <div style={styles.educationCard}>
              <div style={styles.educationIcon}>📚</div>
              <div style={styles.educationContent}>
                <h3 style={styles.educationTitle}>Kathmandu Model College</h3>
                <p style={styles.educationDegree}>Higher Secondary Education (+2)</p>
                <p style={styles.educationYear}>2020 – 2022 | GPA: 3.5 | IELTS: 7.0</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={styles.section}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionTitle}>
            Projects <Code size={32} color="#ec4899" style={styles.inlineIcon} />
          </h2>
          <div style={styles.projectsGrid}>
            <div style={styles.projectCard}>
              <div style={styles.projectIcon}>🎨</div>
              <h3 style={styles.projectTitle}>E-commerce Kitchenware Design</h3>
              <p style={styles.projectDesc}>
                Designed a beautiful and responsive e-commerce website for kitchenware using modern UI/UX principles.
              </p>
              <div style={styles.techTags}>
                <span style={styles.techTag}>Figma</span>
                <span style={styles.techTag}>HTML</span>
                <span style={styles.techTag}>CSS</span>
              </div>
            </div>
            <div style={styles.projectCard}>
              <div style={styles.projectIcon}>🏥</div>
              <h3 style={styles.projectTitle}>Hospital Management System</h3>
              <p style={styles.projectDesc}>
                Automated patient records and scheduling system built with Python, implementing object-oriented programming principles.
              </p>
              <div style={styles.techTags}>
                <span style={styles.techTag}>Python</span>
                <span style={styles.techTag}>OOP</span>
                <span style={styles.techTag}>Automation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" style={styles.sectionAlt}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionTitle}>
            Achievements <Award size={32} color="#ec4899" style={styles.inlineIcon} />
          </h2>
          <div style={styles.achievementCard}>
            <div style={styles.achievementIcon}>
              <Star size={40} color="white" />
            </div>
            <h3 style={styles.achievementTitle}>🏀 Basketball Gold Medalist</h3>
            <p style={styles.achievementSubtitle}>Intercollege Female Basketball Championship</p>
            <p style={styles.achievementYear}>KMC College • 2022</p>
          </div>
        </div>
      </section>

      {/* AI & ML Passions Section */}
      <section id="aiml" style={styles.section}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionTitle}>
            AI & ML Passions <Brain size={32} color="#ec4899" style={styles.inlineIcon} />
          </h2>
          <div style={styles.card}>
            <div style={styles.aimlGrid}>
              <div style={styles.aimlItem}>
                <div style={styles.aimlIcon}>🤖</div>
                <h3 style={styles.aimlTitle}>Machine Learning</h3>
                <p style={styles.aimlDesc}>Exploring algorithms that learn and adapt</p>
              </div>
              <div style={styles.aimlItem}>
                <div style={styles.aimlIcon}>🧠</div>
                <h3 style={styles.aimlTitle}>Neural Networks</h3>
                <p style={styles.aimlDesc}>Deep learning architectures and applications</p>
              </div>
              <div style={styles.aimlItem}>
                <div style={styles.aimlIcon}>✨</div>
                <h3 style={styles.aimlTitle}>Real-world Applications</h3>
                <p style={styles.aimlDesc}>AI solutions for everyday problems</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={styles.contactSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionTitle}>
            Let's Connect! <Sparkles size={32} color="#ec4899" style={styles.inlineIcon} />
          </h2>
          <div style={styles.contactCard}>
            <div style={styles.contactIcon}>
              <Mail size={40} color="#ec4899" />
            </div>
            <h3 style={styles.contactTitle}>Ready to collaborate?</h3>
            <p style={styles.contactDesc}>Let's create something amazing together!</p>
            <div style={styles.contactButtons}>
              <a href="mailto:shubha@example.com" style={styles.emailButton}>
                Send Email 💌
              </a>
              <a href="https://github.com/settings/profile" target="_blank" rel="noopener noreferrer"
                 style={styles.contactSocial}>
                <Github size={24} color="white" />
              </a>
              <a href="https://www.linkedin.com/in/shubha-laxmi-ghimire/" target="_blank" rel="noopener noreferrer"
                 style={styles.contactSocialLinkedIn}>
                <Linkedin size={24} color="white" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>Made with 💖 by Shubha Laxmi Ghimire</p>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  navbar: {
    position: 'fixed',
    top: 0,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid #fbcfe8',
    zIndex: 50,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  navContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 0',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  navLinks: {
    display: 'flex',
    gap: '1.5rem',
  },
  navButton: {
    padding: '0.5rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.875rem',
    fontWeight: '500',
    border: 'none',
    backgroundColor: 'transparent',
    color: '#6b7280',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  navButtonActive: {
    backgroundColor: '#fbcfe8',
    color: '#9d174d',
  },
  heroSection: {
    paddingTop: '5rem',
    paddingBottom: '4rem',
    padding: '5rem 1rem 4rem',
  },
  sectionContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    textAlign: 'center',
  },
  heroContent: {
    marginBottom: '2rem',
  },
  avatar: {
    width: '8rem',
    height: '8rem',
    margin: '0 auto 1.5rem',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '1rem',
  },
  nameHighlight: {
    background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    color: '#6b7280',
    marginBottom: '2rem',
  },
  socialLinks: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
  },
  socialButton: {
    padding: '0.75rem',
    backgroundColor: 'white',
    borderRadius: '50%',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    padding: '4rem 1rem',
  },
  sectionAlt: {
    padding: '4rem 1rem',
    backgroundColor: '#fdf2f8',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '3rem',
    color: '#1f2937',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
  },
  inlineIcon: {
    marginLeft: '0.5rem',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '1.5rem',
    padding: '2rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '1px solid #fbcfe8',
  },
  aboutGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '2rem',
    alignItems: 'center',
  },
  aboutText: {
    textAlign: 'left',
  },
  paragraph: {
    color: '#374151',
    fontSize: '1.125rem',
    lineHeight: '1.7',
    marginBottom: '1.5rem',
  },
  highlight: {
    color: '#ec4899',
  },
  aboutVisual: {
    textAlign: 'center',
  },
  visualCard: {
    background: 'linear-gradient(135deg, #fce7f3, #fdf2f8)',
    borderRadius: '1.5rem',
    padding: '2rem',
  },
  visualIcon: {
    fontSize: '3.75rem',
    marginBottom: '1rem',
  },
  visualTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '0.5rem',
  },
  visualDesc: {
    color: '#6b7280',
  },
  educationGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  educationCard: {
    backgroundColor: 'white',
    borderRadius: '1.5rem',
    padding: '2rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '1px solid #fbcfe8',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  educationIcon: {
    width: '3rem',
    height: '3rem',
    backgroundColor: '#fbcfe8',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    flexShrink: 0,
  },
  educationContent: {
    textAlign: 'left',
  },
  educationTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '0.5rem',
  },
  educationDegree: {
    color: '#ec4899',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  educationYear: {
    color: '#6b7280',
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '2rem',
  },
  projectCard: {
    backgroundColor: 'white',
    borderRadius: '1.5rem',
    padding: '2rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '1px solid #fbcfe8',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  projectIcon: {
    width: '3rem',
    height: '3rem',
    backgroundColor: '#fbcfe8',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    marginBottom: '1rem',
  },
  projectTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '1rem',
  },
  projectDesc: {
    color: '#6b7280',
    marginBottom: '1rem',
    lineHeight: '1.6',
  },
  techTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  techTag: {
    padding: '0.25rem 0.75rem',
    backgroundColor: '#fce7f3',
    color: '#be185d',
    borderRadius: '9999px',
    fontSize: '0.875rem',
  },
  achievementCard: {
    backgroundColor: 'white',
    borderRadius: '1.5rem',
    padding: '2rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '1px solid #fbcfe8',
    textAlign: 'center',
    display: 'inline-block',
  },
  achievementIcon: {
    width: '5rem',
    height: '5rem',
    background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1rem',
  },
  achievementTitle: {
    fontSize: '1.875rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '0.5rem',
  },
  achievementSubtitle: {
    fontSize: '1.25rem',
    color: '#ec4899',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  achievementYear: {
    color: '#6b7280',
  },
  aimlGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    textAlign: 'center',
  },
  aimlItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  aimlIcon: {
    width: '4rem',
    height: '4rem',
    backgroundColor: '#fbcfe8',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
  },
  aimlTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1f2937',
  },
  aimlDesc: {
    color: '#6b7280',
  },
  contactSection: {
    padding: '4rem 1rem',
    background: 'linear-gradient(135deg, #fce7f3, #fdf2f8)',
  },
  contactCard: {
    backgroundColor: 'white',
    borderRadius: '1.5rem',
    padding: '2rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '1px solid #fbcfe8',
    display: 'inline-block',
    textAlign: 'center',
  },
  contactIcon: {
    width: '5rem',
    height: '5rem',
    backgroundColor: '#fbcfe8',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.5rem',
  },
  contactTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '1rem',
  },
  contactDesc: {
    color: '#6b7280',
    marginBottom: '1.5rem',
  },
  contactButtons: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1.5rem',
  },
  emailButton: {
    padding: '0.75rem 2rem',
    background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    color: 'white',
    borderRadius: '9999px',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'all 0.3s ease',
  },
  contactSocial: {
    padding: '0.75rem',
    backgroundColor: '#1f2937',
    color: 'white',
    borderRadius: '50%',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  },
  contactSocialLinkedIn: {
    padding: '0.75rem',
    backgroundColor: '#2563eb',
    color: 'white',
    borderRadius: '50%',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  },
  footer: {
    padding: '2rem 1rem',
    textAlign: 'center',
  },
  footerText: {
    color: '#6b7280',
    margin: 0,
  },
};

export default Portfolio;
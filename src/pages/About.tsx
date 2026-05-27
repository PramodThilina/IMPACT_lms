import React from 'react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Lightbulb, Target as TargetIcon, Award, Users, BookOpen, GraduationCap } from 'lucide-react';
import { mockApi } from '../lib/mockStore';
import img from '../assets/Impact Logo.png';

interface SectionVisibility {
  id: string;
  name: string;
  title: string;
  visible: boolean;
  page: string;
}

export function About() {
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({
    story: true,
    mission: true,
    vision: true,
    milestones: true,
    achievements: true,
    'about-cta': true
  });

  useEffect(() => {
    const fetchSectionVisibility = async () => {
      try {
        const sections = await mockApi.getSectionVisibility('about');
        const visibilityMap = sections.reduce((acc: Record<string, boolean>, section: SectionVisibility) => {
          acc[section.name] = section.visible;
          return acc;
        }, {});
        setVisibleSections(visibilityMap);
      } catch (error) {
        console.error('Failed to fetch section visibility:', error);
      }
    };

    fetchSectionVisibility();
  }, []);

  const milestones = [
    {
      year: "2008",
      title: "Foundation",
      description: "Impact Academy was established with a vision to transform English language education."
    },
    {
      year: "2012",
      title: "Online Platform Launch",
      description: "Launched our innovative online learning platform, making quality education accessible globally."
    },
    {
      year: "2015",
      title: "International Recognition",
      description: "Received international accreditation for our teaching methodology and curriculum."
    },
    {
      year: "2018",
      title: "Global Expansion",
      description: "Expanded our reach to serve students from over 50 countries worldwide."
    },
    {
      year: "2020",
      title: "Digital Innovation",
      description: "Introduced AI-powered learning tools and personalized study plans."
    },
    {
      year: "2023",
      title: "Excellence Award",
      description: "Recognized as the leading online English language education provider."
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: "Accredited Institution",
      description: "Internationally recognized for excellence in English language education"
    },
    {
      icon: Users,
      title: "Global Community",
      description: "Students from over 50 countries trust us with their language learning journey"
    },
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      description: "Structured learning paths for all proficiency levels"
    },
    {
      icon: GraduationCap,
      title: "Expert Faculty",
      description: "Native speakers with extensive teaching experience"
    }
  ];

  return (
    <main className="bg-white">
      {/* Hero Section */}
      {visibleSections.story && (
        <div className="bg-[#002147] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >

            <h1 className="text-4xl md:text-5xl font-bold mb-6">About iMpact English Academy</h1>
              {/* <p  className="text-xl opacity-90 max-w-3xl mx-auto" >
              Impact English Academy helps students develop real, usable English not just as a school
              subject, but as a life skill that builds confidence, clarity, and opportunity.
              We work with school students across Sri Lanka, guiding them through a structured system that
              strengthens reading, speaking, and thinking in English. 
              </p> */}

            
          </motion.div>
        </div>
      </div>
      )}

      {/* Info Section */}
      {visibleSections.story && (
      <div className="py-20">

        <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <img
                  src={img}
                  alt="About Impact Academy"
                  className="rounded-lg shadow-xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-[#00A676]  p-4 rounded-lg shadow-lg">
                  {/* Kept text-xl for small callout */}
                  <p className="text-white font-bold text-xl">8 Years</p>
                  <p className="text-white">of Excellence</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div>
                  {/* H2: text-3xl font-bold (Source of Truth) */}
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">About iMpact English Academy</h2>
                  {/* Paragraph: text-lg (Source of Truth) */}
                  <p className="text-lg text-gray-600 mb-6">
                    iMpact English Academy helps students develop real, usable English not just as a school
                    subject, but as a life skill that builds confidence, clarity, and opportunity.
                    We work with school students across Sri Lanka, guiding them through a structured system that
                    strengthens reading, speaking, and thinking in English.
                  </p>
                </div>

                {/* <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#002147] bg-opacity-10 p-3 rounded-lg">
                      <Lightbulb className="h-6 w-6 text-[#002147]" />
                    </div>
                    <div>
                      
                      <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
                      
                      <p className="text-lg text-gray-600">
                        To empower students with strong English skills that open doors to learning, confidence, and global opportunity.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-[#002147] bg-opacity-10 p-3 rounded-lg">
                      <TargetIcon className="h-6 w-6 text-[#002147]" />
                    </div>
                    <div>
                      
                      <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                      
                      <p className="text-lg text-gray-600">
                        To deliver high-quality, practical English education that transforms English from a subject into a lifelong skill.
                      </p>
                    </div>
                  </div>
                </div> */}
              </motion.div>
            </div>
          </div>
        </div>



        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2  className="text-3xl font-bold text-gray-900" >Our Story</h2>
            <p className="text-lg text-gray-600">
              Impact English Academy was founded from a simple realization: many students complete years
              of English education yet struggle to use the language in real life. This gap between learning and
              usage inspired the creation of a more practical, structured approach.
              Our focus is to help students understand how English works, use it naturally, and grow with
              confidence without relying on memorization or exam-only methods.
            </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="https://github.com/PramodThilina/IMPACT_lms/blob/main/impact_about.png?raw=true"
                alt="Students learning English"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-[#002147] p-4 rounded-lg shadow-lg">
                <p className="text-white font-bold">1 Year</p>
                <p className="text-white text-sm">to Fluency</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      )}

      {/* Vision & Mission */}
      {(visibleSections.vision || visibleSections.mission) && (
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <div className="bg-[#002147] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Lightbulb className="h-8 w-8 text-[#002147]" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-600">
                To empower students with strong English skills that open doors to learning, confidence, and global opportunity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <div className="bg-[#002147] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <TargetIcon className="h-8 w-8 text-[#002147]" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-600">
                To deliver high-quality, practical English education that transforms English from a subject into a lifelong skill.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <div className="bg-[#002147] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <TargetIcon className="h-8 w-8 text-[#002147]" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Commitment</h2>
              <p className="text-gray-600">
                We are committed to clarity, structure, and meaningful progress helping students build confidence through real understanding, not shortcuts.
              </p>
            </motion.div>

          </div>
        </div>
      </div>
      )}

      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-gray-900">Our Approach</h2>
              <p className="text-lg text-gray-600">
              Our one-year structured pathway develops English step by step from foundations to confident
              communication.<br></br>
              Students begin with a placement assessment and progress through clearly defined levels focused
              on: <br></br>
              <ul className="text-lg text-gray-600 space-y-2 list-disc ml-6">
                <li>reading and sound awareness</li>
                <li>sentence formation and expression</li>
                <li>grammatical clarity</li>
                <li>confident communication</li>
              </ul>
              Learning is guided, structured, and results-focused.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-gray-900">What We Believe</h2>
              <p className="text-lg text-gray-600">
              <ul className="text-lg text-gray-600 space-y-2 list-disc ml-6">
                <li>English should be learned as a <b>life skill</b>, not memorized</li>
                <li>Strong foundations lead to faster, long-term progress</li>
                <li>Confidence grows through understanding and practice</li>
                <li>Every child can learn effectively with the right guidance</li>
              </ul>
              </p>
            </motion.div>
            
            
          </div>
        </div>
      </div>



      {/* Milestones
      {visibleSections.milestones && (
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600">
              A timeline of our growth and achievements in transforming English education
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <div className="text-[#1849DA] font-bold text-2xl mb-2">{milestone.year}</div>
                <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                <p className="text-gray-600">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      )} */}

      {/* Achievements
      {visibleSections.achievements && (
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-600">
              Recognition and milestones that mark our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-[#1849DA] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="h-8 w-8 text-[#1849DA]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      )} */}

      {/* CTA Section */}
      {visibleSections['about-cta'] && (
      <div className="bg-[#002147] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Join Our Success Story
            </h2>
            <p className="text-[#90EE90] mb-8 text-lg">
              Be part of our growing community of successful English learners
            </p><a href="https://wa.me/+94774225570" target="_blank">
            <button className="bg-white text-[#002147] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#006400] hover:text-white transition-colors">
              Start Your Journey Today
            </button> </a>
          </motion.div>
        </div>
      </div>
      )}
    </main>
  );
}
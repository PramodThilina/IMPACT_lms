import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Target as TargetIcon, Award, Users, BookOpen, GraduationCap, MessageCircle, Globe, Puzzle, ChevronDown, ChevronUp } from 'lucide-react';
import { mockApi } from '../lib/mockStore';

interface SectionVisibility {
  id: string;
  name: string;
  title: string;
  visible: boolean;
  page: string;
}

interface Level {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  whoFor: string[];
  transformation: string;
  outcomes: string[];
  role: string;
  icon: React.ElementType;
  // ** ADDED: Image source property **
  imageSrc: string; 
}

export function Courses() {
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({
    story: true,
    mission: true,
    vision: true,
    milestones: true,
    achievements: true,
    'about-cta': true
  });

  const [expandedLevel, setExpandedLevel] = useState<string | null>(null);

  const levelRefs = useRef<Record<string, HTMLDivElement | null>>({});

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

  // ** ADDED: Logic to handle URL Anchor for scrolling and expansion **
  useEffect(() => {
    const hash = window.location.hash.substring(1); // Get the hash without '#' (e.g., 'A', 'B')
    if (hash) {
      const targetLevel = levels.find(level => level.id === hash);
      if (targetLevel) {
        // A. Set the level as expanded
        setExpandedLevel(hash);

        // B. Wait for the state update and render before scrolling
        const scrollTimeout = setTimeout(() => {
          const targetElement = levelRefs.current[hash];
          if (targetElement) {
            // Scroll to the top of the element
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100); 

        return () => clearTimeout(scrollTimeout);
      }
    }
  }, []); // Run only once on mount

  const toggleLevel = (levelId: string) => {
    setExpandedLevel(expandedLevel === levelId ? null : levelId);
  };

  const levels: Level[] = [
    {
      id: 'A',
      title: 'Level A : STARTER',
      subtitle: 'English Foundation',
      description: '• Alphabet • Phonics • Reading\nBuilds the reading foundation most schools skip.',
      gradient: 'bg-blue-400',
      whoFor: [
        'Students who cannot read English confidently',
        'Children who struggle with pronunciation',
        'Those who guess words instead of decoding',
        'Learners who lack confidence in speaking',
        'Beginners who need a strong foundation'
      ],
      transformation: 'Students learn how English actually works. They are trained to recognize sounds correctly, read words with confidence, understand meaning instead of memorizing, and express simple ideas clearly. Reading becomes natural, not stressful.',
      outcomes: [
        'Read English words confidently',
        'Pronounce sounds clearly',
        'Understand 1,000+ common words',
        'Read simple sentences smoothly',
        'Introduce themselves in English'
      ],
      role: 'Level A is the foundation stage. It prepares students for sentence building, confident speaking, grammar control, and higher-level communication. A strong start makes every next level easier and faster.',
      icon: BookOpen,
      imageSrc: 'https://github.com/PramodThilina/IMPACT_lms/blob/main/Impacters_Post%20Design_01.jpg?raw=true' // ** UPDATED **
    },
    {
      id: 'B',
      title: 'Level B : SETTER',
      subtitle: 'Sentence Building & Expression',
      description: '• Vocabulary • Sentences • Speaking\nBuilds the ability to form clear sentences and express ideas confidently.',
      gradient: 'bg-blue-600',
      whoFor: [
        'Students who can read but struggle to form sentences',
        'Learners who know words but can\'t speak smoothly',
        'Children who translate from Sinhala before speaking',
        'Students who lack confidence in expressing ideas',
        'Those who completed Level A or have basic reading ability'
      ],
      transformation: 'Students move from words to meaning. They learn how sentences are formed and how ideas flow in English. Speaking becomes structured, natural, and more confident. Thinking in English begins here.',
      outcomes: [
        'Build correct simple sentences',
        'Use common sentence patterns naturally',
        'Ask and answer basic questions',
        'Express daily ideas clearly',
        'Speak with better flow and confidence'
      ],
      role: 'Level B converts reading ability into expression. It prepares students for grammar control, longer speaking, and structured communication. This level forms the bridge between basics and real usage.',
      icon: MessageCircle,
      imageSrc: 'https://github.com/PramodThilina/IMPACT_lms/blob/main/Impacters_Post%20Design_02.jpg?raw=true' // ** UPDATED **
    },
    {
      id: 'C',
      title: 'Level C : SHINER',
      subtitle: 'Grammar Control & Clear Communication',
      description: '• Grammar • Accuracy • Structured Expression\nBuilds correctness, clarity, and control in communication.',
      gradient: 'bg-blue-800',
      whoFor: [
        'Students who can speak but make many grammar mistakes',
        'Learners who struggle to form correct sentences',
        'Those preparing for higher academic or spoken levels',
        'Students who want to speak more accurately and clearly'
      ],
      transformation: 'Students learn how English sentences really work. Grammar becomes a tool — not a fear. They start speaking with structure, accuracy, and confidence.',
      outcomes: [
        'Use grammar correctly in speech and writing',
        'Form clear and meaningful sentences',
        'Express ideas in an organized way',
        'Speak with better accuracy and confidence',
        'Handle everyday communication comfortably'
      ],
      role: 'Level C strengthens control and clarity. It prepares students for advanced communication, confident expression, and higher-level English use. This stage turns speaking into a reliable skill.',
      icon: Puzzle,
      imageSrc: 'https://github.com/PramodThilina/IMPACT_lms/blob/main/Impacters_Post%20Design_03.jpg?raw=true' // ** UPDATED **
    },
    {
      id: 'D',
      title: 'Level D : STRIKER',
      subtitle: 'Fluency, Thinking & Global Readiness',
      description: '• Advanced Speaking • Thinking Skills • Confidence\nTransforms students into confident, independent English users.',
      gradient: 'bg-[#002147]',
      whoFor: [
        'Students who can already speak but want fluency',
        'Learners aiming for high-level communication',
        'Students preparing for exams or future opportunities',
        'Those who want to think and express freely in English'
      ],
      transformation: 'Students stop "thinking about English" and start using it naturally. They develop fluency, clarity, and confidence in real-life situations. Communication becomes smooth, logical, and expressive.',
      outcomes: [
        'Speak fluently with confidence',
        'Express opinions and ideas clearly',
        'Communicate in real-life situations',
        'Think in English naturally',
        'Perform strongly in academic and global contexts'
      ],
      role: 'Level D completes the transformation. It brings together strong foundation, structured expression, accurate grammar, and fluent communication. This is where students become globally ready.',
      icon: Globe,
      imageSrc: 'https://github.com/PramodThilina/IMPACT_lms/blob/main/Impacters_Post%20Design_04.jpg?raw=true' // ** UPDATED **
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-[#002147] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="text-4xl font-bold mb-6" style={{ fontSize: '40px' }}>
              Transform Your English in One Year
            </h1>
            <p className="text-lg opacity-90 max-w-3xl mx-auto mb-8" style={{ fontSize: '16px' }}>
              Our proven 4-level system takes students from foundation to fluency. 
              Each level builds systematically toward confident, natural English communication.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Levels Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {levels.map((level, index) => (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`${level.gradient} rounded-2xl overflow-hidden shadow-xl scroll-mt-24`}
              >
                {/* Level Header - MODIFIED FOR IMAGE */}
                <div className="p-8 text-white flex flex-col md:flex-row md:justify-between">
                  {/* Image/Visual Container (Left Side on Desktop, Top on Mobile) */}
                  <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8 max-w-[200px] w-full">
                    {/* ** USING level.imageSrc HERE ** */}
                    <img 
                      src={level.imageSrc} 
                      alt={`${level.title} illustration`} 
                      className="w-full h-auto aspect-square object-cover rounded-lg shadow-lg"
                    />
                  </div>

                  {/* Text Content and Toggle (Right Side on Desktop, Bottom on Mobile) */}
                  <div className="flex-grow min-w-0">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div>
                          <h2 className="text-2xl font-bold mb-1" style={{ fontSize: '24px' }}>
                            {level.title}
                          </h2>
                          <h3 className="text-xl opacity-90">{level.subtitle}</h3>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleLevel(level.id)}
                        className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-colors flex-shrink-0 ml-4"
                      >
                        {expandedLevel === level.id ? (
                          <ChevronUp className="h-6 w-6" />
                        ) : (
                          <ChevronDown className="h-6 w-6" />
                        )}
                      </button>
                    </div>
                    
                    <p className="text-lg opacity-90 whitespace-pre-line" style={{ fontSize: '16px' }}>
                      {level.description}
                    </p>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedLevel === level.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white"
                  >
                    <div className="p-8 space-y-8">
                      {/* Who This Level Is For */}
                      <div>
                        <h4 className="text-xl font-semibold mb-4 text-[#002147]">
                          Who This Level Is For
                        </h4>
                        <ul className="space-y-2">
                          {level.whoFor.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-[#002147] rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-700" style={{ fontSize: '16px' }}>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* What Transformation Happens */}
                      <div>
                        <h4 className="text-xl font-semibold mb-4 text-[#002147]">
                          What Transformation Happens
                        </h4>
                        <p className="text-gray-700 leading-relaxed" style={{ fontSize: '16px' }}>
                          {level.transformation}
                        </p>
                      </div>

                      {/* Key Outcomes */}
                      <div>
                        <h4 className="text-xl font-semibold mb-4 text-[#002147]">
                          Key Outcomes
                        </h4>
                        <p className="text-gray-700 mb-4" style={{ fontSize: '16px' }}>
                          By the end of this level, students can:
                        </p>
                        <ul className="space-y-2">
                          {level.outcomes.map((outcome, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-[#002147] rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-700" style={{ fontSize: '16px' }}>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Role in the 1-Year Journey */}
                      <div>
                        <h4 className="text-xl font-semibold mb-4 text-[#002147]">
                          Role in the 1-Year Journey
                        </h4>
                        <p className="text-gray-700 leading-relaxed" style={{ fontSize: '16px' }}>
                          {level.role}
                        </p>
                      </div>

                      {/* Placement Assessment CTA */}
                      <div className="bg-gray-50 p-6 rounded-lg">
                        <h4 className="text-xl font-semibold mb-4 text-[#002147]">
                          Start With the Right Placement
                        </h4>
                        <p className="text-gray-700 mb-4" style={{ fontSize: '16px' }}>
                          Every student begins with a Placement Assessment to identify the correct starting level.
                        </p>
                        <a href="https://wa.me/+94774225570" target="_blank">
                        <button className="bg-[#002147] text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">
                          Book the Placement Assessment
                        </button>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky CTA Button for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 md:hidden z-50">
        <a href="https://wa.me/+94774225570" target="_blank">
        <button className="w-full bg-[#002147] text-white py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors">
          Book Placement Test
        </button>
        </a>
      </div>

      {/* Bottom padding for mobile to account for sticky button */}
      <div className="h-20 md:h-0"></div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Users, Award, Star, BookCheck, Clock, Trophy, ChevronLeft, ChevronRight, 
  MessageCircle, CheckCircle, Globe, Brain, GraduationCap
} from 'lucide-react';
import { ImageCarousel } from '../components/ImageCarousel';
import logo from '../assets/logo main.png';

interface CourseSection {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
}

const courseSectionsData: CourseSection[] = [
  {
    id: '1',
    title: 'Level A : STARTER',
    description: 'English Foundation',
    imageUrl: 'https://github.com/PramodThilina/IMPACT_lms/blob/main/Impacters_Post%20Design_01.jpg?raw=true',
    link: '/courses#A',
  },
  {
    id: '2',
    title: 'Level B : SETTER',
    description: 'Language Structure',
    imageUrl: 'https://github.com/PramodThilina/IMPACT_lms/blob/main/Impacters_Post%20Design_02.jpg?raw=true',
    link: '/courses#B',
  },
  {
    id: '3',
    title: 'Group C : SHINER',
    description: 'Independent Expression',
    imageUrl: 'https://github.com/PramodThilina/IMPACT_lms/blob/main/Impacters_Post%20Design_03.jpg?raw=true',
    link: '/courses#C',
  },
  {
    id: '4',
    title: 'Group D : STRIKER',
    description: 'Fluent Communication',
    imageUrl: 'https://github.com/PramodThilina/IMPACT_lms/blob/main/Impacters_Post%20Design_04.jpg?raw=true',
    link: '/courses#D',
  }
];

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const heroImages = [
    { url: "https://github.com/PramodThilina/IMPACT_lms/blob/main/white%20Impacters_Post%20Design_01.jpg?raw=true" },
    { url: "https://github.com/PramodThilina/IMPACT_lms/blob/main/white%20Impacters_Post%20Design_02.jpg?raw=true" },
    { url: "https://github.com/PramodThilina/IMPACT_lms/blob/main/white%20Impacters_Post%20Design_03.jpg?raw=true" },
    { url: "https://github.com/PramodThilina/IMPACT_lms/blob/main/white%20Impacters_Post%20Design_04.jpg?raw=true" }
  ];

  const testimonials = [
    {
      name: "Ashen Weerasingha",
      role: "Students Parent",
      image: "https://github.com/PramodThilina/IMPACT_lms/blob/main/Ashen%20Weerasingha.jpeg?raw=true",
      content: "මේ පන්තිය ගැන මුලින්ම අහද්දි මට හිතුනෙ අව්රුදු 11ක් උගන්වන දේවල් කොහොමද එක අව්රුද්දකින් ඉගනගන්නෙ කියල. මමත් හැමදාම දරුවා එක්ක පන්තියට ඉන්නවා. ඉතින් මන් හැමෝටම කියනවා මේක තමයි හරිම විදිහ. ළමයට ඉංග්‍රීසි ටික හොදට පුළුවන් වුනාම සියලුම ප්‍රශ්න ඉවරයි. school syllabus එක ඉගනගන්න school teacher උගන්වන ටික හොදටම ඇති."
    },
    {
      name: "Chesla Sampathi Sewwandi",
      role: "Students Parent",
      image: "https://github.com/PramodThilina/IMPACT_lms/blob/main/Chesla%20Sampathi%20Sewwandi.jpeg?raw=true",
      content: "මේ පන්තියට එන්න කලින් දරුවා අව්රුදු 5කට වඩා පන්ති ගියා. ඒත් එයාට එක දිගට වාක්‍ය 5 ක් කතාකරන්න පුළුවන් වුනේ නෑ. ඉංග්‍රීසි කතාකරන තැනකවත් ඉන්නෙ නෑ. පන්තියට සම්බන්ද වෙලා තවම මාස 04 ක් වගේ. ඇත්තටම මම හරිම සතුටුයි කියන්න දුවගෙ ඉංග්‍රීසි වලට තිබ්බ බය නැතිවෙලා තමන්ගෙ දේවල් ගැන එයා හරි විස්වා⁣සයෙන් කතා කරනවා. මේක ඉතාම සාර්ථක වැඩසටහනක්"
    },
    {
      name: "Ganga Kumari",
      role: "Students Parent",
      image: "https://github.com/PramodThilina/IMPACT_lms/blob/main/Ganga%20Kumari.jpeg?raw=true",
      content: "මගෙ දරුවො දෙන්නම ඉන්නෙ 7 වසරෙ. මගේ නොසැලකිලිමත් කම නිසා මට දරුවන්ට ඉංග්‍රීසි උගන්වන එක අතපසු වුනා. මම දරුවො දෙන්නව මේ පන්තියට බාර දෙද්දි ඇත්තම කිව්වොත් එයාලට අකුරු ටිකවත් හරියට බැරුව හිටියෙ. දැන් ඒ දෙන්න ගැන හැමෝම පුදුම වෙනවා. Practical Test වලදි එයාල කතාකරන හැටි දැක්කම මට පුදුම සතුටක් තියෙන්නෙ"
    },
    {
      name: "Saminda Vidana",
      role: "Students Parent",
      image: "https://github.com/PramodThilina/IMPACT_lms/blob/main/Saminda%20Vidana.jpeg?raw=true",
      content: "ඉස්සර මගේ ලමය Online පන්තියක තියන්නම බෑ. හරිම දගයි. මේ පන්තියෙදි ලමයි හිතාගන්න බැරි විදිහට වෙනස් වෙනවා. සන්සුන් වෙනවා. ළමයගෙ ආකල්ප සම්පූර්ණයෙන්ම වෙනස්වෙනවා. මගේ ළමයට දැන් ඉංග්‍රීසි ප්‍රශ්ණයක් නෑ. එත් මම එයාව මේ පන්තියට තියනවා. එයත් ඒ පරිසරය එක්ක ඉන්න හරිම ආසයි."
    },
    {
      name: "Suganthi Leemat",
      role: "Students Parent",
      image: "https://github.com/PramodThilina/IMPACT_lms/blob/main/Suganthi%20Leema.jpeg?raw=true",
      content: "ඇත්තටම කියන්න කනගාටුයි ලංකාවෙ පාසල් ළමයින්ට වෙන්නෙ පුදුම අසාධාරණයක්. ඉස්කෝලෙ යන තාක්කල් ඉස්කෝලෙ උගන්වන එකම ඉගනගන්න ටියුෂන් යනවා. ඒ කරල කොහොම හරි සහතිකය ගන්නවා. ඇත්තට කුසලතාවය හදාගන්න තියෙන වටිනම කාලය නිකරුනේ ගෙවිල යනවා. මේ පන්තිය ඒ වැරුද්ද 100% ක් නිවැරදි කරනව කියල මට බය නැතිව කියන්න පුළුවන්."
    },
    {
      name: "Sudesh De Silva",
      role: "Students Parent",
      image: "https://github.com/PramodThilina/IMPACT_lms/blob/main/Sudesh%20De%20Silva%20(English%20Comment).jpeg?raw=true",
      content: "In Sri Lanka, children really struggle with English for so many years no? And we parents also just accept it, thinking that's how it is. But after seeing this program, I realized it doesn't have to be like that at all. If more children get this kind of chance, their whole future will change completely. I really feel this is something very special that's been made for our children."
    }
  ];

  const features = [
    {
      icon: Trophy,
      title: "1. Start from Current Level",
      description: "No assumptions. No wasted lessons. Our diagnostic placement test reveals your child's true starting point so we can build their path to fluency from exactly where they stand today, not where they're supposed to be."
    },
    {
      icon: Globe,
      title: "Strong Foundation",
      description: "We reject shortcuts. Before grammar rules or exam tricks, we teach students to hear, understand, and speak English naturally building the unshakeable foundation that makes everything else effortless."
    },
    {
      icon: Brain,
      title: "3. Structured Handbooks & Cambridge Alignment",
      description: "No more scrambling for resources. Every lesson is mapped in custom handbooks, every grade follows Cambridge standards. Your child gets a proven framework that transforms scattered effort into steady, measurable progress."
    },
    {
      icon: BookOpen,
      title: "4. Exam & Spoken Mastery with Individual Guidance",
      description: "Two goals. One expert mentor. Our Sri Lankan trainers don't just prepare students for tests they build real-world fluency alongside exam excellence. Your child learns to speak with confidence and score with precision"
    },
    {
      icon: Award,
      title: "5. AI Power + LMS Protection",
      description: "Technology that cares. Our AI tracks attendance, performance, and engagement in real time alerting us the moment a student struggles. We intervene early, support proactively, and ensure no child slips through the cracks."
    },
    {
      icon: GraduationCap,
      title: "6. Live Online Learning from Home",
      description: "World-class education without the commute. Live interactive sessions, immediate teacher feedback, and complete progress transparency delivered straight to your home. Safer. Smarter. Stronger results."
    }
  ];

  const stats = [
    { icon: Users, label: "Active Students Impacted", value: "600+" },
    { icon: Trophy, label: "System Led Success", value: "100%" }
  ];

  const glowBlue = 'shadow-[0_0_15px_0_rgba(24,73,218,0.5)] hover:shadow-[0_0_25px_5px_rgba(24,73,218,0.9)]';
  const glowGreen = 'shadow-[0_0_15px_0_rgba(0,166,118,0.5)] hover:shadow-[0_0_25px_5px_rgba(0,166,118,0.9)]';
  const glowWhite = 'shadow-[0_0_15px_0_rgba(255,255,255,0.5)] hover:shadow-[0_0_25px_5px_rgba(255,255,255,0.9)]';

  return (
    <main>
      {/* Hero */}
      <div className="relative min-h-[85vh] md:h-[80vh] bg-[#021140] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat 
               bg-[url('https://github.com/PramodThilina/IMPACT_lms/blob/main/Mobile%20view.jpg.jpeg?raw=true')] 
               md:bg-[url('https://github.com/PramodThilina/IMPACT_lms/blob/main/Hero%20page.jpg.jpeg?raw=true')]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-center md:text-left">
              <span className="inline-block bg-white/10 text-blue-200 px-4 py-1.5 rounded-full text-sm font-medium border border-white/10 backdrop-blur-sm mb-6">
                <img src={logo} alt="Impact English Academy" className="h-10 w-auto" />
              </span>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
                From Sri Lanka <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A676] to-[#4ADE80]">
                  to Global
                </span>
              </h1>
              <h3 className="text-xl font-semibold mb-6 text-white">
                This is not just another English class.
              </h3>
              <p className="text-lg opacity-90 mb-8 text-white max-w-xl mx-auto md:mx-0">
                We transform <b>Sri Lanka's young generation</b> into <b>fluent, confident global achievers, in just one year.</b>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a href="https://wa.me/+94774225570" target="_blank" rel="noreferrer">
                  <button className={`w-full sm:w-auto bg-[#00A676] text-white px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all ${glowGreen}`}>
                    Start the iMpact
                  </button>
                </a>
              </div>
              <p className="mt-6 text-gray-400 italic">One action. One system. One year.</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* iMpact Promise */}
      <div className="bg-[#E9EEF3]">
        <section className="py-20 text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h1 className="text-4xl md:text-5xl font-bold text-[#002147] mb-8">iMpact Promise</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
              We build the English foundation schools never did <br className="hidden md:block"/>
              <span className="text-[#00A676]">in just one year.</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              No memorizing. No translating. No fear. <br/> Just fluency, confidence, and a future without limits.
            </p>
            <div className="mt-8 font-bold text-xl text-[#002147] border-b-2 border-[#00A676] inline-block pb-2">
              Give us one year. Watch your child transform.
            </div>
          </motion.div>
        </section>

        <section className="py-20 bg-[#E9EEF3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h3 className="text-4xl md:text-5xl font-bold text-[#002147] mb-8 text-center md:text-left">The Problem No One Talks About</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-white p-2 rounded-lg shadow-sm"><MessageCircle className="h-6 w-6 text-[#006400]" /></div>
                  <p className="text-lg text-gray-700">Sri Lankan schools teach <em>through</em> English before students ever learn <em>in</em> English.</p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white p-2 rounded-lg shadow-sm"><BookCheck className="h-6 w-6 text-[#006400]" /></div>
                  <p className="text-lg text-gray-700">They're forced to study in a language they barely understand, leading to <b>memorization</b>.</p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white p-2 rounded-lg shadow-sm"><Clock className="h-6 w-6 text-[#006400]" /></div>
                  <p className="text-lg text-gray-700">They memorize. They translate. They survive exams.</p>
                </div>
                <p className="text-xl font-semibold text-[#003366] pt-4 text-center md:text-left">But they never build the foundation for real fluency.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} className="rounded-2xl shadow-2xl overflow-hidden border-8 border-white">
              <img src="https://github.com/PramodThilina/IMPACT_lms/blob/main/FLow%20chart_1.jpg.jpeg?raw=true" alt="Diagram" className="w-full h-auto" />
            </motion.div>
          </div>
        </section>

        <section className="bg-[#E9EEF3] py-20 text-center px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">At iMpact, We Build What Was Missing</h1>
            <h4 className="text-xl font-semibold text-[#002147] mb-12">We don't teach English as another subject to pass. We train your child to use it as a life skill.</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-16">
              {[
                'Marks rise automatically, real understanding beats memorization.',
                'Every subject becomes easier, language stops being the barrier.',
                'Confidence becomes natural, words flow without fear.',
                'The future opens up, your child becomes a global student.'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-md">
                  <CheckCircle className="h-6 w-6 text-[#00A676] flex-shrink-0" />
                  <span className="text-xl text-gray-800">{item}</span>
                </div>
              ))}
            </div>
            <div className="bg-[#002147] p-10 rounded-3xl text-white shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Our One-Year Transformation</h3>
              <p className="text-lg italic leading-relaxed opacity-90">
                "In just twelve months, your child won't just know English they'll live in it. They'll speak fluently. Think clearly. Learn faster. And walk into any room with unshakeable confidence."
              </p>
              <p className="mt-8 font-semibold text-[#F2CF1D]">This isn't only about passing exams. It's about becoming someone new, ready for the world.</p>
            </div>
          </div>
        </section>
      </div>

      {/* Carousel */}
      <div className="sm:h-[110vh] md:h-[80vh] relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
          <ImageCarousel images={heroImages} />
        </div>
      </div>

      {/* Courses */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">iMpact Courses</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              One proven system. Four clear levels. Every child starts exactly where they are, and reaches global fluency in just one year.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courseSectionsData.map((course) => (
              <div key={course.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
                <img src={course.imageUrl} alt={course.title} className="w-full object-contain" />
                <div className="p-6 flex flex-col h-full">
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                    <p className="text-lg text-gray-600 mb-4">{course.description}</p>
                  </div>
                  <Link to={course.link} className={`w-full bg-[#00A676] text-white py-3 rounded-lg ${glowGreen} hover:bg-opacity-90 transition-colors text-center block font-bold`}>
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#002147] mb-4">The System Behind Excellence</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A system built for results connecting expert trainers, AI, and modern methods to take every
              child from their current level to global fluency.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-[#002147] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-[#002147]" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#002147]">{feature.title}</h3>
                <p className="text-lg text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-[#002147] py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 gap-8 text-center text-white">
          {stats.map((stat, index) => (
            <div key={index}>
              <stat.icon className="h-8 w-8 mx-auto mb-4" />
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-xl font-semibold text-[#05ffb8]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Student Success Stories</h2>
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div key={activeTestimonial} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-[#003366] rounded-xl p-8 shadow-lg">
                <div className="flex items-center mb-6">
                  <img src={testimonials[activeTestimonial].image} alt={testimonials[activeTestimonial].name} className="w-16 h-16 rounded-full mr-4" />
                  <div>
                    <h3 className="text-xl font-semibold text-white">{testimonials[activeTestimonial].name}</h3>
                    <p className="text-lg text-white">{testimonials[activeTestimonial].role}</p>
                  </div>
                </div>
                <p className="text-white text-base mb-4">{testimonials[activeTestimonial].content}</p>
                <div className="flex text-[#F2CF1D]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center mt-6 space-x-4">
              <button onClick={() => setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))} className={`p-2 rounded-full bg-[#002147] text-white ${glowBlue}`}><ChevronLeft /></button>
              <button onClick={() => setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))} className={`p-2 rounded-full bg-[#002147] text-white ${glowBlue}`}><ChevronRight /></button>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#002147] py-20 text-center text-white px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready for your one year?</h2>
          <p className="text-[#90EE90] mb-8 text-lg font-bold">Enrollment & Program Investment</p>
          <p className="text-[#90EE90] mb-8 text-base opacity-90">
            Investment Enrollment is conducted only after a placement assessment, ensuring the training accurately aligns with the student's real English level and learning needs. As this is a guaranteed transformation program, program investment details are shared only after the placement assessment. This program is suitable only for parents seeking a complete English solution, not temporary tuition or long-term class hopping. To protect training quality, individual attention, and measurable results, seats are limited.
          </p>
          <a href="https://wa.me/+94774225570" target="_blank" rel="noreferrer">
            <button className={`bg-white text-[#002147] px-8 py-4 rounded-lg text-lg font-semibold hover:scale-105 transition-all ${glowWhite}`}>
              Book the Placement Assessment
            </button>
          </a>
        </div>
      </div>
    </main>
  );
}

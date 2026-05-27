import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export function ImpactPromise() {
  return (
    <div className="min-h-screen bg-[#E9EEF3]">
      {/* Custom CSS Variables */}
      <style>{`
        :root {
          --impact-blue: #003366;
          --impact-green: #00A676;
          --impact-silver: #E9EEF3;
          --ink: #0B1220;
          --muted: #4D5B73;
        }
        
        .font-poppins {
          font-family: 'Poppins', sans-serif;
        }
        
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        .line-height-body {
          line-height: 1.6;
        }
        
        .line-height-heading {
          line-height: 1.3;
        }
        
        .section-padding {
          padding: 80px 0 100px 0;
        }
        
        @media (max-width: 768px) {
          .section-padding {
            padding: 56px 0 64px 0;
          }
        }
        
        .copy-block {
          max-width: 820px;
          margin: 0 auto;
        }
        
        .gradient-blue-light {
          background: linear-gradient(180deg, rgba(233, 238, 243, 0.3) 0%, rgba(255, 255, 255, 1) 100%);
        }
      `}</style>

      {/* SECTION 1 — Hero Teaser */}
      <section className="bg-[#E9EEF3] section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="copy-block"
          >
            <h2 
              className=" font-bold line-height-heading mb-6 text-[#003366]"
              style={{ 
                fontSize: 'clamp(32px, 4vw, 40px)', 
                 
              }}
            >
              We build the English foundation schools never did — in just one year.
            </h2>
            
            <p 
              className=" font-medium line-height-body mb-8 text-[#003366"
              style={{ 
                fontSize: 'clamp(18px, 2.5vw, 20px)',  
              }}
            >
              No memorizing. No translating. No fear.<br />
              Just fluency, confidence, and a future without limits.
            </p>
            
            <p 
              className=" line-height-body mb-8 text-[#003366"
              style={{ 
                fontSize: '16px',  
              }}
            >
              Give us one year. Watch your child transform.
            </p>
            
            <button 
              className=" font-medium px-8 py-4 rounded-lg text-white transition-all duration-300 hover:opacity-90 hover:transform hover:scale-105"
              style={{ 
                backgroundColor: 'var(--impact-green)',
                fontSize: '18px'
              }}
            >
              Book Your Free Assessment
            </button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — The Problem No One Talks About */}
      <section 
        className="section-padding"
        style={{ backgroundColor: 'var(--impact-silver)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="copy-block"
          >
            <h3 
              className=" font-semibold line-height-heading mb-8"
              style={{ 
                fontSize: 'clamp(28px, 3.5vw, 32px)', 
                color: 'var(--ink)' 
              }}
            >
              The Problem No One Talks About
            </h3>
            
            <div 
              className=" line-height-body space-y-4"
              style={{ 
                fontSize: 'clamp(16px, 2vw, 18px)', 
                color: 'var(--ink)' 
              }}
            >
              <p>Sri Lankan schools teach <em>through</em> English before students ever learn <em>in</em> English.</p>
              <p>They're forced to study in a language they barely understand.</p>
              <p>So they memorize. They translate. They survive exams.</p>
              <p className="font-medium">But they never build the foundation.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — At IMPACT, We Build What Was Missing */}
      <section className="bg-[#E9EEF3] section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="copy-block"
          >
            <h3 
              className=" font-semibold line-height-heading mb-6"
              style={{ 
                fontSize: 'clamp(28px, 3.5vw, 32px)', 
                color: 'var(--ink)' 
              }}
            >
              At IMPACT, We Build What Was Missing
            </h3>
            
            <h4 
              className=" font-semibold line-height-heading mb-8"
              style={{ 
                fontSize: 'clamp(20px, 2.5vw, 22px)', 
                color: 'var(--impact-blue)' 
              }}
            >
              We don't teach English as another subject to pass. We train your child to use it as a life skill.
            </h4>
            
            <div 
              className="w-full h-px mb-8"
              style={{ backgroundColor: 'var(--impact-silver)' }}
            ></div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 — What Happens Next Changes Everything */}
      <section 
        className="bg-[#E9EEF3] section-padding"
        style={{ borderTop: `1px solid var(--impact-silver)` }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="copy-block"
          >
            <h3 
              className=" font-semibold line-height-heading mb-6"
              style={{ 
                fontSize: 'clamp(28px, 3.5vw, 32px)', 
                color: 'var(--ink)' 
              }}
            >
              What Happens Next Changes Everything
            </h3>
            
            <p 
              className=" line-height-body mb-8"
              style={{ 
                fontSize: 'clamp(16px, 2vw, 18px)', 
                color: 'var(--muted)' 
              }}
            >
              Once that foundation is solid:
            </p>
            
            <div className="space-y-4">
              {[
                'Marks rise automatically — real understanding beats memorization.',
                'Every subject becomes easier — language stops being the barrier.',
                'Confidence becomes natural — words flow without fear.',
                'The future opens up — your child becomes a global student.'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle 
                    className="flex-shrink-0 mt-1" 
                    size={20}
                    style={{ color: 'var(--impact-green)' }}
                  />
                  <span 
                    className=" line-height-body"
                    style={{ 
                      fontSize: 'clamp(16px, 2vw, 18px)', 
                      color: 'var(--ink)' 
                    }}
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5 — Our One-Year Transformation */}
      <section className="gradient-blue-light section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="copy-block text-center"
          >
            <h3 
              className=" font-semibold line-height-heading mb-8"
              style={{ 
                fontSize: 'clamp(28px, 3.5vw, 32px)', 
                color: 'var(--ink)' 
              }}
            >
              Our One-Year Transformation
            </h3>
            
            <p 
              className=" line-height-body mb-12"
              style={{ 
                fontSize: 'clamp(16px, 2vw, 18px)', 
                color: 'var(--ink)' 
              }}
            >
              In just twelve months, your child won't just know English — they'll live in it.<br />
              They'll speak fluently. Think clearly. Learn faster.<br />
              And walk into any room with unshakeable confidence.
            </p>
            
            <div 
              className="bg-[white] p-8 rounded-lg shadow-sm border-l-4 max-w-2xl mx-auto"
              style={{ borderLeftColor: 'var(--impact-blue)' }}
            >
              <p 
                className=" font-medium line-height-body"
                style={{ 
                  fontSize: 'clamp(18px, 2.5vw, 20px)', 
                  color: 'var(--impact-blue)' 
                }}
              >
                This isn't about passing exams. This is about becoming someone new — someone ready for the world.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 6 — Commitment + CTA */}
      <section 
        className="section-padding"
        style={{ backgroundColor: 'var(--impact-blue)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-lg mx-auto"
          >
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <h4 
                className=" font-semibold line-height-heading mb-4"
                style={{ 
                  fontSize: '22px', 
                  color: 'var(--impact-blue)' 
                }}
              >
                Give us one year.
              </h4>
              
              <p 
                className=" line-height-body mb-8"
                style={{ 
                  fontSize: '18px', 
                  color: 'var(--ink)' 
                }}
              >
                We'll give your child a lifetime of confidence, clarity, and limitless opportunity.
              </p>
              
              <button 
                className=" font-medium px-8 py-4 rounded-lg text-white transition-all duration-300 hover:opacity-90 hover:transform hover:scale-105 mb-8"
                style={{ 
                  backgroundColor: 'var(--impact-green)',
                  fontSize: '18px'
                }}
              >
                Book Your Free Assessment
              </button>
              
              <div className="border-t pt-6" style={{ borderColor: 'var(--impact-silver)' }}>
                <p 
                  className="font-poppins font-semibold mb-2"
                  style={{ 
                    fontSize: '16px', 
                    color: 'var(--impact-blue)' 
                  }}
                >
                  IMPACT English Academy
                </p>
                <p 
                  className="font-inter text-sm mb-4"
                  style={{ color: 'var(--muted)' }}
                >
                  Building Foundations. Transforming Futures.
                </p>
                
                <p 
                  className=" text-xs"
                  style={{ color: 'var(--muted)' }}
                >
                  100% online • AI-powered progress tracking • Monthly assessments • Expert Sri Lankan tutors
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
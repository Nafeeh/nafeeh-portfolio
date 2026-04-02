import { motion } from 'framer-motion';
import { User, Code2, Briefcase, GraduationCap } from 'lucide-react';

export default function About() {
  const skills = [
    { name: 'HTML5 / CSS3', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'Responsive Web Design', level: 95 },
    { name: 'UI / UX Design', level: 85 },
    { name: 'Problem Solving', level: 90 },
  ];

  return (
    <div className="w-full py-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Column - Bio & Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About <span className="text-gradient">Me</span></h1>
            <p className="text-xl text-gray-400 mb-6 leading-relaxed">
              Passionate and detail-oriented aspiring Web Designer with skills in HTML, CSS, and UI/UX design. Eager to learn, grow, and contribute to creative web solutions.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Currently pursuing higher secondary education in Commerce while building real-world web projects. My focus is always on delivering accessible and highly optimized digital experiences.
            </p>
          </div>

          <div className="relative w-full max-w-md aspect-square rounded-full flex items-center justify-center">
            {/* Animated border */}
            <div className="absolute inset-0 rounded-full border border-accent-blue/30 animate-pulse scale-105" />
            <div className="absolute inset-0 rounded-full border border-accent-purple/30 animate-pulse scale-110" style={{ animationDelay: '1s' }} />
            
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-white/10 glass bg-gray-900 relative">
               <img src="/assets/profile_pic.png" alt="Profile" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 mix-blend-overlay pointer-events-none" />
            </div>
          </div>
        </motion.div>

        {/* Right Column - Skills & Timeline */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-16"
        >
          {/* Skills */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Code2 className="text-accent-blue" />
              <h2 className="text-2xl font-bold">Core Capabilities</h2>
            </div>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-gray-500">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: false }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-accent-purple" />
              <h2 className="text-2xl font-bold">Experience</h2>
            </div>

            <div className="space-y-6">
              
              {/* Item 1 */}
              <div className="group glass p-6 md:p-8 rounded-3xl border border-white/5 hover:border-accent-blue/30 transition-all flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl bg-secondary border border-white/10 group-hover:scale-110 group-hover:bg-accent-blue/10 text-gray-400 group-hover:text-accent-blue transition-all">
                  <Briefcase size={24} />
                </div>
                <div>
                  <span className="text-accent-blue text-sm font-bold tracking-wider uppercase mb-1 block">Present</span>
                  <h3 className="font-bold text-xl md:text-2xl text-white mb-2">Freelance Web Designer</h3>
                  <p className="text-gray-400 leading-relaxed">Successfully completed multiple freelance web design projects. Improved website layouts, navigation, and overall user experience by working directly with clients.</p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="group glass p-6 md:p-8 rounded-3xl border border-white/5 hover:border-accent-purple/30 transition-all flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl bg-secondary border border-white/10 group-hover:scale-110 group-hover:bg-accent-purple/10 text-gray-400 group-hover:text-accent-purple transition-all">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <span className="text-accent-purple text-sm font-bold tracking-wider uppercase mb-1 block">Current</span>
                  <h3 className="font-bold text-xl md:text-2xl text-white mb-2">Higher Secondary Education</h3>
                  <p className="text-gray-400 leading-relaxed">Commerce Student. Developing foundational business acumen alongside critical problem-solving skills to leverage in digital web projects.</p>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
        className="mt-32 pt-32 border-t border-white/5"
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My Approach</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">A systematic process to turn complex ideas into elegant digital realities.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Discovery', desc: 'Understanding your goals, target audience, and project requirements.' },
            { step: '02', title: 'Design', desc: 'Creating intuitive wireframes and stunning high-fidelity visual interfaces.' },
            { step: '03', title: 'Development', desc: 'Building fast, accessible, and scalable code using modern technologies.' },
            { step: '04', title: 'Launch', desc: 'Rigorous testing followed by a seamless deployment to your live environment.' }
          ].map((item, index) => (
            <div key={item.step} className="relative group">
              <span className="text-8xl font-black text-white/5 absolute -top-10 -left-4 group-hover:text-accent-blue/10 transition-colors">{item.step}</span>
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-accent-blue" />
                   {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

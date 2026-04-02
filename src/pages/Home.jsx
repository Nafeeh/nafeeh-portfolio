import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Code2, Layout, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-100px)] flex items-center justify-center overflow-hidden px-6">
        {/* Animated Background Gradients */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/20 rounded-full blur-[120px] mix-blend-screen animate-float pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-[120px] mix-blend-screen animate-float pointer-events-none" style={{ animationDelay: '2s' }} />
        
        <motion.div 
          className="z-10 text-center max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-4 inline-block">
            <span className="px-4 py-1.5 rounded-full glass text-xs font-medium tracking-wider text-accent-blue uppercase border border-accent-blue/20">
              Student & Web Designer
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white leading-tight">
            Muhammed <br />
            <span className="text-gradient">Nafeeh</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Passionate and detail-oriented aspiring Web Designer from Kerala. Eager to learn, grow, and contribute to creative web solutions.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/projects" className="group relative px-8 py-4 rounded-full bg-white text-primary font-bold overflow-hidden transition-all hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            
            <Link to="/contact" className="px-8 py-4 rounded-full glass font-semibold text-white border border-white/10 hover:bg-white/5 transition-all hover:scale-105 active:scale-95">
              Contact Me
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-500 animate-bounce"
        >
          <span className="text-xs uppercase tracking-widest mb-2 font-medium">Scroll Expand</span>
          <ChevronDown size={20} />
        </motion.div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Work</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mock Project Card 1 */}
          <motion.a 
            href="https://aj-trading-corporate-gifts.vercel.app/"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -10 }}
            className="group relative rounded-3xl overflow-hidden bg-secondary glass border border-white/5 block"
          >
            <div className="aspect-video relative overflow-hidden">
               <img src="/assets/aj_trading_preview.png" alt="AJ Trading Corporate Gifts" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 pointer-events-none mix-blend-overlay" />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-2 group-hover:text-accent-blue transition-colors">AJ Trading Corporate Gifts</h3>
              <p className="text-gray-400 mb-6 line-clamp-2">Premium corporate gifting platform providing an elegant catalog and simple inquiry process.</p>
              <div className="flex flex-wrap gap-2">
                {['HTML5', 'CSS3', 'JavaScript'].map((tech) => (
                  <span key={tech} className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>

          {/* Mock Project Card 2 */}
          <motion.a 
            href="https://noor-iftar.vercel.app/"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -10 }}
            className="group relative rounded-3xl overflow-hidden bg-secondary glass border border-white/5 md:translate-y-12 block"
          >
            <div className="aspect-video relative overflow-hidden">
               <img src="/assets/noor_iftar_preview.png" alt="Noor Iftar Series" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 to-pink-500/20 pointer-events-none mix-blend-overlay" />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-2 group-hover:text-accent-purple transition-colors">Noor Iftar Series</h3>
              <p className="text-gray-400 mb-6 line-clamp-2">Official event invitation and dynamic registration system for the Noor Iftar Series.</p>
              <div className="flex flex-wrap gap-2">
                {['HTML5', 'CSS3', 'JavaScript'].map((tech) => (
                  <span key={tech} className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        </div>

        <div className="mt-32 text-center">
          <Link to="/projects" className="inline-flex items-center gap-2 text-accent-blue hover:text-accent-purple transition-colors font-medium">
            View All Projects <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 bg-white/5 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">My Tech Stack</h2>
          <p className="text-gray-400 text-center text-sm">Technologies and tools I use to bring ideas to life</p>
        </div>
        
        <div className="flex overflow-hidden group">
          <div className="flex animate-scroll whitespace-nowrap py-4">
            {[
              'React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 
              'Framer Motion', 'Vite', 'Git', 'Vercel', 'UI/UX Design',
              'React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'
            ].map((tech, i) => (
              <span 
                key={i} 
                className="mx-8 text-3xl md:text-5xl font-bold text-white/20 hover:text-accent-blue transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
          {/* Duplicate for seamless scroll */}
          <div className="flex animate-scroll whitespace-nowrap py-4">
            {[
              'React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 
              'Framer Motion', 'Vite', 'Git', 'Vercel', 'UI/UX Design',
              'React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'
            ].map((tech, i) => (
              <span 
                key={i} 
                className="mx-8 text-3xl md:text-5xl font-bold text-white/20 hover:text-accent-blue transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto w-full relative">
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-accent-blue/10 rounded-full blur-[100px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">What I Do</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Delivering high-quality digital solutions focused on aesthetics, responsive design, and user experience.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Frontend Development', icon: Code2, desc: 'Building responsive, fast, and dynamic web applications using modern HTML, CSS, and JavaScript.' },
            { title: 'UI/UX Design', icon: Layout, desc: 'Crafting intuitive user interfaces and engaging experiences through thoughtful design principles.' },
            { title: 'Responsive Layouts', icon: Smartphone, desc: 'Ensuring your website looks and functions perfectly across all devices, from mobile to desktop browsers.' }
          ].map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-accent-blue/30 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary border border-white/10 flex items-center justify-center text-accent-blue mb-6 group-hover:scale-110 group-hover:bg-accent-blue/10 transition-all">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hero CTA Section */}
      <section className="py-32 px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          className="max-w-5xl mx-auto glass rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden border border-accent-purple/20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 to-accent-purple/10 mix-blend-overlay" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Have a Project in Mind?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Let's build something amazing together. I'm currently available for freelance work and open to new opportunities.</p>
            
            <Link to="/contact" className="inline-block px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:scale-105 active:scale-95 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]">
              Start a Conversation
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

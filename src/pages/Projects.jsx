import { motion } from 'framer-motion';
import { ExternalLink, Code as Github } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'AJ Trading Corporate Gifts',
    category: 'E-Commerce',
    desc: 'Premium corporate gifting platform providing an elegant catalog and simple inquiry process.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    gradient: 'from-accent-blue/20 to-accent-purple/20',
    image: '/assets/aj_trading_preview.png',
    link: 'https://aj-trading-corporate-gifts.vercel.app/'
  },
  {
    id: 2,
    title: 'Noor Iftar Series',
    category: 'Event Registration',
    desc: 'Official event invitation and dynamic registration system for the Noor Iftar Series.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    gradient: 'from-accent-purple/20 to-pink-500/20',
    image: '/assets/noor_iftar_preview.png',
    link: 'https://noor-iftar.vercel.app/'
  }
];

export default function Projects() {
  return (
    <div className="w-full min-h-screen py-20 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Works <span className="text-gradient">& Projects</span></h1>
        <p className="text-xl text-gray-400 max-w-2xl">A curated selection of my past projects, ranging from elegant frontend interfaces to complex full-stack applications.</p>
      </motion.div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative rounded-[2rem] p-1 bg-gradient-to-b from-white/10 to-transparent hover:from-accent-blue/30 transition-all duration-500"
          >
            <div className="w-full h-full bg-[#0a0a0a] rounded-[1.9rem] overflow-hidden glass">
              <div className="aspect-video bg-gray-900 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                 <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                 <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} group-hover:opacity-100 opacity-50 transition-opacity duration-500 mix-blend-overlay`} />
                 
                 {/* Hover Overlay */}
                 <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a href={project.link} target="_blank" rel="noreferrer" className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
                      <ExternalLink size={20} />
                    </a>
                 </div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-accent-blue transition-colors">{project.title}</h3>
                  <span className="text-xs font-medium px-3 py-1 rounded-full border border-white/10 text-gray-400">{project.category}</span>
                </div>
                <p className="text-gray-400 mb-6">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 text-xs rounded-md bg-white/5 text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Coming Soon Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="group relative rounded-[2rem] p-1 bg-gradient-to-b from-white/10 to-transparent border border-white/5 border-dashed"
        >
          <div className="w-full h-full bg-[#0a0a0a]/50 rounded-[1.9rem] flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform">
               <Github size={32} className="text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Next Big Idea</h3>
            <p className="text-gray-500 max-w-xs">Currently brainstorming the next project. Stay tuned for more innovative web experiences.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

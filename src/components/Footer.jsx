import { Code as Github, Globe as Twitter, Briefcase as Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#0a0a0a] py-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400 text-sm">
          © {currentYear} Nafeeh Portfolio. All rights reserved.
        </p>
        
        <div className="flex items-center space-x-6">
          <a href="https://github.com/Nafeeh" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
            <Linkedin size={20} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
            <Twitter size={20} />
          </a>
          <a href="mailto:mpnafeeh87@gmail.com" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

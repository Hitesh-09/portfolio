"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "SQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" },
  { name: "HTML5", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS3", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "FastAPI", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Express.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "Vue.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" },
  { name: "Tailwind", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "TensorFlow", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
  { name: "Keras", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg" },
  { name: "PyTorch", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
  { name: "Scikit-learn", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
  { name: "AWS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "Apache Spark", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachespark/apachespark-original.svg" },
  { name: "Docker", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "PostgreSQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "Supabase", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
  { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "Postman", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
];

const skillGroups = [
  {
    label: "AI/ML & GenAI",
    items: ["CNNs", "LangGraph", "LangChain", "RAG", "LLMs", "Vector Embeddings", "Gemini API", "ChromaDB", "Grad-CAM"],
  },
  {
    label: "Cloud & Data Engineering",
    items: ["AWS Lambda", "API Gateway", "DynamoDB", "Amazon SNS", "PySpark", "Lakeflow", "ETL", "Data Pipelines"],
  },
  {
    label: "Tools & Core CS",
    items: ["REST APIs", "GitHub", "Unit Testing", "DSA", "OOPS", "DBMS", "OS", "CN", "SDLC"],
  },
];

export function InteractiveStack() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center pt-32 pb-24 px-4 overflow-hidden relative">
       <div className="w-full max-w-7xl mx-auto mb-14 px-2">
         <h1 className="text-5xl md:text-7xl font-medium tracking-tighter mb-4">
           Tech <span className="text-white/40">Stack</span>
         </h1>
         <p className="text-white/60 text-lg max-w-2xl font-light">
           Technologies, frameworks, cloud services, and core computer science foundations.
         </p>
       </div>

       {/* Visible grid structure */}
       <div className="w-full max-w-7xl mx-auto grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8 relative z-10">
         {skills.map((skill, index) => (
           <div
             key={index}
             className="flex flex-col items-center justify-center group"
           >
             <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-4"
             >
                <div className="w-24 h-24 md:w-28 md:h-28 relative flex items-center justify-center bg-white/5 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl transition-all duration-300 group-hover:bg-white/10 group-hover:border-white/20 group-hover:-translate-y-2">
                   <img
                     src={skill.src}
                     alt={skill.name}
                     className={`w-14 h-14 md:w-16 md:h-16 object-contain transition-transform duration-500 group-hover:scale-110 ${["Next.js", "Express.js"].includes(skill.name) ? "invert opacity-90" : ""}`}
                     loading="lazy"
                   />
                </div>
                <span className="text-white/60 font-mono text-[10px] md:text-xs tracking-widest uppercase transition-colors group-hover:text-white/90 text-center">
                  {skill.name}
                </span>
             </motion.div>
           </div>
         ))}
       </div>

       {/* Additional Competencies */}
       <div className="w-full max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 px-2">
         {skillGroups.map((group) => (
           <div
             key={group.label}
             className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
           >
             <h2 className="text-sm font-mono uppercase tracking-widest text-white/50 mb-4">
               {group.label}
             </h2>
             <div className="flex flex-wrap gap-2">
               {group.items.map((item) => (
                 <span
                   key={item}
                   className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/80 font-medium"
                 >
                   {item}
                 </span>
               ))}
             </div>
           </div>
         ))}
       </div>
    </div>
  );
}

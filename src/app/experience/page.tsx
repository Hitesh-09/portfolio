"use client";

import { motion } from "framer-motion";
import { Download, Calendar, MapPin, Briefcase, GraduationCap, Award, ShieldCheck, Lightbulb } from "lucide-react";

export default function ExperiencePage() {
  const experiences = [
    {
      id: "turn2law",
      role: "Full Stack Developer Intern",
      company: "Turn2Law Effivia Pvt Ltd.",
      period: "Apr 2026 – Sept 2026",
      location: "Chennai, India",
      highlights: [
        "Delivered a comprehensive case management web application, deploying secure real-time messaging and document sharing to optimize legal consultations.",
        "Constructed a seamless full-stack pipeline bridging a responsive React.js interface with backend REST APIs and SQL databases to accelerate data retrieval and user workflows.",
      ],
      skills: ["React.js", "REST APIs", "SQL", "Real-Time Messaging", "Full Stack"],
    },
    {
      id: "bring-india",
      role: "Backend Developer Intern",
      company: "Bring India",
      period: "Oct 2024 – Apr 2025",
      location: "Remote",
      highlights: [
        "Developed backend REST APIs from scratch for a hyperlocal marketplace platform, supporting product catalogues and inventory management across 5 stores and 100+ products.",
        "Designed database schemas and wrote SQL queries to manage product, inventory, and marketplace data, supporting efficient data retrieval and backend operations.",
      ],
      skills: ["REST APIs", "SQL", "Database Design", "Backend Development"],
    },
  ];

  const education = [
    {
      institution: "SRM Institute of Science and Technology",
      degree: "B.Tech in Computer Science and Engineering",
      score: "CGPA: 8.72",
      period: "Aug 2023 – May 2027",
      location: "Chennai, India",
    },
    {
      institution: "KKJR Vidyalaya",
      degree: "Class XII",
      score: "",
      period: "Jun 2022 – May 2023",
      location: "Chalisgaon, India",
    },
    {
      institution: "St. Joseph Convent School",
      degree: "Class X",
      score: "Percentage: 92.2%",
      period: "Apr 2020 – Apr 2021",
      location: "Chalisgaon, India",
    },
  ];

  const certifications = [
    "AWS Certified Cloud Practitioner",
    "AWS Certified AI Practitioner",
    "AWS Certified Solutions Architect - Associate",
    "Databricks Badges: Apache Spark, Lakeflow, Data Pipelines, ETL",
  ];

  const achievements = [
    {
      title: "Intellectual Property",
      description:
        "Smart Blind Spot Detection for Vehicles Using Multi-Sensor Integration and AI-Based Warning Mechanisms.",
      icon: Lightbulb,
    },
    {
      title: "Technical Recognition",
      description:
        "Best Project in the Semester, Project Expo; Top 5, Metaverse Expo (Rover Team).",
      icon: Award,
    },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center pt-32 pb-24 px-6 md:px-12 w-full max-w-7xl mx-auto">

      {/* Header Section */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-medium tracking-tighter mb-4"
          >
            My <span className="text-white/40">Experience</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/60 text-lg max-w-2xl font-light"
          >
            Internships, education, certifications, and technical achievements.
          </motion.p>
        </div>

        {/* Resume Button */}
        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium text-sm transition-all hover:bg-neutral-200 overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            View Resume <Download size={16} />
          </span>
          <div className="absolute inset-0 bg-neutral-300 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
        </motion.a>
      </div>

      {/* Experience Timeline */}
      <div className="w-full max-w-4xl relative">
        {/* Vertical Line */}
        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2" />

        <div className="flex flex-col gap-12 md:gap-20">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-8 md:gap-16 w-full ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[28px] md:left-1/2 top-0 w-3 h-3 bg-white rounded-full -translate-x-1/2 mt-2 shadow-[0_0_15px_rgba(255,255,255,0.5)] z-10" />

              {/* Empty Space for alternate side */}
              <div className="hidden md:block md:w-1/2" />

              {/* Content Card */}
              <div className="w-full md:w-1/2 pl-16 md:pl-0 group">
                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm transition-colors duration-500 hover:bg-white/10">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/40 text-xs font-mono mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} />
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium mb-1">{exp.role}</h3>
                  <div className="text-white/70 text-lg mb-5 flex items-center gap-2">
                    <Briefcase size={16} />
                    {exp.company}
                  </div>

                  <ul className="space-y-3 text-white/60 leading-relaxed font-light text-sm mb-6 list-disc list-inside">
                    {exp.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div className="w-full max-w-5xl mt-28">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-medium tracking-tighter mb-10 flex items-center gap-4"
        >
          <GraduationCap className="text-white/50" size={32} />
          <span>
            Edu<span className="text-white/40">cation</span>
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="p-7 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5 text-white/40 text-xs font-mono mb-3">
                  <Calendar size={13} />
                  {edu.period}
                </div>
                <h3 className="text-lg font-medium mb-1">{edu.institution}</h3>
                <p className="text-white/70 text-sm">{edu.degree}</p>
                {edu.score && (
                  <p className="text-white/90 text-sm font-mono mt-2">{edu.score}</p>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-white/40 text-xs mt-5">
                <MapPin size={13} />
                {edu.location}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievements & Certifications Section */}
      <div className="w-full max-w-5xl mt-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-medium tracking-tighter mb-10"
        >
          Achievements &amp; <span className="text-white/40">Certifications</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="text-white/80" size={22} />
              <h3 className="text-xl font-medium">Certifications &amp; Badges</h3>
            </div>
            <ul className="space-y-3 text-white/70 text-sm font-light">
              {certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/50 shrink-0" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="flex flex-col gap-6">
            {achievements.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-7 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex-1"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Icon className="text-white/80" size={20} />
                    <h3 className="text-lg font-medium">{item.title}</h3>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

    </main>
  );
}

import { ProjectCard } from "@/components/ui/project-card";

export default function WorkPage() {
  return (
    <main className="flex min-h-screen flex-col items-center pt-32 pb-24 px-6 md:px-12 w-full max-w-7xl mx-auto">
      <div className="w-full mb-16">
        <h1 className="text-5xl md:text-7xl font-medium tracking-tighter mb-4">
          My <span className="text-white/40">Projects</span>
        </h1>
        <p className="text-white/60 text-lg max-w-2xl font-light">
          Featured projects spanning full-stack engineering, event-driven AWS serverless architectures, deep learning, agentic AI, and RAG systems.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        <ProjectCard
          title="Edulink"
          description="Full-stack collaborative study platform with real-time messaging, study groups, and resource sharing. Deployed to 50+ users with 500+ weekly visits."
          imgSrc="/projects/edulink.png"
          link="https://github.com/Hitesh-09/Edulink"
          tags={["React.js", "Tailwind CSS", "Node.js", "Express.js", "FastAPI", "REST APIs", "SQL"]}
        />
        <ProjectCard
          title="MonsoonLens"
          description="Event-driven serverless web app to crowdsource and visualize real-time geotagged urban waterlogging incidents, with Amazon SNS municipal alerting and DynamoDB TTL lifecycle management."
          imgSrc="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2940&auto=format&fit=crop"
          link="https://github.com/Hitesh-09"
          tags={["React.js", "Leaflet", "AWS Lambda", "API Gateway", "DynamoDB", "Amazon SNS", "Python"]}
        />
        <ProjectCard
          title="MRD Classification"
          description="Multi-label retinal disease classification system built with transfer learning (EfficientNet & DenseNet) on 5,000+ retinal images, using Grad-CAM visualizations for interpretability."
          imgSrc="/projects/retinal.png"
          link="https://github.com/Hitesh-09/retinal-disease-classification"
          tags={["Python", "TensorFlow", "Keras", "EfficientNet", "DenseNet", "Grad-CAM"]}
        />
        <ProjectCard
          title="Atheo | Job Platform"
          description="Agentic AI job application platform serving 50+ users with stateful LangGraph workflows for JD analysis, resume matching, skill gap identification, cover letters, and interview prep."
          imgSrc="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2832&auto=format&fit=crop"
          link="https://github.com/Hitesh-09"
          tags={["Next.js", "TypeScript", "FastAPI", "LangGraph", "Gemini API", "Supabase", "PostgreSQL"]}
        />
        <ProjectCard
          title="DocuMind"
          description="Generative AI document assistant using RAG for contextual Q&A across PDFs, featuring text chunking, embeddings, ChromaDB semantic retrieval, and source-cited Gemini responses."
          imgSrc="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2940&auto=format&fit=crop"
          link="https://github.com/Hitesh-09"
          tags={["Python", "FastAPI", "LangChain", "Gemini API", "React.js", "ChromaDB", "RAG"]}
        />
        <ProjectCard
          title="AgentGuard"
          description="Security, auditing, and observability gateway designed specifically for autonomous AI agents and LLMs."
          imgSrc="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2832&auto=format&fit=crop"
          link="https://github.com/Hitesh-09/Agentguard"
          tags={["Python", "LangChain", "REST APIs"]}
        />
        <ProjectCard
          title="KrishiMitra"
          description="Scalable farmer data management platform providing agri-analytics and real-time farmer advisory."
          imgSrc="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2940&auto=format&fit=crop"
          link="https://github.com/Hitesh-09/KrishiMitra"
          tags={["Node.js", "Express", "PostgreSQL"]}
        />
        <ProjectCard
          title="TrainMate"
          description="Smart mobile assistant for railway schedules, live seat tracking, and route optimization."
          imgSrc="/projects/trainmate.png"
          link="https://github.com/Hitesh-09/TrainMate"
          tags={["React Native", "Flutter", "REST APIs"]}
        />
        <ProjectCard
          title="ParamSetu"
          description="Parametric insurance solution providing instant, automated micro-payouts for gig delivery riders."
          imgSrc="/projects/paramsetu.png"
          link="https://github.com/Hitesh-09/ParamSetu"
          tags={["Python", "FastAPI", "Web3", "Smart Contracts"]}
        />
      </div>
    </main>
  );
}

'use client';

export default function AppleProjects() {
  const projects = [
    {
      title: "AI Resume-Job Matcher Tool",
      description: "Built an AI tool using Groq LLM API achieving 85%+ accuracy in skill alignment with auto-generated cover letters and PDF export.",
      tech: ["Python", "Groq LLM", "Streamlit", "SendGrid"],
      gradient: "from-blue-500 to-cyan-500",
      icon: "🤖"
    },
    {
      title: "BI-RADS Mammogram Classification",
      description: "Developed a deep learning model using EfficientNet-B0 achieving 89% validation accuracy with Grad-CAM visualizations for medical interpretability.",
      tech: ["TensorFlow", "EfficientNet", "Grad-CAM", "Medical AI"],
      gradient: "from-pink-500 to-rose-500",
      icon: "🏥"
    },
    {
      title: "AI Medical Bot (Voice & Vision)",
      description: "Built an AI-powered medical chatbot with multimodal interaction using Whisper, Groq LLaMA models, achieving 90%+ voice transcription accuracy.",
      tech: ["Whisper", "LLaMA", "Gradio", "gTTS"],
      gradient: "from-purple-500 to-indigo-500",
      icon: "🗣️"
    },
    {
      title: "NYC Motor Vehicle Collisions Analysis",
      description: "Processed 10,000+ collision records to identify trends and created interactive Power BI dashboards for geospatial hotspot visualization.",
      tech: ["Python", "Power BI", "Data Analysis", "Geospatial"],
      gradient: "from-yellow-500 to-orange-500",
      icon: "🚗"
    },
    {
      title: "Sign Language Detection System",
      description: "Trained a CNN model using TensorFlow to classify 20+ ASL gestures with 81% accuracy and built a Python GUI for real-time recognition.",
      tech: ["TensorFlow", "OpenCV", "CNN", "Computer Vision"],
      gradient: "from-green-500 to-emerald-500",
      icon: "👋"
    },
    {
      title: "Diabetic Retinopathy Detection",
      description: "Classified retinal images into 5 severity stages using CNN model achieving 84% accuracy, comparing ResNet and EfficientNet-B3 architectures.",
      tech: ["CNN", "ResNet", "EfficientNet", "Medical Imaging"],
      gradient: "from-red-500 to-pink-500",
      icon: "👁️"
    }
  ];

  return (
    <section id="projects" className="apple-section bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8">
            Featured Projects
          </h2>
          <p className="text-xl sm:text-2xl text-gray-400">
            Innovation meets execution. AI solutions that matter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-scale-in">
          {projects.map((project, index) => (
            <div key={index} className="apple-card bg-white/5 backdrop-blur-xl hover-lift hover-glow group">
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r from-silver-400 to-silver-600 opacity-80 group-hover:opacity-100 transition-opacity`}></div>
                </div>
                
                <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span 
                      key={i} 
                      className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.gradient} bg-opacity-20 text-white border border-white/10`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

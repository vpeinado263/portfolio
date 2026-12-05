import { FaUsers, FaCodeBranch, FaCode, FaHospital, FaNotesMedical } from "react-icons/fa";

const collaborativeProjectsData = [
  {
    category: "Report-Flow",
    icon: <FaCodeBranch />,
    color: "#149eca",
    description:
      "Plataforma integrada de diagnóstico médico con visor dual e inteligencia clínica.",
    technologies: [
      "PHP 8.3+ & Laravel 11/13",
      "MySQL 8.0",
      "Blade + Tailwind CSS + Alpine.js",
      "Python 3 + Flask + OpenAI Whisper",
      "dcm4chee-arc-light",
      "Laravel Storage Disks",
    ],
    projects: [
      {
        title: "Report-Flow",
        description:
          "Sistema colaborativo de diagnóstico médico con visor dual e inteligencia clínica integrado.",
        link: "https://reportflow-demo.onrender.com/",
      },
    ],
  },
  {
    category: "GNU-HEALTH-HISTORIA CLINICA",
    icon: <FaHospital />,
    color: "#059669",
    description:
      "Historia clínica orientada al problema (HCOP) desarrollada como proyecto de investigación.",
    technologies: ["Python", "Tryton", "PostgreSQL"],
    projects: [
      {
        title: "GNU-HEALTH-HISTORIA CLINICA",
        description:
          "Proyecto de investigación de historia clínica desarrollado con Python, Tryton y PostgreSQL. Se crearon 3 módulos personalizados para dar vida a la historia clínica, implementando el enfoque HCOP (Historia Clínica Orientada al Problema).",
        link: "https://health-historia-clinica-lab.vercel.app/",
      },
    ],
  },
];

export default collaborativeProjectsData;

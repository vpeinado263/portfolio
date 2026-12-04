# 🩺 Portafolio Profesional | Víctor Hugo Peinado 

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel)

Bienvenido a mi portafolio personal. 

🌐 **Demo en vivo:** [https://my-portfolio-victor-nu.vercel.app/](https://my-portfolio-victor-nu.vercel.app/)

---

## 📌 Proyectos destacados

| Proyecto | Descripción | Demo |
| --- | --- | --- |
| **Ulceras - Guía Médica** | Información sobre tipos de úlceras y tratamientos | [Ver proyecto](https://3ra-tarea-react-next-js.vercel.app/) |
| **Inventario Hospitalario** | Sistema básico de gestión de inventario | [Ver proyecto](https://8va-tarea-react-next-js.vercel.app/) |
| **Emulador de bomba de infusión** | Proyecto educativo para el uso de una bomba de infusión de medicamentos | [Ver proyecto](https://emulador-bomba-infusion-frontend.vercel.app/) |

### 🩺 Emulador de bomba de infusión

Aplicación educativa que permite practicar el uso de una bomba de infusión de medicamentos de forma segura. Está pensada como apoyo para el aprendizaje del personal de salud y estudiantes.

*   **Demo:** [https://emulador-bomba-infusion-frontend.vercel.app/](https://emulador-bomba-infusion-frontend.vercel.app/)
*   **Tecnologías:** React, Next.js.

---

## 🚀 Tecnologías y Arquitectura

Este proyecto fue construido buscando las mejores prácticas de la industria:

*   **Framework:** Next.js 16 con Pages Router.
*   **Librería UI:** React 18.
*   **Estilos:** Tailwind CSS (v4) con configuración CSS-First (`@theme`, `@custom-variant`).
*   **Arquitectura:** **Atomic Design**. Los componentes están organizados jerárquicamente para garantizar escalabilidad y mantenibilidad:
    *   `atoms/`: Componentes básicos (Iconos, Avatares, Botones).
    *   `molecules/`: Combinación de átomos (Menús, Enlaces sociales).
    *   `organisms/`: Componentes complejos (Navbar, Footer).
    *   `templates/`: Secciones completas de la página (Header, Projects, Insights).
*   **Despliegue:** Vercel.
*   **SEO:** Configurado con `next-seo` para optimizar la indexación.

---

## ⚙️ Ejecución local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

Para generar la versión de producción:

```bash
npm run build
npm start
```
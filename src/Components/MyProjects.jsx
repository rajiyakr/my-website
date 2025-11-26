import React from 'react';

const MyProjects = () => {
  const projects = [
    {
      id: 1,
      title: "HR Management System",
      description: "A comprehensive HR management solution built with ASP.NET Core MVC, EF Core and Sql Server. Features employee management, Dynamic dashboard, Task management, and real-time communication.",
      tech: [".NET 8, ASP.NET Core MVC", "Ef Core", "SQL Server", "ASP.NET Core Identity" ,"Razor Views", "Razor Pages", "Bootstrap", "SignalR", "AdminLTE"],
      github: "https://github.com/rajiyakr/EmployeeManage",
      image: "💼",
      color: "primary"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management platform with real-time updates. Built with Web API and modern React components for seamless user experience.",
      tech: ["ASP.NET Core Web API", "React", "EF Core", "Sql Server", "JWT Authentication"],
      github:"https://github.com/rajiyakr/NoteAppBackendWebApi",
      github:"https://github.com/rajiyakr/ReactNoteAppWithWebApi",
      image: "✅",
      color: "success"
    },
    {
      id: 3,
      title: "Field Service Solution",
      description: "End-to-end field service management system. Includes service requesting, Document tracking, Image CRUD functionalities, and mobile-first design for on-field teams.",
      tech: ["ASP.NET Core MVC", "EF Core","SQL Server", "ASP.NET Core Identity", "API Integration", "Bootstrap"],
      github: "https://github.com/rajiyakr/FieldServiceApp",
      image: "📍",
      color: "info"
    },
    {
      id: 4,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with product catalog, shopping cart, API integration, and real-time UI updates.",
      tech: ["ASP.NET Core MVC", "Razor Views", "SQL Server", "AJAX", "Entity Framework", "Forkify API"],
      github: "https://github.com/rajiyakr/FoodOrderingApp",
      image: "🛒",
      color: "warning"
    },
    {
      id: 5,
      title: "Burger Shopping Site (React.js App)",
      description: "Developed a scalable eCommerce UI with product filtering, cart functionality, and global state manage-ment using Redux principles.",
      tech: ["React.js", "useContext", "useReducer", "Redux", "SASS"],
      github: "https://github.com/rajiyakr/Burger-shopping-site",
      image: "📝",
      color: "danger"
    },
    {
      id: 6,
      title: "Analytics Dashboard with Buget Tracker",
      description: "Data visualization dashboard with real-time analytics. Interactive charts and metrics tracking for business insights.",
      tech: [".NET9", "Asp.net Core MVC", "Chart.js", "Bootstrap", "EF Core"],
      github: "https://github.com/rajiyakr/Personal-Budget-Tracker",
      image: "📊",
      color: "secondary"
    }
  ];

  return (
    <section id="projects" className="bg-custom text-light py-5 min-vh-100 vw-100">
      <div className="container">
        <h2 className="text-center mb-5 display-5">My Projects</h2>
        
        <div className="row g-4">
          {projects.map((project) => (
            <div key={project.id} className="col-lg-4 col-md-6">
              <div className="card bg-dark border-0 h-100 shadow-sm hover-shadow transition-all">
                {/* Project Icon/Image */}
                <div className={`bg-${project.color} text-white text-center py-4`}>
                  <div style={{ fontSize: '3rem' }}>{project.image}</div>
                </div>

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-light mb-2">{project.title}</h5>
                  <p className="card-text text-light-50 mb-4 flex-grow-1">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mb-4">
                    <div className="d-flex flex-wrap gap-2">
                      {project.tech.map((tech, idx) => (
                        <span key={idx} className="badge bg-secondary text-light small">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* GitHub Link */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light btn-sm mt-auto align-self-start"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="me-2">
                      <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49C3.9 13.91 3.4 12.73 3.4 12.73c-.36-.91-.88-1.15-.88-1.15-.72-.49.05-.48.05-.48.8.06 1.22.82 1.22.82.71 1.22 1.86.87 2.32.66.07-.52.28-.87.5-1.07-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 018 3.5c.85.0 1.71.12 2.51.35 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.46.55.38A8 8 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                    </svg>
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyProjects;

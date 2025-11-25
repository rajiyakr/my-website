import React from "react";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: ".NET Developer — Freelance / Personal Projects",
      company: "",
      duration: "Sep 2023 – Sep 2025 | Remote",
      description:
        "Designed and developed web applications using ASP.NET Core, MVC, Web API, EF Core, SQL Server, Identity, and React. Delivered complete end-to-end solutions including requirement analysis, development, testing, and deployment.",
      projects: [
        {
          title: "Field Service Management Application — Client Project",
          tech: "ASP.NET Core MVC, EF Core, Identity, SQL Server",
          points: [
            "Built a full field-service workflow including task assignment, technician management, schedules, and job tracking.",
            "Implemented Identity Core roles (Admin/Manager/Technician) with secure authentication.",
            "Added features like Excel export, advanced filtering, and smart search.",
            "Delivered image/file upload with server-side validation.",
            "Improved operational tracking efficiency by 40% for the client.",
          ],
        },
        {
          title: "School Voting System (Client Project — India)",
          tech: "HTML, CSS, JavaScript",
          points: [
            "Created a kid-friendly voting system with one-click voting, animations, sound feedback, and vote-reset admin mode.",
            "Implemented localStorage persistence to maintain votes after page refresh.",
            "Converted vague requirements into a stable, modular, client-deliverable application.",
          ],
        },
      ],
    },
    {
      id: 2,
      role: "Software Developer",
      company: "CareLabz (UAE-Based Company), Kerala",
      duration: "Nov 2022 – Feb 2023",
      description: "",
      points: [
        "Contributed to internal dashboards using Power Apps & SharePoint.",
        "Supported data handling and reporting features.",
        "Gained exposure to ASP.NET Core and SQL Server through internal exercises and self-learning projects.",
        "Learned front-end skills, practiced version control, and team-based collaboration.",
        "Experience with Git, GitHub, team-based collaboration, and project documentation.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="bg-custom text-light py-5 min-vh-100 vw-100"
    >
      <div className="container">
        <h2 className="text-center mb-5 display-5 fw-bold">Experience</h2>

        <div className="row justify-content-center">
          <div className="col-lg-9">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="mb-5 pb-4 border-bottom border-light-20"
              >
                {/* Role & Duration */}
                <div className="mb-3">
                  <h4 className="mb-1 fw-bold">{exp.role}</h4>
                  {exp.company && (
                    <p className="text-light-70 mb-1">{exp.company}</p>
                  )}
                  <small className="text-light-60">{exp.duration}</small>
                </div>

                {/* Description */}
                {exp.description && (
                  <p className="text-light-70 mb-4">{exp.description}</p>
                )}

                {/* Projects (nested) */}
                {exp.projects && (
                  <div className="ms-3 mb-4">
                    {exp.projects.map((project, pidx) => (
                      <div key={pidx} className="mb-4">
                        <h6 className="fw-bold mb-1">{project.title}</h6>
                        <small className="text-light-60 d-block mb-2">
                          <strong>Tech:</strong> {project.tech}
                        </small>
                        <ul className="list-unstyled ps-3">
                          {project.points.map((point, idx) => (
                            <li key={idx} className="text-light-70 mb-2">
                              <span className="me-2">→</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Points (for non-project roles) */}
                {exp.points && (
                  <ul className="list-unstyled ps-3">
                    {exp.points.map((point, idx) => (
                      <li key={idx} className="text-light-70 mb-2">
                        <span className="me-2">→</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;



const Skills = () => {
   const Skills = [
    {
      id: 1,
      title: "Back-end",
      list: ["C#", ".NET 8 / 9", "ASP.NET Core MVC", "ASP.NET Core Web API", "Entity Framework Core",
"SQL Server", "LINQ", "Identity Core", "JWT Authentication", "RESTful API Development", "Repository Pattern",
"Middleware", "Clean Architecture", "SignalR (real-time)", "OOP"]
    },
    {
      id: 2,
      title: "Front-end",
      list: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "jQuery", "Razor Pages", "React.js (Hooks, Protected Routes"]
    },
    {
      id: 3,
      title: "Tools andWorkflows",
      list: ["Visual Studio 2022", "GIT", "GitHub", "SSMS", "Agile methodology", "Jira", "Microsoft Azure",
"Postman", "Swagger"]
    }
  ];
  return (
    <div id="Skills" className='bg-custom text-light py-5 min-vh-100 vw-100'>
      <div className="container my-5">
      <h2 className="text-center mb-4 fs-1">Skills</h2>
      <div className="text-start px-5">
        {Skills.map((skill) => (
          <section key={skill.id} className="mb-4">
            <h4><strong>{skill.title}:</strong></h4>
            <p className="mx-1">{skill.list.join(", ")}</p>
          </section>
        ))}
      </div>
    </div>
    </div>
  )
}

export default Skills;

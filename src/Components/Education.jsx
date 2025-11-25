import React from "react";

const Education = () => {
  return (
    
      <div className=" px-4 py-5 bg-custom text-light min-vh-100 vw-100" id="education" >
        <h2 className="text-center  p-4">Education & Certifications</h2>
        <div className='text-center ps-5 border-start border-4 border-light mx-auto' style={{maxWidth: '700px'}}>
        <h3 className="my-3">Education</h3>
        <ul className="d-flex flex-column align-items-start">
          <li>M.Sc. Electronics University of Calicut, Kerala — 2018–2020</li>
<li>BSc. Physics with Computer Science University of Calicut, Kerala — 2015–2018</li>
        </ul>
        <h3 className="mt-4 mb-3">Certifications</h3>
        <ul className="d-flex flex-column align-items-start">
          <li>ASP.NET MVC Web Application Development – IPSR Solutions, Kottayam</li>
<li>Foundational C# Certification – Microsoft (via freeCodeCamp)</li>
        </ul>
      </div>
      </div>
 
  )
}

export default Education;

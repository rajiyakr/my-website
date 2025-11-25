import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !message) return; // minimal required validation

    const subject = "Message from portfolio site";
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:rajiyakr@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailto;
    // Clear form fields
    setName("");
    setEmail("");
    setMessage("");

  };

  return (
    
    <div id="contact" className="px-4 pb-5 bg-custom text-white min-vh-100 vw-100 d-flex flex-column justify-content-center">
      <h2 className="text-center mb-4">Contact Me</h2>

      <div className="col-lg-4 col-md-6 text-center d-flex flex-column mx-auto">
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3 text-start" controlId="name">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" value={name} placeholder="Your full name" onChange={(e) => setName(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3 text-start" controlId="formGroupEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="your@email.com" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required/>
      </Form.Group>
      <Form.Group className="mb-3 text-start" controlId="messageId">
        <Form.Label>Message</Form.Label>
        <Form.Control as="textarea" rows={3} placeholder="Write your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required/>
      </Form.Group>
      <div className="text-center mt-4" id="sendBtn">
        <Button variant="light" type="submit" className="px-4">
                  Send Message
                </Button>
      </div>
    </Form>
        
      </div>

      
    </div>
    
  )
  
}

export default Contact;
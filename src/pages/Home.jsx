import React from "react";
import "./Home.css";
import Footer from "../components/Footer";

import { FaBook, FaInfoCircle, FaEnvelope, FaCogs, FaBlog, FaQuestionCircle, FaLaptopCode } from "react-icons/fa";

function Home() {
  const topCards = [
    { title: "Lessons", desc: "Explore all your lessons here.", icon: <FaBook /> },
    { title: "About", desc: "Learn more about the project.", icon: <FaInfoCircle /> },
    { title: "Contact", desc: "Get in touch with us.", icon: <FaEnvelope /> },
    { title: "Services", desc: "See the services we offer.", icon: <FaCogs /> },
    { title: "Blog", desc: "Read our latest articles.", icon: <FaBlog /> },
    { title: "FAQ", desc: "Find answers to common questions.", icon: <FaQuestionCircle /> },
  ];

  const courses = [
  { title: "Python Basics", img: "https://source.unsplash.com/400x300/?python,code" },
    { title: "React JS", img: "https://source.unsplash.com/400x300/?reactjs,code" },
    { title: "Data Science", img: "https://source.unsplash.com/400x300/?data,science" },
    { title: "Web Development", img: "https://source.unsplash.com/400x300/?web,development" },
    { title: "AI & ML", img: "https://source.unsplash.com/400x300/?ai,machinelearning" },
    { title: "Cybersecurity", img: "https://source.unsplash.com/400x300/?cybersecurity" }, 
  ];

  const team = [
    { name: "Sonia", role: "Frontend Developer", img: "https://randomuser.me/api/portraits/women/65.jpg", comment: "Hi! I’m Sonia, and I absolutely love designing beautiful user interfaces. I enjoy adding animations and interactive elements to make apps fun. My favorite color is pink, and I always try to create layouts that feel friendly and welcoming. I enjoy mentoring juniors and seeing them grow in coding." },
    { name: "Kai", role: "Backend Developer", img: "https://randomuser.me/api/portraits/men/75.jpg", comment: "Hello! I’m Kai. I love working with servers, databases, and making sure everything runs smoothly behind the scenes. I enjoy solving tricky logic problems and optimizing performance. I take pride in writing clean, efficient code and supporting the frontend team." },
    { name: "Alex", role: "UI/UX Designer", img: "https://randomuser.me/api/portraits/men/32.jpg", comment: "Hey there! I’m Alex. I enjoy crafting intuitive and visually appealing designs. My passion is understanding how users interact with interfaces and improving their experience. I love experimenting with colors, typography, and layouts to make apps feel delightful." },
    { name: "Marlon", role: "Project Manager", img: "https://randomuser.me/api/portraits/men/44.jpg", comment: "I’m Marlon, the project manager. I love organizing projects, coordinating teams, and making sure everything is delivered on time. I enjoy clear communication and helping the team stay focused. Seeing a project come together successfully gives me the most satisfaction." },
  ];

  const students = [
    { name: "Emily", course: "Python Basics", img: "https://randomuser.me/api/portraits/women/12.jpg", comment: "Hi! I’m Emily. I love learning Python and exploring how programming can solve real problems. I spend a lot of time practicing code challenges and trying out new AI projects. I enjoy collaborating with other students and sharing what I’ve learned. Coding makes me feel creative and empowered!" },
    { name: "James", course: "React JS", img: "https://randomuser.me/api/portraits/men/22.jpg", comment: "Hey! I’m James. I’m really passionate about frontend development, especially React. I enjoy building interactive interfaces and experimenting with new components. I love finding clever ways to make apps responsive and fun to use. Learning new libraries keeps me excited every day!" },
    { name: "Sophia", course: "Data Science", img: "https://randomuser.me/api/portraits/women/34.jpg", comment: "Hello! I’m Sophia. I enjoy analyzing data, discovering trends, and creating models that solve problems. I love Python and visualization tools because they make data stories come alive. I like exploring AI and machine learning, and I’m always curious about how technology can make life easier." },
  ];

  return (
    <div className="home-container">
      {/* Top cards section */}
      <h1>Unlock Your Potential. Master New Skills.</h1>
      <p>Join thousands of learners on LearnHub and take your skills to the next level.</p>
      <div className="cards-container top-cards">
        {topCards.map((card, index) => (
          <div className="card" key={index}>
            <div className="card-icon">{card.icon}</div>
            <h2>{card.title}</h2>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
      <button className="main-btn">Explore More</button>

      {/* Courses section */}
      <div className="section section-shadow">
        <h2 className="section-title">Our Courses</h2>
        <div className="cards-container">
          {courses.map((course, index) => (
            <div className="card course-card" key={index}>
              <div className="card-icon"><FaLaptopCode /></div>
              <img src={course.img} alt={course.title} className="course-img" />
              <h3>{course.title}</h3>
            </div>
          ))}
        </div>
        <button className="main-btn">View All Courses</button>
      </div>

      {/* Team section */}
      <div className="section section-shadow">
        <h2 className="section-title">Meet Our Team</h2>
        <div className="team-container">
          {team.map((member, index) => (
            <div className="team-card" key={index}>
              <img src={member.img} alt={member.name} className="team-img" />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              <small>{member.comment}</small>
            </div>
          ))}
        </div>
      </div>

      {/* Students section */}
      <div className="section section-shadow">
        <h2 className="section-title">what our Students say</h2>
        <div className="team-container">
          {students.map((student, index) => (
            <div className="team-card student-card" key={index}>
              <img src={student.img} alt={student.name} className="team-img" />
              <h3>{student.name}</h3>
              <p>{student.course}</p>
              <small>{student.comment}</small>
            </div>
          ))}
        </div>
      </div>

     
    </div>
  );
}

export default Home;

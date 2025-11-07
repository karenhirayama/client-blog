import profileImage from "../assets/karenhirayama.jpeg";
import { LANGUAGES, MY_EXPERIENCES, MY_SKILLS } from "../data/about";

const About = () => {
  return (
    <div className="bg-slate-100 flex flex-col items-center px-4 py-10 gap-10">
      <section>
        <div className="flex justify-center">
          <img
            src={profileImage}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
          />
        </div>
        <div className="max-w-7xl px-4 py-10 flex flex-col gap-4 items-center justify-center">
          <div className="flex flex-col gap-1 md:gap-2 items-center">
            <h1 className="text-3xl font-bold text-gray-800 md:text-4xl">
              Karen Hirayama
            </h1>
            <span className="text-lg text-gray-600 md:text-xl">
              Software Developer and passionate to travel.
            </span>
          </div>
          <span className="text-sm text-gray-600 max-w-2xl text-center">
            Hello! I'm Karen Hirayama, a software developer with a passion for
            creating innovative solutions and exploring new technologies. When
            I'm not coding, you can find me planning my next travel adventure or
            immersing myself in different cultures around the world.
          </span>
        </div>
      </section>
      <section className="max-w-3xl flex flex-col gap-4">
        <h3 className="text-lg font-semibold">About Myself</h3>
        <p className="text-gray-700">
          I am a software developer with experience in building web applications
          using modern technologies. I enjoy solving complex problems and
          creating user-friendly interfaces. I have experience with JavaScript,
          React, and Node.js.
          <br />
          <br />
          In my free time, I love to travel and explore new places, which
          inspires me both personally and professionally.
        </p>
      </section>
      <section className="max-w-3xl flex flex-col gap-4">
        <h3 className="text-lg font-semibold">My Skills</h3>
        <div className="flex flex-wrap">
          {MY_SKILLS.map((skill) => (
            <span
              key={skill}
              className="inline-block bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
      <section className="max-w-3xl flex flex-col gap-4">
        <h3 className="text-lg font-semibold">Experiences</h3>
        <div className="flex flex-col gap-2">
          {MY_EXPERIENCES.map((exp) => (
            <div key={exp.role}>
              <h4 className="text-md font-semibold text-gray-800">{exp.role}</h4>
              <span className="text-sm text-gray-500">{exp.duration}</span>
              <p className="text-gray-700 mt-2">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-3xl w-full flex flex-col gap-4">
        <h3 className="text-lg font-semibold">Languages</h3>
        <ul className="list-disc list-inside text-gray-700">
          {LANGUAGES.map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default About;

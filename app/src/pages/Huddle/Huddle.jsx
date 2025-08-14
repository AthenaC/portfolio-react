import huddlePreview from "../../assets/huddle/huddle-preview.png";
import huddleWireframe from "../../assets/huddle/huddle-wireframe.png";
import huddleErd from "../../assets/huddle/huddle-erd.png";
import huddleTechStack from "../../constants/techStack";

export default function Huddle() {
  return (
    <div className="huddle">
      <h1>
        <a href="https://huddle-fh55.onrender.com/" target="_blank">
          Huddle
        </a>
      </h1>
      <div className="huddle-about">
        <h2>Our Mission</h2>
        <img src={huddlePreview} alt="Huddle Preview" />
        <p>
          Huddle is a platform to envision how to connect New Yorkers together
          through local events and community issues. The issue we realized is
          there is a lack of awareness and participation in these events, which
          hinders community building. We aim to address this by promoting local
          happenings and encouraging collaboration among residents.
        </p>
      </div>

      <div className="huddle-planning">
        <h2>Planning Process</h2>
        <img src={huddleWireframe} alt="Huddle Wireframe" />
        <img src={huddleErd} alt="Huddle ERD" />
        <p>
          When planning this project, we focused on understanding the needs of
          the community and how to best address them. We developed a wireframe
          to visualize the user experience and ensure our solution was
          user-friendly. We also came up with different features that can best
          serve the community.
        </p>
      </div>

      <div className="huddle-techstack">
        <h2>Tech Stack</h2>
        {Object.entries(huddleTechStack).map(([name, src]) => (
          <div key={name} className="tech-stack-item">
            <img src={src} alt={name} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

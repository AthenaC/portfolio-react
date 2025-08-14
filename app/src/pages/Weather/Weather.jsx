import weatherPreview from "../../assets/weather/weather-preview.png";
import weatherTechStack from "../../constants/techStack";

export default function Weather() {
  return (
    <div className="weather">
      <h1>
        <a
          href="https://forecast-it-already.github.io/Forecast-It-Already/"
          target="_blank"
        >
          FORECAST IT ALREADY!
        </a>
      </h1>
      <div className="weather-about">
        <h2>What's the weather like?</h2>
        <img src={weatherPreview} alt="Weather Preview" />
        <p>
          This was my first project building a weather application that provides
          weather updates for your location using API. It was a paired project
          where I collaborated with a fellow student from The Marcy Lab School
          to create a functional and user-friendly interface. We wanted to
          recreate how we want to interact with weather data and present it in a
          meaningful way.
        </p>
      </div>

      <div className="weather-building">
        <h2>Building Process</h2>
        <p>
          During the building phase, we knew we need to be able to retrieve the
          latitude and longitude of the destination from the user's input to
          feed into the API. I utilized various API endpoints to retrieve
          weather information and display it in a user-friendly manner. We
          decided on a single page application to keep the user experience
          simple and straightforward.
        </p>
      </div>

      <div className="weather-techstack">
        <h2>Tech Stack</h2>
        {Object.entries(weatherTechStack).map(([name, src]) => (
          <div key={name} className="tech-stack-item">
            <img src={src} alt={name} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

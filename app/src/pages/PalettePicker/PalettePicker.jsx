import palettePreview from "../../assets/palette-picker/palette-preview.png";
import paletteTechStack from "../../constants/techStack";

export default function PalettePicker() {
  return (
    <div className="palette-picker">
      <h1>
        <a href="https://athenac.github.io/palette-picker/" target="_blank">
          Palette Picker
        </a>
      </h1>
      <div className="palette-picker-about">
        <h2>Which color to choose?</h2>
        <img src={palettePreview} alt="Palette Preview" />
        <p>
          This was my first ever project using the DOM. I created this website
          in order to test out using local storage to save user preferences. I
          wanted to create a simple and intuitive way for users to select and
          save their favorite color palettes.
        </p>
      </div>

      <div className="palette-picker-building">
        <h2>Building Process</h2>
        <p>
          During the building phase, I focused on implementing the color
          selection feature using the DOM. I utilized local storage to save user
          preferences and ensure a seamless experience when users returned to
          the site.
        </p>
      </div>

      <div className="palette-picker-techstack">
        <h2>Tech Stack</h2>
        {Object.entries(paletteTechStack).map(([name, src]) => (
          <div key={name} className="tech-stack-item">
            <img src={src} alt={name} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

import "./styles/Section.scss";
import profileImg from "./assets/id-photo.jpg";
import { Grid } from "@mui/material";

const Section = () => {
  return (
    <div className="sections" id="about-section">
      <div className="sections__container">
        <div className="sections__img">
          <img src={profileImg} alt="profileImg" />
        </div>
        <div className="sections__content">
          <h1>Bhakti Rane</h1>
          <Grid container spacing={2}>
            <Grid size={6}>
              <p>Experience in Frontend and Backend Development</p>
            </Grid>
            <Grid size={6}>
              <p>JavaScript development</p>
            </Grid>
            <Grid size={6}>
              <p>HTML</p>
            </Grid>
            <Grid size={6}>
              <p>CSS</p>
            </Grid>
            <Grid size={6}>
              <p>SCSS</p>
            </Grid>
            <Grid size={6}>
              <p>ReactJs</p>
            </Grid>
            <Grid size={6}>
              <p>Bootstrap</p>
            </Grid>
            <Grid size={6}>
              <p>TailwindCSS</p>
            </Grid>
          </Grid>
        </div>
      </div>
    </div>
  );
};

export default Section;

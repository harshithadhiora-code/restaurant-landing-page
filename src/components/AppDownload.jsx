import "./AppDownload.css";
import playstore from "../assets/playstore.png";
import appstore from "../assets/appstore.png";

function AppDownload() {
  return (
    <section className="app-download">
      <h2>Foodies App – Coming Soon</h2>
      <p>Available soon on Android and iOS</p>

      <div className="store-buttons">
        <img src={playstore} alt="Play Store" />
        <img src={appstore} alt="App Store" />
      </div>
    </section>
  );
}

export default AppDownload;


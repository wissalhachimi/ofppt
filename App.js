// import logo from './logo.svg';
// import './App.css';
// import Interface1 from './Interface1';
// import Interface2 from './Interface2';
// import Interface3 from './Interface3';
// import Interface4 from './Interface4';


// function App() {
//   return (
//     //<div className="App"><Interface1 /></div>
//     <div className="App"><Interface2 /></div>
//     //<div className="App"><Interface3 /></div>
//     //<div className="App"><Interface4 /></div>
//   );
// }

// export default App;
import React from "react";

// progress bar
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

// countdown
import FlipClockCountdown from "@leenguyen/react-flip-clock-countdown";
import "@leenguyen/react-flip-clock-countdown/dist/index.css";

export default function App() {
  const percentage = 80;

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      
      <h2>Countdown</h2>
      <FlipClockCountdown
        to={new Date().getTime() + 1000 * 60 * 60 * 24}
      />

      <br /><br /><br />

      <h2>Progress</h2>
      <div style={{ width: 150, height: 150, margin: "auto" }}>
        <CircularProgressbar
          value={percentage}
          text={`${percentage}%`}
        />
      </div>

    </div>
  );
}
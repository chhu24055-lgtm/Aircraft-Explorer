import { useState } from "react";
import Header from "./components/Header";
import AirbusList from "./components/AirbusList";
import BoeingList from "./components/BoeingList";
import DetailPage from "./components/DetailPage";

export default function App() {
  const [maker, setMaker] = useState("home");
  const [selectedAircraft, setSelectedAircraft] = useState(null);
  return (
    <div>
      <Header/>

      {maker == "home" && (
        <button onClick={() => setMaker("boeing")}>
          Boeing
        </button> 
      )}
      
      {maker == "home" && (
        <button
          onClick={() => setMaker("airbus")}>
          Airbus
        </button> 
      )}

      {maker  == "boeing" && (
        <div>
          <button onClick={() => setMaker("home")}> 戻る</button>
          <BoeingList
            onSelectAircraft={(aircraft) => {
              setSelectedAircraft(aircraft);
              setMaker("detail");
            }}
          />
        </div>
      )}
      {maker == "airbus" && (
        <div>
          <button onClick={() => setMaker("home")}>戻る</button>
          <AirbusList
            onSelectAircraft={(aircraft) => {
              setSelectedAircraft(aircraft);
              setMaker("detail");
            }}
          />
        </div>
      )}
      {maker == "detail" && selectedAircraft && (
        <div>
          <button onClick={() => setMaker("home")}>戻る</button>
          <DetailPage aircraft={selectedAircraft}/>
        </div>
      )}
    </div>
  );
}

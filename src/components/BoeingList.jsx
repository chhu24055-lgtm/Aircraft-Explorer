import AircraftCard from "./AircraftCard";
import { BOEING_AIRCRAFT } from "./AircraftData";

export default function BoeingList ({onSelectAircraft}){
    return(
        <div className = "list">
            {BOEING_AIRCRAFT.map((aircraft) => (
                <AircraftCard
                    onSelect={() => onSelectAircraft(aircraft)}
                    key = {aircraft.id}
                    aircraft={aircraft}
                />
            ))}
        </div>
    )
}
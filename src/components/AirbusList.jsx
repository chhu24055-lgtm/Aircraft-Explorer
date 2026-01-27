import AircraftCard from "./AircraftCard";
import { AIRBUS_AIRCRAFT } from "./AircraftData";

export default function AirbusList({onSelectAircraft}){
    return(
        <div className = "list">
            {AIRBUS_AIRCRAFT.map((aircraft) => (
            <AircraftCard
                key = {aircraft.id}
                aircraft={aircraft}
                onSelect={() => onSelectAircraft(aircraft)}
            />
        ))}
        </div>
    )
}
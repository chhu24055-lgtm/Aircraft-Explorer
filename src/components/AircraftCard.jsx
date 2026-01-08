export default function AircraftCard({ aircraft,onSelect }) {
  return (
    <div className="card">
      <img src={aircraft.image} alt={aircraft.name} />
      <h2>{aircraft.name}</h2>
      <p>{aircraft.maker}</p>
      <button onClick = {onSelect}>
        詳細
      </button>
    </div>
  )
}

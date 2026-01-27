export default function AircraftCard({ aircraft,onSelect }) {
  return (
    <div className="card">
      <img 
        src={aircraft.image} alt={aircraft.name}  
      />
      <h2>機種名：{aircraft.name}</h2>
      <p>メーカー：{aircraft.maker}</p>
      <button onClick = {onSelect}>
        詳細
      </button>
    </div>
  )
}

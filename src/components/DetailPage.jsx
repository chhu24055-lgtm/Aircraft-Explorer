export default function DetailPage({aircraft}) {
    if (!aircraft) {
        return <p>機体が選択されていません</p>;
    }
    
    return (
      <div>
        <img src={aircraft.image} alt={aircraft.name}/>
        <h2>{aircraft.name}</h2>
        <p>{aircraft.seats}</p>
        <p>{aircraft.firstFlight}</p>
      </div>
    );
}
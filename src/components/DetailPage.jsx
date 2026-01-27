export default function DetailPage({aircraft}) {
    if (!aircraft) {
        return <p>機体が選択されていません</p>;
    }
    
    return (
      <div className="detail">
        <img
          src={aircraft.image} alt={aircraft.name}
          className = "detail-image"
        />
        <div className="detail-text">
          <h2>機種名：{aircraft.name}</h2>
          <p>長さ：{aircraft.height}</p>
          <p>幅：{aircraft.width}</p>
          <p>座席数：{aircraft.seats}</p>
          <p>初運行日：{aircraft.firstFlight}</p>
        </div>
      </div>
    );
}
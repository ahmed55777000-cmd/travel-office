function TripCard({ badge, name, details, price, photo }) {
  return (
    <div className="card">
      <div className={`photo ${photo}`}>
        <div className="badge">{badge}</div>
      </div>
      <div className="body">
        <h3>{name}</h3>
        <div className="meta">{details}</div>
        <div className="price">
          <b>
            {price} <small>ج.م / فرد</small>
          </b>
          <div className="book">اعرف التفاصيل</div>
        </div>
      </div>
    </div>
  );
}

export default TripCard;

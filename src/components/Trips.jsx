import TripCard from "./TripCard";

const trips = [
  {
    id: 1,
    badge: "الأكثر طلبًا",
    name: "دهب — ٤ أيام",
    details: "فندق سراي · شامل الفطار / انتقالات من القاهرة",
    price: "٤٬٨٠٠",
    photo: "p1",
  },
  {
    id: 2,
    badge: "عرض الشهر",
    name: "شرم الشيخ — ٥ أيام",
    details: "أكوا بارك · أول إنكلوسف / مناسب للعائلات",
    price: "٦٬٢٠٠",
    photo: "p2",
  },
  {
    id: 3,
    badge: "رحلة عمرة",
    name: "عمرة رمضان — ١٠ أيام",
    details: "فندق قريب من الحرم / برنامج إرشاد كامل",
    price: "٢٨٬٥٠٠",
    photo: "p3",
  },
];

function Trips() {
  return (
    <section>
      <div className="head">
        <div>
          <h2>أشهر الرحلات</h2>
          <p>برامج مختارة، شامل الإقامة والانتقالات</p>
        </div>
        <div className="more">شوف كل الرحلات</div>
      </div>

      <div className="cards">
        {trips.map((trip) => (
          <TripCard
            key={trip.id}
            badge={trip.badge}
            name={trip.name}
            details={trip.details}
            price={trip.price}
            photo={trip.photo}
          />
        ))}
      </div>
    </section>
  );
}

export default Trips;

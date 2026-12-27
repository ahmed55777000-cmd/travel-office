const items = [
  {
    num: "١",
    title: "سعر واضح من الأول",
    text: "كل حاجة مكتوبة: الإقامة، الانتقالات، والبرنامج. مفيش إضافات مفاجئة بعد الحجز.",
  },
  {
    num: "٢",
    title: "رد سريع على واتساب",
    text: "بتسأل في أي وقت، وبنرد عليك بنفس اليوم بكل التفاصيل اللي محتاجها.",
  },
  {
    num: "٣",
    title: "مرخّصين وموثّقين",
    text: "شركة سياحة مرخّصة، وكل حجوزاتنا مؤكدة قبل السفر.",
  },
];

function Why() {
  return (
    <section className="why">
      <div className="head">
        <div>
          <h2>ليه معانا؟</h2>
          <p>٣ حاجات بيفرقوا فعلاً</p>
        </div>
      </div>

      <div className="grid3">
        {items.map((item) => (
          <div className="item" key={item.num}>
            <div className="ico">{item.num}</div>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Why;

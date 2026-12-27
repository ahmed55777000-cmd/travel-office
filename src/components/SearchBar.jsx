const fields = [
  { label: "الوجهة", value: "دهب" },
  { label: "تاريخ السفر", value: "١٢ يناير" },
  { label: "عدد الأفراد", value: "٢ كبار" },
  { label: "المدة", value: "٤ أيام" },
];

function SearchBar() {
  return (
    <div className="searchbar">
      {fields.map((field) => (
        <div className="field" key={field.label}>
          <label>{field.label}</label>
          <div className="box">{field.value}</div>
        </div>
      ))}
      <button className="btn">دوّر على رحلات</button>
    </div>
  );
}

export default SearchBar;

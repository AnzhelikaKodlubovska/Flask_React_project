import "../../styles/TourDetails.css";

function DestinationFilter({ onFilter }) {
  return (
    <select
      className="destination-filter"
      onChange={(e) => onFilter(e.target.value)}
    >
      <option value="">Усі напрямки</option>
      <option value="Україна">Україна</option>
      <option value="Греція">Греція</option>
      <option value="Італія">Італія</option>
      <option value="Іспанія">Іспанія</option>
      <option value="Туреччина">Туреччина</option>
    </select>
  );
}

export default DestinationFilter;

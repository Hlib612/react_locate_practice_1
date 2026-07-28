import { useLocation } from "react-router-dom";

const LocationInfo = () => {
  const location = useLocation();

  const pathname = location.pathname || "відсутні";
  const search = location.search || "відсутні";
  const hash = location.hash || "відсутні";
  const stateMessage = location.state?.message || "відсутні";

  return (
    <div>
      <p>Поточний шлях: {pathname}</p>
      <p>Параметри: {search}</p>
      <p>Хеш: {hash}</p>
      <p>Повідомлення зі state: {stateMessage}</p>
    </div>
  );
};

export default LocationInfo;
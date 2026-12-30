import { useParams } from "react-router-dom";
import { RenovationCityPage } from "@/components/service/RenovationCityPage";
import { getRenovationCity } from "@/data/renovationCities";
import NotFound from "./NotFound";

const FullRenovationCity = () => {
  const { city } = useParams();
  const content = getRenovationCity(city);
  return content ? <RenovationCityPage city={content} /> : <NotFound />;
};

export default FullRenovationCity;

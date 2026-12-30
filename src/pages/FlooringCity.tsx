import { useParams } from "react-router-dom";
import { FlooringCityPage } from "@/components/service/FlooringCityPage";
import { getFlooringCity } from "@/data/flooringCities";
import NotFound from "./NotFound";

const FlooringCity = () => {
  const { city } = useParams();
  const content = getFlooringCity(city);
  return content ? <FlooringCityPage city={content} /> : <NotFound />;
};

export default FlooringCity;

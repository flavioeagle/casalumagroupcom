import { useParams } from "react-router-dom";
import { CountertopCityPage } from "@/components/service/CountertopCityPage";
import { getCountertopCity } from "@/data/countertopCities";
import NotFound from "./NotFound";

const CountertopsCity = () => {
  const { city } = useParams();
  const content = getCountertopCity(city);
  return content ? <CountertopCityPage city={content} /> : <NotFound />;
};

export default CountertopsCity;

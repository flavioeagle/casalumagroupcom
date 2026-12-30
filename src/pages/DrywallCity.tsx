import { useParams } from "react-router-dom";
import { DrywallCityPage } from "@/components/service/DrywallCityPage";
import { getDrywallCity } from "@/data/drywallCities";
import NotFound from "./NotFound";

const DrywallCity = () => {
  const { city } = useParams();
  const content = getDrywallCity(city);
  return content ? <DrywallCityPage city={content} /> : <NotFound />;
};

export default DrywallCity;

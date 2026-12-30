import { useParams } from "react-router-dom";
import { BathroomCityPage } from "@/components/service/BathroomCityPage";
import { getBathroomCity } from "@/data/bathroomCities";
import NotFound from "./NotFound";

const BathroomRemodelCity = () => {
  const { city } = useParams();
  const content = getBathroomCity(city);
  return content ? <BathroomCityPage city={content} /> : <NotFound />;
};

export default BathroomRemodelCity;

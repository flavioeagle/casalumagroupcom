import { useParams } from "react-router-dom";
import { KitchenCityPage } from "@/components/service/KitchenCityPage";
import { getKitchenCity } from "@/data/kitchenCities";
import NotFound from "./NotFound";

const KitchenRemodelCity = () => {
  const { city } = useParams();
  const content = getKitchenCity(city);
  return content ? <KitchenCityPage city={content} /> : <NotFound />;
};

export default KitchenRemodelCity;

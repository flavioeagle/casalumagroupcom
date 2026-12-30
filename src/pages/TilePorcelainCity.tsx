import { useParams } from "react-router-dom";
import { TileCityPage } from "@/components/service/TileCityPage";
import { getTileCity } from "@/data/tileCities";
import NotFound from "./NotFound";

const TilePorcelainCity = () => {
  const { city } = useParams();
  const content = getTileCity(city);
  return content ? <TileCityPage city={content} /> : <NotFound />;
};

export default TilePorcelainCity;

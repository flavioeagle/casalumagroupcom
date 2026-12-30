import { useParams } from "react-router-dom";
import { PaintingCityPage } from "@/components/service/PaintingCityPage";
import { getPaintingCity } from "@/data/paintingCities";
import NotFound from "./NotFound";

const PaintingCity = () => {
  const { city } = useParams();
  const content = getPaintingCity(city);
  return content ? <PaintingCityPage city={content} /> : <NotFound />;
};

export default PaintingCity;

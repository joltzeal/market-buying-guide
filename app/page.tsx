import { getBuyingGuideData } from "./lib/data";
import { HomeClient } from "./components/HomeClient";

export default async function Home() {
  const data = await getBuyingGuideData();

  return <HomeClient data={data} />;
}

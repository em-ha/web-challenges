import useSWR from "swr";
import Controls from "../Controls/index";
import Map from "../Map/index";

const URL = "https://api.wheretheiss.at/v1/satellites/25544";


async function fetcher(url) {

  const response = await fetch(url);
   if (!response.ok) {
  throw new Error("Houston, we've had a problem");
}
  const data = await response.json();
   
  return data;

}

export default function ISSTracker() {
    const { data, error, isLoading, mutate } = useSWR(URL, fetcher, {
  refreshInterval: 5000,
});
      if (isLoading) {
    return <p>Loading ISS position...</p>;
      }
     if (error) {
    return <p>Houston, we have had a problem!</p>;
        }
        if (!data) {
  return <p>No ISS data available.</p>;
}

  return (
    <main>
      <Map longitude={data.longitude} latitude={data.latitude} />
      <Controls
        longitude={data.longitude}
        latitude={data.latitude}
        onRefresh={mutate}
      />
    </main>
  );
}

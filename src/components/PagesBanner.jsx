import useFetchData from "../hooks/useFetchData";

export default function PagesBanner() {
  const { data: backgroundImageData } = useFetchData('backgroundimage');

  const backgroundImageUrl = backgroundImageData && backgroundImageData.length > 0 ? backgroundImageData[0].background_image : '';

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImageUrl})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition:"center"
      }}
      className="h-[20vh] md:h-[30vh] relative bg-fixed"
    >
      <div className="h-full w-full bg-gradient-to-t from-white via-white/75 to-white/70"></div>
    </div>
  );
}
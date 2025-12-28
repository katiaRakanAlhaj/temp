import { Helmet } from "react-helmet";
import useFetchData from "../../hooks/useFetchData";
const Meta = () => {
  const { data: metaData } = useFetchData("meta");
  const { data: faviconsData } = useFetchData("favicon");
  return (
    <>
      {metaData.map((meta) => (
        <Helmet key={meta.id}>
          <title>{meta.meta_title}</title>
          <meta name="description" content={meta.meta_description} />
          {faviconsData.map(
            (faviconData) =>
              faviconData && (
                <link
                  rel="icon"
                  href={faviconData.favicon}
                  type="image/png"
                  key={faviconData.id}
                />
              )
          )}
        </Helmet>
      ))}
    </>
  );
};
export default Meta;

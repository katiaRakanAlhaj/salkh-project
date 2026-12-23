import { Helmet } from "react-helmet";
import useFetchData from "../../hooks/useFetchData";

const MAX_DESCRIPTION = 155;

const toPlainText = (html) => {
  if (typeof html !== "string") return "";
  const text = new DOMParser().parseFromString(html, "text/html").body
    .textContent;
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > MAX_DESCRIPTION
    ? `${clean.slice(0, MAX_DESCRIPTION).trim()}…`
    : clean;
};

// title and description are for the current page; without them the page uses
// the site title and description from the dashboard.
const Meta = ({ title, description }) => {
  const { data: metaData } = useFetchData("meta");
  const { data: faviconsData } = useFetchData("favicon");

  const site = metaData?.[0];
  const favicon = faviconsData?.[0]?.favicon;
  const pageTitle = [title, site?.meta_title].filter(Boolean).join(" | ");
  const pageDescription =
    toPlainText(description) || site?.meta_description || "";

  return (
    <Helmet defer={false}>
      {pageTitle && <title>{pageTitle}</title>}
      {pageDescription && (
        <meta name="description" content={pageDescription} />
      )}
      <link
        rel="canonical"
        href={`https://salkh.co${window.location.pathname}`}
      />
      {favicon && <link rel="icon" href={favicon} type="image/png" />}
    </Helmet>
  );
};

export default Meta;

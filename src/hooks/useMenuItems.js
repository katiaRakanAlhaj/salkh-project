import useFetchData from "./useFetchData";

const ITEMS = [
  { title: "home", link: "/" },
  { title: "about", link: "/about" },
  { title: "services", link: "/services" },
  { title: "Projects", link: "/projects" },
  { title: "gallery", link: "/gallery" },
  { title: "contact", link: "/contact" },
];

// Menu links for the sidebar and the mobile menu. "Projects" is listed only
// when the dashboard has projects.
const useMenuItems = () => {
  const { data: projects } = useFetchData("get-all-projects");
  const hasProjects = Array.isArray(projects) && projects.length > 0;
  return hasProjects ? ITEMS : ITEMS.filter((item) => item.link !== "/projects");
};

export default useMenuItems;

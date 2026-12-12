import {
  a as element, b as component, e as useSeoMeta,
  f as onMounted, h as onBeforeUnmount, r as ref,
} from "./DhhtxXwB.js";
import ProjectCreditsLayout from "./project-credits-layout.js";

function renderProject(project, showRoleBelow) {
  const title = showRoleBelow ? project.title : project.title + ".";
  const line = [
    element("span", { class: "filmography__description" }, [
      element("strong", { class: "filmography__title" }, title),
      showRoleBelow ? null : " ",
      element("span", { class: "filmography__role" }, project.role),
    ]),
    project.year ? element("time", { datetime: String(project.year) }, String(project.year)) : null,
  ];

  return element("li", { key: project.title }, [
    project.details
      ? element("details", { class: "filmography__details" }, [
          element("summary", { class: "filmography__entry" }, line),
          component(ProjectCreditsLayout, project.details),
        ])
      : element("div", { class: "filmography__entry" }, line),
  ]);
}

export default {
  name: "FilmographyIndex",
  setup() {
    useSeoMeta({ title: "Index", ogTitle: "Sergi Falcó", twitterTitle: "Sergi Falcó" });
    const sections = ref([]);
    const failed = ref(false);

    onMounted(async () => {
      document.documentElement.classList.add("index-route");
      document.body.classList.add("index-route");
      try {
        const response = await fetch("/content/index.json");
        if (!response.ok) throw new Error("Index unavailable");
        sections.value = await response.json();
      } catch {
        failed.value = true;
      }
    });

    onBeforeUnmount(() => {
      document.documentElement.classList.remove("index-route");
      document.body.classList.remove("index-route");
    });

    return () => element("main", { class: "filmography", lang: "es" }, [
      failed.value
        ? element("p", { role: "alert" }, "No se ha podido cargar el índice.")
        : sections.value.length
          ? element("div", { class: "filmography__sections" }, sections.value.map((section, index) => {
              const heading = "filmography-section-" + index;
              return element("section", { key: section.title, "aria-labelledby": heading }, [
                element("h2", { id: heading }, section.title),
                element("ul", {
                  role: "list",
                  class: section.showRoleBelow ? "filmography__list filmography__list--featured" : "filmography__list",
                }, section.projects.map(project => renderProject(project, section.showRoleBelow))),
              ]);
            }))
          : null,
    ]);
  },
};

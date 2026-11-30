const PAGE_SIZE = 12;
const RELATIONS = new Set(["External", "Internal", "Normative"]);

const section = document.querySelector("#library");
if (section) {
  const searchInput = section.querySelector("#paper-search");
  const relationSelect = section.querySelector("#paper-relation");
  const modalitySelect = section.querySelector("#paper-modality");
  const status = section.querySelector("#result-status");
  const list = section.querySelector("#paper-list");
  const showMore = section.querySelector("#show-more");

  if (searchInput && relationSelect && modalitySelect && status && list && showMore) {
    let papers = [];
    let visibleCount = PAGE_SIZE;

    const string = (value) => typeof value === "string" ? value : "";
    const safeUrl = (value) => {
      try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
      } catch {
        return "";
      }
    };

    function appendLink(parent, label, value) {
      const href = safeUrl(value);
      if (!href) return;
      const link = document.createElement("a");
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      parent.append(link);
    }

    function paperMatches(paper, terms, relation, modality) {
      const searchable = [paper.title, paper.name, paper.theme, paper.id, paper.description]
        .map(string).join(" ").toLocaleLowerCase();
      const modalities = Array.isArray(paper.modalities) ? paper.modalities : [];
      return terms.every((term) => searchable.includes(term))
        && (!relation || paper.primary_relation === relation)
        && (!modality || modalities.includes(modality));
    }

    function renderPaper(paper) {
      const article = document.createElement("article");
      article.className = "paper-row";

      const heading = document.createElement("h3");
      heading.textContent = string(paper.title) || string(paper.name) || string(paper.id) || "Untitled paper";
      article.append(heading);

      const authors = document.createElement("p");
      authors.className = "paper-byline";
      const byline = [string(paper.first_author), string(paper.first_submitted)].filter(Boolean).join(" | ");
      authors.textContent = [byline, string(paper.id)].filter(Boolean).join(" | ");
      if (authors.textContent) article.append(authors);

      if (string(paper.description)) {
        const description = document.createElement("p");
        description.className = "paper-description";
        description.textContent = paper.description;
        article.append(description);
      }

      const details = document.createElement("p");
      details.className = "paper-taxonomy";
      const tags = [paper.primary_relation, paper.theme, paper.resource_type]
        .filter((value) => typeof value === "string" && value.trim());
      if (Array.isArray(paper.modalities)) tags.push(...paper.modalities.filter((value) => typeof value === "string"));
      details.textContent = [...new Set(tags)].join(" | ");
      if (details.textContent) article.append(details);

      const links = document.createElement("p");
      links.className = "paper-links";
      appendLink(links, "Paper", paper.paper_url);
      appendLink(links, "Code", paper.code_url);
      appendLink(links, "Project", paper.project_url);
      if (links.childElementCount) article.append(links);
      return article;
    }

    function render() {
      const terms = searchInput.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
      const relation = relationSelect.value;
      const modality = modalitySelect.value;
      const matches = papers.filter((paper) => paperMatches(paper, terms, relation, modality));
      matches.sort((a, b) => string(b.first_submitted).localeCompare(string(a.first_submitted))
        || string(a.title).localeCompare(string(b.title)));

      list.replaceChildren(...matches.slice(0, visibleCount).map(renderPaper));
      status.textContent = matches.length
        ? `Showing ${Math.min(visibleCount, matches.length)} of ${matches.length} papers`
        : "No papers match these filters.";
      showMore.hidden = matches.length <= visibleCount;
    }

    function setLoadError() {
      papers = [];
      list.replaceChildren();
      status.textContent = "The paper catalog could not be loaded. Please try again later.";
      showMore.hidden = true;
    }

    searchInput.addEventListener("input", () => { visibleCount = PAGE_SIZE; render(); });
    relationSelect.addEventListener("change", () => { visibleCount = PAGE_SIZE; render(); });
    modalitySelect.addEventListener("change", () => { visibleCount = PAGE_SIZE; render(); });
    showMore.addEventListener("click", () => { visibleCount += PAGE_SIZE; render(); });

    document.querySelectorAll("[data-browse-relation]").forEach((button) => {
      button.addEventListener("click", () => {
        const relation = button.dataset.browseRelation;
        if (!RELATIONS.has(relation)) return;
        relationSelect.value = relation;
        searchInput.value = "";
        modalitySelect.value = "";
        visibleCount = PAGE_SIZE;
        render();
      });
    });

    status.textContent = "Loading papers...";
    showMore.hidden = true;
    fetch(new URL("../resources/recent_papers.json", import.meta.url))
      .then((response) => {
        if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Catalog data must be an array");
        papers = data.filter((paper) => paper && typeof paper === "object" && !Array.isArray(paper));
        const modalities = [...new Set(papers.flatMap((paper) => Array.isArray(paper.modalities)
          ? paper.modalities.filter((value) => typeof value === "string" && value.trim()) : []))]
          .sort((a, b) => a.localeCompare(b));
        const options = [new Option("All modalities", ""), ...modalities.map((value) => new Option(value, value))];
        modalitySelect.replaceChildren(...options);
        render();
      })
      .catch(() => setLoadError());
  }
}

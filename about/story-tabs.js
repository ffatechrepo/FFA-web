(function () {
  "use strict";

  const shell = document.querySelector(".story-tabs-shell");
  if (!shell) {
    return;
  }

  const tablist = shell.querySelector('[role="tablist"]');
  const tabs = Array.from(shell.querySelectorAll('[role="tab"]'));
  const panels = Array.from(shell.querySelectorAll('[role="tabpanel"]'));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function activateTab(nextTab) {
    const targetId = nextTab.getAttribute("aria-controls");
    const nextPanel = document.getElementById(targetId);
    if (!nextPanel || nextTab.getAttribute("aria-selected") === "true") {
      return;
    }

    tabs.forEach((tab) => {
      const isActive = tab === nextTab;
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
      tab.classList.toggle("is-active", isActive);
      tab.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel) => {
      const isActive = panel === nextPanel;
      panel.classList.remove("is-entering");
      panel.setAttribute("aria-hidden", isActive ? "false" : "true");
      panel.classList.toggle("is-active", isActive);
      if (isActive && !reducedMotion) {
        window.requestAnimationFrame(() => {
          panel.classList.add("is-entering");
        });
      }
    });
  }

  tablist.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab || !shell.contains(tab)) {
      return;
    }
    activateTab(tab);
  });

  tablist.addEventListener("keydown", (event) => {
    const currentIndex = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
    if (currentIndex < 0) {
      return;
    }

    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    tabs[nextIndex].focus();
    activateTab(tabs[nextIndex]);
  });

  panels.forEach((panel, index) => {
    const isActive = index === 0;
    panel.setAttribute("aria-hidden", isActive ? "false" : "true");
    panel.classList.toggle("is-active", isActive);
  });
})();

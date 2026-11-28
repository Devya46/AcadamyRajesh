document.addEventListener("DOMContentLoaded", async function () {
  async function loadComponent(id, file) {
    const container = document.getElementById(id);

    if (!container) {
      console.warn(id + " container not found");
      return;
    }

    try {
      const response = await fetch(file);

      if (!response.ok) {
        throw new Error("Cannot load " + file);
      }

      const html = await response.text();

      container.innerHTML = html;

      // Execute component scripts
      const scripts = container.querySelectorAll("script");

      for (const oldScript of scripts) {
        const newScript = document.createElement("script");

        [...oldScript.attributes].forEach((attr) => {
          newScript.setAttribute(attr.name, attr.value);
        });

        newScript.textContent = oldScript.textContent;

        oldScript.replaceWith(newScript);
      }

      console.log(file + " loaded successfully");
    } catch (error) {
      console.error(error);
    }
  }

  await loadComponent("header-container", "Header.html");

  await loadComponent("footer-container", "Footer.html");
});

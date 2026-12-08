(() => {
  const basic = document.querySelector(".basic-sidebar");
  const premium = document.querySelector(".premium-sidebar");
  const premiumLayout = document.querySelector(".premium-layout");
  const toast = document.querySelector(".toast");
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1900);
  }
  function wireNavigation(sidebar) {
    sidebar.querySelectorAll(".nav-item").forEach(item => {
      item.addEventListener("click", () => {
        sidebar.querySelectorAll(".nav-item").forEach(node => node.classList.remove("active"));
        item.classList.add("active");
        notify(`${item.dataset.nav} selected`);
      });
    });
    sidebar.querySelectorAll(".plain-project,.project-item").forEach(item => {
      item.addEventListener("click", () => notify(`${item.textContent.trim()} selected`));
    });
    const search=sidebar.querySelector('input[type="search"]');
    search.addEventListener("input",()=>{
      const query=search.value.trim().toLowerCase();
      sidebar.querySelectorAll(".nav-item").forEach(item=>{
        item.hidden=query && !item.textContent.toLowerCase().includes(query);
      });
      sidebar.querySelectorAll(".plain-project,.project-item").forEach(item=>{
        item.hidden=query && !item.textContent.toLowerCase().includes(query);
      });
    });
    search.addEventListener("search",()=>search.dispatchEvent(new Event("input")));
  }
  wireNavigation(basic);
  wireNavigation(premium);

  document.querySelector(".basic-collapse").addEventListener("click",()=>{
    basic.classList.toggle("is-collapsed");
    notify("Basic sidebar collapse preview");
  });
  document.querySelector(".premium-collapse").addEventListener("click",()=>{
    const collapsed=premium.classList.toggle("is-collapsed");
    premiumLayout.classList.toggle("rail-open",collapsed);
    document.querySelector(".premium-collapse").setAttribute("aria-expanded",String(!collapsed));
  });

  document.querySelectorAll(".quick-action").forEach(button=>{
    button.addEventListener("click",()=>{
      document.querySelectorAll(".quick-action").forEach(node=>node.classList.remove("active"));
      button.classList.add("active");
      notify(`${button.getAttribute("aria-label")} opened`);
    });
  });
  document.querySelectorAll(".upgrade-button").forEach(button=>{
    button.addEventListener("click",()=>notify("Go Pro upgrade preview"));
  });
  document.querySelector(".search-settings").addEventListener("click",()=>notify("Search settings"));
  document.querySelector(".profile-more").addEventListener("click",()=>notify("Profile options"));
  document.querySelector(".basic-sidebar .user-avatar").addEventListener("click",()=>notify("Profile"));
})();
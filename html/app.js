PC.registerApp({
  mount(ctx) {
    let clicks = ctx.settings.get("my_app_clicks", 0);

    ctx.body.innerHTML = `
      <div class="my-app">
        <h2>Hello from My App</h2>
        <p class="count"></p>
        <div class="pc-row">
          <button class="pc-btn primary" data-do="click">Click me</button>
          <button class="pc-btn" data-do="ask">Ask the server</button>
        </div>
        <p class="pc-muted reply"></p>
      </div>
    `;

    const count = ctx.body.querySelector(".count");
    const reply = ctx.body.querySelector(".reply");
    const show = () => (count.textContent = `Clicked ${clicks} times`);
    show();

    ctx.body.addEventListener("click", async (e) => {
      const action = e.target.dataset.do;
      if (!action || ctx.view) return; // people watching can't click

      if (action === "click") {
        clicks++;
        ctx.settings.set("my_app_clicks", clicks);
        show();
      }

      if (action === "ask") {
        const res = await ctx.server("hello");
        reply.textContent = res.ok ? res.msg : "No answer";
      }
    });
  },
});

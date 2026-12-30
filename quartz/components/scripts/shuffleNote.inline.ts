document.addEventListener("nav", () => {
  for (const button of document.querySelectorAll<HTMLButtonElement>(".shuffle-note")) {
    const play = () => {
      const targets: string[] = JSON.parse(button.dataset.targets ?? "[]")
      const target = targets[Math.floor(Math.random() * targets.length)]
      if (target) window.spaNavigate(new URL(target, window.location.toString()))
    }
    button.addEventListener("click", play)
    window.addCleanup(() => button.removeEventListener("click", play))
  }
})

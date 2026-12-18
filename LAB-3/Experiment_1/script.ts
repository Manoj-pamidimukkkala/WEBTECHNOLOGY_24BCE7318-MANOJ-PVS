const panels: NodeListOf<HTMLDivElement> = document.querySelectorAll('.panel');

panels.forEach((panel: HTMLDivElement) => {
  panel.addEventListener('click', (): void => {
    removeActiveClasses();
    panel.classList.add('active');
  });
});

function removeActiveClasses(): void {
  panels.forEach((panel: HTMLDivElement) => {
    panel.classList.remove('active');
  });
}
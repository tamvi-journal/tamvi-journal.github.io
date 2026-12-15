(() => {
  const panel = document.querySelector('#journal-install');
  const button = document.querySelector('#journal-install-button');
  const help = document.querySelector('#journal-install-help');
  const standalone = window.matchMedia('(display-mode: standalone)');
  if (standalone.matches || navigator.standalone === true) return;

  let installPrompt;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    help.hidden = true;
    button.hidden = false;
    panel.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = undefined;
    panel.hidden = true;
    help.hidden = true;
  });

  if (navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches) {
    panel.hidden = false;
    button.hidden = false;
  }

  button.addEventListener('click', async () => {
    if (!installPrompt) {
      help.hidden = !help.hidden;
      return;
    }
    const prompt = installPrompt;
    installPrompt = undefined;
    button.disabled = true;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === 'accepted') panel.hidden = true;
    } catch {
      help.hidden = false;
    } finally {
      button.disabled = false;
    }
  });
})();

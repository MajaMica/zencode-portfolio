let activeChapter = 0;

const listeners = new Set<() => void>();

export function getActiveChapter() {
  return activeChapter;
}

export function getServerChapter() {
  return 0;
}

export function subscribeChapter(
  listener: () => void,
) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function setActiveChapter(index: number) {
  if (activeChapter === index) {
    return;
  }

  activeChapter = index;

  listeners.forEach((listener) => listener());
}

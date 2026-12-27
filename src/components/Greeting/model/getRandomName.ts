import { names } from './names';

export function getRandomName(currentName?: string): string {
  const availableNames = names.filter((name) => name !== currentName);

  return availableNames[Math.floor(Math.random() * availableNames.length)];
}


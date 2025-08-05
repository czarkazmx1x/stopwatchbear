
export const formatTime = (timeInMs: number): string => {
  const minutes = Math.floor(timeInMs / 60000).toString().padStart(2, '0');
  const seconds = Math.floor((timeInMs % 60000) / 1000).toString().padStart(2, '0');
  const milliseconds = Math.floor((timeInMs % 1000) / 10).toString().padStart(2, '0');
  return `${minutes}:${seconds}.${milliseconds}`;
};

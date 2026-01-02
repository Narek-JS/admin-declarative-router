const _debounce = (delay = 600) => {
  let timer: number | null = null;

  return (cb: () => void) => {
    if (timer) {
      clearTimeout(timer);
    }

    timer = setTimeout(cb, delay);
  };
};

export { _debounce };

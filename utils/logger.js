// A simple logger utility to manage console pollution
export const logger = {
  info: (message, ...args) => {
    if (__DEV__) console.info(`📘 [INFO]: ${message}`, ...args);
  },
  warn: (message, ...args) => {
    if (__DEV__) console.warn(`📙 [WARN]: ${message}`, ...args);
  },
  error: (message, ...args) => {
    if (__DEV__) console.error(`📕 [ERROR]: ${message}`, ...args);
  }
};

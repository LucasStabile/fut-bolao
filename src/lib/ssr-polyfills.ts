// SSR polyfill: the auto-generated Supabase client references `localStorage`
// at module-evaluation time, which is undefined on the server. Provide a noop
// stub so the module can load. Auth state still uses real localStorage on the
// browser because the file is evaluated again on the client bundle.
if (typeof globalThis !== "undefined" && typeof (globalThis as any).localStorage === "undefined") {
  const noopStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
    key: () => null,
    length: 0,
  };
  (globalThis as any).localStorage = noopStorage;
}

export {};
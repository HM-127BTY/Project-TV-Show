const cache = new Map();

export function fetchData(url) {
  if (cache.has(url)) {
    return cache.get(url);
  }
  const request = fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error("Failed to load data");
    }
    return response.json();
  });
  cache.set(url, request);
  return request;
}

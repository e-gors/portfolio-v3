export function createPageUrl(pageName: string) {
  return "/" + pageName.replace(/ /g, "-");
}

// sample: navigate.to('/portfolio') => /portfolio
// If full link is provided, it will return the full link as is. For example, if the input is "https://example.com", the output will be "https://example.com".
export const getDemoUrl = (demo: string) => {
  const navigateMatch = demo.match(/navigate\.to\(['"`](.*?)['"`]\)/);

  if (navigateMatch) {
    return navigateMatch[1];
  }

  return demo;
};

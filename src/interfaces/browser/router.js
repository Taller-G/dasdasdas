/**
 * Simple client-side router
 */
export class Router {
  constructor() {
    this.routes = [];
  }

  add(path, handler) {
    // Convert path to regex pattern
    const pattern = path
      .replace(/\//g, '\\/')
      .replace(/:(\w+)/g, '(?<$1>[^/]+)');

    this.routes.push({
      pattern: new RegExp(`^${pattern}$`),
      handler,
    });
  }

  match(path) {
    for (const route of this.routes) {
      const match = path.match(route.pattern);
      if (match) {
        return () => route.handler(match.groups || {});
      }
    }
    return null;
  }
}
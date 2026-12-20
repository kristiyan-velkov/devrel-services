/**
 * Lets `quote.ts` import `./proposal` under Node's native test runner (build still uses `./proposal` via bundler).
 */
export async function resolve(specifier, context, nextResolve) {
  if (
    specifier === "./proposal" &&
    context.parentURL?.includes("/data/quote.ts")
  ) {
    return nextResolve(`${specifier}.ts`, context);
  }
  return nextResolve(specifier, context);
}

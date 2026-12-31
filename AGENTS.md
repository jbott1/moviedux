# Development guidance

Read README.md. Prefer a small complete change using existing React components, hooks and pure filter/sort helpers, and keep keyboard/screen reader support, loading/error states and watchlist persistence intact. For code changes run npm test and npm run build, plus an applicable UI check. Do not introduce a framework, service, or dependency to solve an existing small problem.

Use shared lean-engineering and graph-navigation skills when available (inspired by [Ponytail](https://github.com/DietrichGebert/ponytail) and [Graphify](https://github.com/Graphify-Labs/graphify)). Direct source search is usually best for this small app. A current local source-only graph can help trace component, hook, utility and test relationships during larger changes; verify actual source paths and tests rather than trusting inferred or missing links. Do not install editor hooks, index private data, send source to a hosted semantic service, or commit graph output.

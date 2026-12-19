# Universal Remotion Projects

Add each new creative project in its own folder:

`src/projects/<project-name>/composition.tsx`

Each composition file must default-export a React component and named-export a `config` object. See `docs/UNIVERSAL_ENGINE_ARCHITECTURE.md` and `templates/universal-project/composition.tsx`.

The universal registry discovers nested `composition.tsx` files automatically. Use a unique composition ID containing letters, numbers, and hyphens only.

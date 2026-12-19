# Render Any Remotion Composition by Pasting Its ID

The GitHub Actions workflow **Render Remotion Composition (ProRes 4444 Alpha)** accepts a free-text Remotion composition ID. New compositions no longer need to be manually added to a workflow dropdown.

## The repeatable workflow

1. Ask for a new asset idea and have its Remotion composition added to `src/Root.tsx` in the repository.
2. Copy the exact **Composition ID** supplied with the completed implementation.
3. Open the repository's **Actions** tab.
4. Select **Render Remotion Composition (ProRes 4444 Alpha)**.
5. Select **Run workflow**.
6. Paste the ID into the `composition_id` text field.
7. Run the workflow.

The workflow discovers the compositions from `src/index.ts` using Remotion's quiet composition-list mode, validates the submitted ID as an exact match, and then renders that composition.

If the ID is mistyped or not registered, the job fails before rendering and prints the available IDs.

## Output

- Format: ProRes 4444 MOV
- Pixel format requested: `yuva444p10le`
- Resolution, frame rate, and duration: taken from the selected Remotion composition registration
- Artifact: `<CompositionID>-transparent-prores4444`
- Artifact retention: 1 day

The workflow checks that FFmpeg reports the ProRes codec and a pixel format beginning with `yuva`. This validates that the file carries an alpha-capable pixel format; it does not replace visual inspection of the transparency. Composite the MOV over a dark and a light background before treating the asset as fully QA-approved.

## Composition ID convention

Use stable IDs made only from English letters, numbers, underscores, and hyphens, for example:

- `SlowPaperTearMacroV01`
- `PaperTextureMacroV01`
- `TornPaperRevealV01`

The exact ID must already be registered as a `<Composition id="...">` in `src/Root.tsx`.

## Important setup note

GitHub's manual workflow runner requires the workflow definition to be present on the repository's default branch. After this workflow change is merged into `main`, the free-text `composition_id` field will be available when manually running it.

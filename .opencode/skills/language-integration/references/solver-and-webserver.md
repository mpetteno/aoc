# Solver and webserver contract

## Edition and solver

Use the [edition registry](../../../../config/editions.json), a profile under `config/languages/`, and an edition configuration at `editions/YEAR/edition.json`. Set the runtime/version, dependencies, test policy and edition-relative validation commands. Add only the build files and lockfiles the language needs. Keep input and credential tracking policy.

Follow the actual [Python](../../../../solvers/py_solver.py), [Kotlin](../../../../solvers/kt_solver.kt) and [TypeScript](../../../../solvers/ts_solver.mts) solvers. The selected day implements parsing and both parts. The shared solver controls loading by year and day, the parse lifecycle, part selection and timing. Support stdin with `--year`, `--day` and optional `--part`. Exercise each part independently and both when part is omitted. For each executed part print its header, a numeric `Execution Time: … ms` line and the result as the final line. Keep diagnostics off stdout. Preserve the existing standalone conventions where applicable.

## Production integration

- [Flask dispatch](../../../../webserver/app.py) finds one `solution*` file per day and selects the runner by its extension. Map to the shared solver name `<ext>_solver` and declare a different solver extension when needed, as with `.ts` and `.mts`. Check the actual mapping and executable before relying on an existing entry.
- [Runners](../../../../webserver/runners.py) pass a fixed argument vector, the selected identity and the request input on stdin. Resolve paths from their intended working directory. Reuse a compatible runner or add the language-specific entry point, including an edition artifact for compiled languages. Keep any edition-specific runtime selection explicit in production code.
- [Docker](../../../../Dockerfile) starts the app from `/app/webserver` and supplies the installed runtime or built artifact. Keep development profiles out of production configuration. Update the image and [CI validation](../../../../.github/workflows/deploy.yml) where needed. Keep input, credentials and workflow state excluded from the build. Do not exercise the deploy hook.
- Preserve `POST /solve` with `year`, `day`, `part` and `input_file`, and the JSON `output` on success. Keep the final timing and result lines intact for the portfolio client.

## Validation

1. Build or check the edition under the selected development runtime. Confirm it can be set up before daily solutions exist. In an isolated test checkout or build context, add a synthetic fixture with a single matching solution filename, deterministic input and distinct expected answers for each part. Verify the configured edition test command discovers and passes fixture tests when tests are required. Keep the fixture out of the real daily tree and production artifact.
2. Run the fixture through the shared CLI for Part 1, Part 2 and both. Verify dispatch, input handling, expected results and timing output. Build the production image, then use an isolated test image when the fixture must be bundled. Run both `/solve` requests and check HTTP success, JSON output, timing and exact answers. Use or extend the [smoke test](../../../../webserver/tests/smoke-test.sh) for the applicable integration.
3. Run existing-language smoke checks and report baseline failures separately from integration regressions. Use the actual runtimes and paths supplied by the production build. Record failures or blocked checks in validation evidence. Keep deployment behind operator authorization.

# GameAudit - Steam Indie Market Visibility

McMaster 4AI3, Group 4. GameAudit is a project to help independent PC game studios compare a game concept with historical Steam titles, assess its price position, and estimate player reception.

Our test client is **Project Atlas**: a co-op survival/crafting game planned for PC at **$29.99 USD**, six months before launch. The website walks through the intended assessment; current displayed model results are sample data.

## Reduced scope

Keep one Steam dataset and one Project Atlas walkthrough:

| Piece | Method | Role |
| --- | --- | --- |
| Pricing study | Existing linear regression, MLP and random forest | Main course model comparison; retrospective observed-price prediction |
| Comparable games | TF-IDF description/genre/category text + cosine similarity | Five historical matches; no embeddings |
| Price positioning | Comparable USD median and quartiles | Client price context; no new pre-launch regressor |
| Reception | Majority baseline + logistic regression + small MLP | Strong (at least 80% positive) / Other, with at least 10 reviews |
| Website | Offline-exported Atlas results in one page | Walkthrough; no backend or live inference |

The supplied course guideline permits the required model comparison on one step of a multi-step project (5d). We use pricing, whose linear/MLP/random-forest structure follows 5a. No extra advanced reception model or five-network system is planned. See [guideline mapping](docs/course-requirements.md).

## Current progress

- [x] Explore and prepare the Steam Dataset 2025 game/review sample.
- [x] Restore and verify the exact raw snapshots used in the notebooks.
- [x] Reproduce **5,000 combined game records** and **3,461 clean pricing records**.
- [x] Confirm **1,777 games** meet the existing minimum of 10 lifetime reviews.
- [x] Implement pricing experiments: linear regression, MLP and random forest, with saved notebook results.
- [x] Verify the pricing notebook builds **34 numeric features** from the restored clean CSV.
- [x] Create a single-page Atlas walkthrough: form, comparable details, interactive price positioning, reception and recommendations.
- [x] Document the full test scenario, system diagram, model inputs and report outline.
- [x] Enable GitHub Pages and deploy the single-page website.
- [x] Reduce the model plan using the supplied course guideline.

### Outstanding work

- [ ] Finalize regression evaluation with training-fitted preprocessing and saved AppID splits.
- [ ] Run a controlled random-forest preprocessing comparison on the same games, target and held-out split.
- [ ] Implement TF-IDF/cosine retrieval and manually check match relevance for a few concepts.
- [ ] Train and evaluate the small binary reception comparison using genre/category indicators only.
- [ ] Export one real Atlas assessment to replace website sample results.
- [ ] Preserve original code; submit a distinct GenAI-optimized notebook and measured comparison.
- [ ] Verify fresh Colab runs with accessible data and explanatory comments.
- [ ] Finish report (maximum three pages) and slides. Detailed report planning is deferred.

No revenue forecasts, ownership tiers, risk classifier, lifecycle networks, extra datasets, embeddings, cross-store integration, pre-launch regression rewrite or live model service are included.

## Data

Primary source: [Steam Dataset 2025](https://github.com/vintagedon/steam-dataset-2025). The current experiment uses its August/September 2025 **5,000-game sample**, not the full catalog. Source URLs and checksums are recorded in `data/raw/source_manifest.json`.

[SteamDB](https://steamdb.info/) is a reference source for checks where permitted; no automated SteamDB data collection or training integration has been implemented.

| Folder | Contents |
| --- | --- |
| `data/raw/` | Verified upstream `.json.gz` snapshots and source manifest, committed to Git. Extracted `.json` files are recreated locally and ignored. |
| `data/processed/` | Combined and clean pricing CSVs, plus processing manifest, committed to Git. |
| `data/external/` | Reserved for additional third-party sources. |

See the [data guide](data/README.md) for filters, provenance and reproducibility details. The combined CSV retains the existing notebook schema; descriptions remain in the raw JSON.

## Setup and reproduce the data

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python src/restore_data.py
python src/prepare_data.py
```

On macOS/Linux, activate with `source .venv/bin/activate`.

The restoration command uses the committed compressed snapshots when their checksums match; it downloads missing/corrupt compressed copies from the pinned upstream commit. Processing executes the exploration notebook's transformation/export cells without its plots or inspection cells, leaves the notebooks unchanged, and validates the exported records. Run notebooks from `notebooks/` so their relative data paths resolve.

## Pricing evidence and limits

| Model | Saved MAE (USD) | Saved RMSE (USD) | Saved R-squared |
| --- | ---: | ---: | ---: |
| Linear regression | 4.618 | 7.103 | 0.285 |
| MLP | 4.207 | 6.777 | 0.349 |
| Random forest | 4.167 | 6.688 | 0.366 |

These are saved notebook results. Data exports and feature construction have been reproduced; model training has not been rerun in this update. The current pricing experiment predicts observed `final_price` using post-release engagement, so it is retrospective. They remain a retrospective experiment; the website uses comparable-price summaries instead of a pre-launch regression prediction. The raw/cleaned comparison changes both features and evaluated games, so it does not isolate preprocessing alone. Review reception measures player satisfaction, not sales.

## Website

Open [website/index.html](website/index.html) directly in a browser. Project Atlas is prefilled; select **Generate assessment**, then step through Overview, Comparable games, Pricing, Reception and Recommendations. Click a comparable for matching details or change the price to explore its position. All HTML, styling, script and sample data are in one file; no build or backend is required.

Live project site:
https://dinof15.github.io/4AI3-Group4-Steam-Indie-Market-Visibility/

The project site uses the repository path, leaving the base-domain portfolio in place. For website updates, manually run **Deploy GameAudit mockup** under Actions. See [website setup](website/README.md). A successful source push alone does not deploy this manual workflow.

## Project documents

- [Course guideline mapping](docs/course-requirements.md)
- [Notebook roles and remaining evaluation fixes](notebooks/README.md)
- [System flow diagram and model variables](docs/system-flow.md)
- [Complete Atlas scenario and demo script](docs/project-atlas-scenario.md)
- [Progress, remaining pieces and report outline](docs/project-progress.md)
- [Original scenario](newcontext/scenario.md)
- [Project information sheet](newcontext/Project%20Info%20Sheet%20-%20Group%204.pdf)
- [Sample report reference](newcontext/MainReport.pdf) (not the required template; final report cap is three pages)

## Repository layout

```text
data/          Raw snapshots, processed exports and provenance
notebooks/     Exploration and pricing experiments
src/           Dataset restoration and processing commands
website/       Single-page Atlas walkthrough
newcontext/    Supplied project context and sample report
docs/          System flow, test scenario and working report outline
models/        Reserved for trained artifacts (ignored)
reports/       Reserved for report figures and outputs
tests/         Reserved for automated tests
.github/       Manual GitHub Pages deployment workflow
```

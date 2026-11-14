# GameAudit: working project outline

This document connects the scenario to work already supplied and the pieces still needed. It is a working report outline, not a completed solution. Source of product direction: `newcontext/scenario.md`. Current scope: Steam Dataset 2025 and SteamDB, reception classification, comparable games, GenAI code optimization, report and slides.

## 1. Purpose and client scenario — drafted

GameAudit is a prototype consultancy tool for independent PC game studios. A studio supplies its concept, features and proposed price before release. The assessment should identify comparable historical products, describe price positioning, and estimate reception using evidence from historical games. These outputs support a discussion about positioning; they do not establish future sales or an optimal price.

Project Atlas is our walkthrough: a small studio planning a PC co-op survival/crafting game at $29.99, six months before launch. Its features include procedural worlds, base building, single-player and controller support. All numerical assessment examples in the scenario are illustrative.

## 2. Pieces we have

Data restoration update: the exact raw snapshots are now present locally, and the notebook's transformation/export steps reproduced 5,000 combined rows, 3,461 pricing rows and 1,777 reliable reception records. Restoring and reproducing these exports is now complete. Models have not been rerun. See `data/README.md` for provenance and commands.

| Piece | Evidence | Status and interpretation |
| --- | --- | --- |
| Product concept | `newcontext/scenario.md` | Overall direction; additional datasets and five networks are proposals, not implemented requirements. |
| Project framing | `newcontext/Project Info Sheet - Group 4.pdf` | GameAudit consultancy, reception, pricing and comparable products. |
| Data preparation | `notebooks/01_data_exploration.ipynb` | Supplied code and saved outputs: 5,000 game records, price handling, review aggregation, genre/category preparation and CSV exports. |
| Reception target foundation | Exploration notebook | Recommendation rate and a minimum of 10 lifetime reviews already introduced. Final class boundaries and sensitivity analysis remain open. |
| Pricing experiments | `notebooks/02_pricing_regression_models.ipynb` | Linear regression, MLP and random forest implementations with saved evaluation outputs. |
| Report reference | `newcontext/MainReport.pdf` | Useful organization and explanatory tone; a different project/course, not our rubric. |
| Client interface | `website/` | Plain static form and assessment skeleton. No trained model is connected. |

### Existing pricing evidence

These are saved notebook outputs, not independently reproduced results:

| Model | MAE (USD) | RMSE (USD) | R-squared |
| --- | ---: | ---: | ---: |
| Linear regression | 4.618 | 7.103 | 0.285 |
| MLP | 4.207 | 6.777 | 0.349 |
| Random forest | 4.167 | 6.688 | 0.366 |

The cleaned experiment reports 3,461 games. It predicts current `final_price` and includes post-release engagement, so it is currently a retrospective pricing experiment. It does not yet validate pre-launch price recommendations. The raw/cleaned comparison changes the evaluated population and feature set; its improvement cannot be attributed solely to preprocessing.

## 3. Where the pieces fit

| Client-facing output | Existing foundation | Next piece | Evidence needed before presenting results |
| --- | --- | --- | --- |
| Comparable historical games | Genres/categories; descriptions in raw source | Build and evaluate retrieval | Real matched titles, matching reasons, query examples and a relevance review |
| Price positioning | Pricing experiments | Comparable price distribution; distinguish current from launch prices | Cohort size, price date/currency, quartiles and proposed-price position |
| Reception category | Aggregated reviews | Define labels and train classifiers | Class counts, common split, macro-F1, per-class recall and confusion matrix |
| Market context | Comparable cohort concept | Summarize observed cohort characteristics | Explicit measures and denominators; no unsupported risk score |
| Commercial performance | Scenario proposal only | Obtain a defensible ownership/revenue target if this scope is retained | Data provenance, estimation limits and defined observation window |

Reception is player satisfaction, not commercial performance. Ownership bands, revenue ranges, market-risk classification and lifecycle forecasts remain future work unless their data and targets are established. Similarity scores are not success probabilities. Existing dataset embeddings must be checked for availability in the actual downloaded release; they are not present locally.

## 4. Work to do, in order

1. Completed: restore the exact raw snapshots and reproduce exports, with source/checksum and processing manifests. Remaining data work is the task-specific cohort audit below.
2. Define the eligible game cohort and what counts as indie. Audit duplicates and missingness. Keep separate eligibility rules for pricing, reception and retrieval rather than removing games from every task because one target is missing.
3. Define reception labels, minimum review count and prediction timing. Keep label-defining review statistics out of inputs. Pre-launch predictors must be available before launch; current snapshots do not prove historical feature availability.
4. Save train/validation/test membership and fit encoders, imputers and feature selection on training data. Select models with validation evidence, then report held-out metrics and errors.
5. Build comparable-game retrieval, starting with a transparent metadata/text baseline. Consider semantic embeddings after verifying access. Assess relevance independently of reception prediction.
6. Connect comparable prices and reception outputs to the assessment. Revisit pricing features for pre-launch use; preserve the existing retrospective results with their limitations.
7. Perform a documented GenAI optimization pass, preserving the original code. Record change, reason, correctness check, measured runtime where relevant, and any model-metric change under the same evaluation conditions.
8. Fill the report and slides with verified results and a complete Project Atlas walkthrough.

SteamDB access constraints must be respected; see https://steamdb.info/faq/. Dataset source: https://github.com/vintagedon/steam-dataset-2025. No additional proposed scenario datasets have been integrated.

## 5. Report assembly outline

| Section | Material available now | Still needed |
| --- | --- | --- |
| Background and scope | Purpose and Project Atlas narrative above | Confirm final course requirements |
| Data and preparation | Exploration notebook methodology | Reproduction, provenance and cohort audit |
| Pricing | Model descriptions and saved comparison above | Correct prediction framing and controlled evaluation |
| Reception | Review aggregation rationale | Labels, model explanations and evaluated results |
| Comparable games | Intended input/output and matching purpose | Implementation, examples and relevance evaluation |
| Evaluation and interpretation | Known limitations | Shared evaluation artifacts and error analysis |
| GenAI optimization | Comparison plan | Original/optimized code and measured evidence |
| Project value and conclusion | Client workflow | Findings supported by completed experiments |
| References | Source links and supplied notebooks | Full citations and actual access/snapshot dates |

Suggested deck sequence: client problem; Project Atlas intake; data and preparation; comparable games; pricing; reception; evaluation and limitations; GenAI changes; client assessment; next steps. Fill result slides only when evidence exists.

## 6. Lightweight website boundary

The website is a single `website/index.html` with inline styling, script and fixture data. A prefilled Project Atlas form leads to five assessment sections: overview, comparable games, pricing, reception and recommendations. Match details and price positioning are interactive; model results remain supplied fictional data. Custom inputs are labelled accordingly. JSON is available under the report for inspection. The diagram belongs in `docs/system-flow.md`. See `website/README.md` for the walkthrough and GitHub Pages setup.

The complete scenario, feasibility assessment, demo script and acceptance checks are in [Project Atlas test scenario](project-atlas-scenario.md).

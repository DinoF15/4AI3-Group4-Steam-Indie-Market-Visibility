# GameAudit: simplified project plan

This is the current scope. It replaces the broader ideas in `newcontext/scenario.md` and the original multi-storefront info sheet. The original context and notebooks are preserved as references.

## Deliverable

One Steam-only assessment of Project Atlas:

1. Find five comparable games with TF-IDF description/genre/category similarity.
2. Show their observed USD price median and quartiles.
3. Estimate a historical reception category using logistic regression and one small MLP.

Reuse the existing linear regression, MLP and random forest pricing study as the main course comparison. The website's price panel uses comparable statistics, not a new pre-launch price predictor.

## What is finished

- Raw source snapshots and provenance restored; compressed sources and CSVs committed.
- Preparation reproduced: 5,000 combined games, 3,461 pricing rows, 1,777 games with at least 10 lifetime reviews.
- Existing pricing code and saved results; 34-feature construction verified. Training results have not been rerun in this refactor.
- Single-page website, Atlas walkthrough, JSON inspection and Markdown diagram.
- GitHub Pages enabled and deployed. Current website results are sample data.

## Remaining work

| Order | Task | Minimum completion evidence |
| --- | --- | --- |
| 1 | Finalize the existing pricing comparison | Same evaluation membership for all three regressors; learned transforms fitted on training only; saved MAE/RMSE and predictions |
| 2 | Fix the preprocessing experiment | Random forest only; same games, USD target and held-out AppIDs for minimally prepared vs engineered features |
| 3 | Implement comparables | TF-IDF + cosine similarity; real AppIDs; five matches where coverage supports them; manual relevance review for Atlas and two contrasting concepts |
| 4 | Implement reception | Majority baseline, logistic regression, small MLP; fixed stratified split; macro-F1, recall and confusion matrix |
| 5 | Export Atlas results | Offline export with source-backed matches, compatible observed prices and actual reception output |
| 6 | GenAI comparison | Preserve original notebook; separate optimized notebook; explain changes and compare correctness/runtime on the same data/splits |
| 7 | Verify notebook delivery | Fresh Colab execution, dataset access, dependencies and explanatory comments |
| 8 | Finalize submission | Report at most three pages and slide deck; detailed report planning deferred |

The current raw/processed regression comparison changes both population and feature set. Preserve its saved results as exploratory evidence; do not present the difference as a controlled preprocessing improvement. Essential preparation (valid target, consistent currency and eligibility, numeric encoding) stays in both conditions. Test optional feature engineering on the same rows and split.

## Small, fixed method choices

**Reception:** Strong = at least 80% positive; Other = below 80%, for released games with at least 10 reviews. The current combined CSV has 988 Strong and 789 Other records under these rules. These are project labels, not official Steam rating categories. No target for missing/too-few reviews. Predictor inputs are genre/category indicators only; no price, reviews, playtime, helpful votes or developer-history features. Use fixed modest settings rather than a large parameter search.

**Retrieval:** concatenate clean description, genres and supported category text; TF-IDF and cosine similarity; top five released matches, excluding the query AppID when querying a historical game. No embedding models, additional neural network or learned ranking. Proposed price never selects matches.

**Pricing:** keep the existing retrospective experiment. It predicts observed `final_price` with post-release engagement and cannot be presented as a pre-launch estimate. Client price positioning uses median/quartiles of comparable observed USD prices instead. Match free/paid status; do not call observed base prices launch prices.

**Website:** one `index.html`, one assessment walkthrough, offline results. Keep the form and navigation; no backend, accounts, database, uploads, live inference or additional pages. Unsupported feature names can remain description cues rather than pretend structured fields.

## Why no additional advanced classifier?

The supplied guideline's rule 5(a) lists random forest as an advanced regression option, alongside required linear and MLP baselines. Rule 5(d) permits the comparison requirement to be covered by one step of a multi-step project. We choose pricing as that step. Reception is a smaller supporting comparison, so another advanced architecture is outside this plan. See [guideline scope mapping](course-requirements.md).

## Explicitly outside scope

Revenue forecasting, owner tiers, risk classification, lifecycle networks, cross-store integration, extra datasets, embeddings, a pre-launch regression rewrite and live model serving. They are not required backlog items.

The original 13-page sample report is a reference only. Current report ceiling: three pages. No detailed report refactor is included here.

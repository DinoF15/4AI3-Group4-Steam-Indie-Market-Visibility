# Project Atlas: reduced test scenario

## Purpose

Show one complete consultancy assessment without building a live prediction service. The form and assessment stay in `website/index.html`. All current comparison titles and scores are sample data; replace them with one verified offline export when the supporting methods are complete.

This scenario follows [the current plan](project-progress.md), not the broader original brainstorm. Data is already restored and Pages is deployed. No embeddings, new data sources, extra advanced classifier, revenue model or backend is needed.

## Client input

Northline Games is a fictional four-person studio preparing its first release, six months from launch.

| Field | Atlas input |
| --- | --- |
| Description | Up to four players explore procedural planets, collect resources, build a shared base and defend it. Short expeditions feed into persistent progression. |
| Genre | Co-op survival / crafting |
| Features | Online co-op, solo play, procedural worlds, base building, controller support |
| Platform | PC / Steam |
| Proposed price | $29.99 USD |
| Status | Pre-release; no Early Access planned |
| Experience | First commercial release |

The client's question is: which products are useful references, where does the proposed price sit, and what reception do similar historical products suggest?

Only description, genres and supported categories enter retrieval. Reception uses genre/category indicators only. Studio, release timing and unsupported feature names remain context or description text, not extra engineered predictors.

## What the completed offline workflow does

1. Read the existing prepared game/review table; attach clean descriptions from raw JSON by AppID.
2. Use released, compatible paid games for Atlas comparisons. Represent description, genres and categories with TF-IDF; rank by cosine similarity and retain five useful matches if coverage supports them. Proposed price never selects the matches.
3. Look up compatible observed USD prices for those matches; calculate priced count, median and quartiles. Use observed base price consistently where available; no launch-price claim.
4. Fit/evaluate logistic regression and a small MLP against a majority baseline on released games with at least 10 reviews. Labels are Strong (80% positive or above) / Other (below 80%). Use a fixed stratified split and training-fitted genre/category encoding.
5. Apply the selected reception procedure to Atlas's supported categories. Export its category, matched AppIDs, price summaries, sources and limitations.
6. Put that verified export into the existing one-page walkthrough. Recommendations are a short human interpretation of the exported results, not another model.

The pricing regression notebook stays a separate retrospective study and the main course comparison. Its post-release engagement inputs are not available for Atlas and are not sent from the form. There is no pre-launch regression rewrite in this scope.

## Example matches

The following is the website fixture, not computed retrieval evidence:

| Sample title | Similarity | Shared features | Difference | USD base price | Positive reviews |
| --- | ---: | --- | --- | ---: | ---: |
| Frontier Camp | 0.91 | Co-op, survival, base building | Fixed world | 24.99 | 82% |
| Redshift Outpost | 0.88 | Procedural planets, co-op, crafting | Longer sessions | 29.99 | 78% |
| Timber Signal | 0.85 | Survival, crafting, solo/co-op | No planetary exploration | 19.99 | 88% |
| Dust Colony | 0.82 | Base defense, co-op, exploration | More combat-focused | 34.99 | 74% |
| Small Worlds Expedition | 0.79 | Short expeditions, procedural worlds | Less base building | 24.99 | 84% |

The fixture has 40 candidates and five displayed matches. Real results need actual AppIDs and source dates; do not promise 40 candidates or high similarity before examining coverage. Manually inspect Atlas and two contrasting concepts to assess relevance. Similarity is an index, not a probability of success.

## Example assessment

**Price:** lower quartile $24.99; median $24.99; upper quartile $29.99. These are linear-interpolated quartiles of the five displayed prices. Atlas sits at the upper quartile, $5.00 above the median. Changing to $19.99 moves below the central range; it does not imply a change in reception or sales.

**Comparable reception:** median 82% positive; three Strong games and two Other games.

**Sample classifier result:** Strong, with sample scores Other 0.40 / Strong 0.60. These scores are invented for the layout, not a trained result or a calibrated success probability. Real classification needs macro-F1, per-class recall and confusion-matrix evidence against the majority baseline. The historical cohort currently has 988 Strong / 789 Other records under the chosen released/minimum-10 rules.

**Consultant handoff:** investigate $24.99 and $29.99 with players; explain the short expedition loop and shared-base progression; test co-op stability and onboarding; inspect the comparison titles manually. These are suggestions, not measured causal effects. No revenue, ownership or risk score is generated.

## Website walkthrough

1. Open the homepage; Atlas is prefilled. Use Load Project Atlas to reset it.
2. Select Generate assessment.
3. Read Overview, then click a comparable title for shared features and differences.
4. Open Pricing and try the three preset prices.
5. Open Reception: distinguish the comparable review median from the sample binary classifier output.
6. Open Recommendations. The notes refer to the original Atlas brief.
7. Inspect Test data / JSON or use Edit project to return to the form.

The current website carries the same fixed Atlas results for custom concepts and labels that case. The final demo only needs one verified Atlas export, not arbitrary-input inference. Do not expand this into a service to make the form work for every possible game.

## Minimum checks

| Check | Expected behaviour |
| --- | --- |
| Atlas export | Real AppIDs and source-backed prices; evaluated reception procedure |
| Change proposed price | Same matches; price position changes; no invented reception effect |
| Historical query AppID | Exclude self from retrieval results |
| Too few useful matches/prices | Show missing coverage, not fabricated matches/statistics |
| Free game | Separate compatible cohort or state unsupported for the paid Atlas workflow |
| Missing/fewer than 10 reviews | No reception training label; may remain usable for retrieval |
| Blank required field / negative price | Form validation |
| Custom concept on sample website | Clearly retain Atlas sample status; no claim of new inference |
| Keyboard/narrow screen | Form, navigation, match details and price control usable |
| Final regression comparison | Shared held-out AppIDs and training-fitted transforms |
| Preprocessing pair | Random forest only; same cohort/target/split in both conditions |

## Finish line

A reproducible pricing comparison and preprocessing pair, one small supporting reception comparison, relevant TF-IDF matches and one verified Atlas walkthrough. Preserve original/optimized notebooks for the GenAI comparison and verify fresh Colab execution. Finish the report and slides afterwards; the report ceiling is three pages.

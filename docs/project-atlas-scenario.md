# Project Atlas: complete test scenario

## What this is

This is the target experience for GameAudit, written so the team can agree on the end picture before connecting models. The studio, comparison titles, counts, scores and recommendations below are fictional demonstration fixtures. None are experimental findings. The existing notebooks remain the source of actual project evidence.

Open `website/index.html` for the client-facing walkthrough. It contains a prefilled user form and the full assessment on one page. JSON is available below the report for inspection; model results are fictional and no inference runs.

## Is this doable?

Yes, as an academic prototype with three core outputs: comparable games, price positioning and reception classification. Data exploration and three pricing experiments already exist. The remaining effort is chiefly reproducible data preparation, retrieval, classification, evaluation and presentation. A static GitHub Pages site is sufficient for the walkthrough; an arbitrary-input model service is a separate integration task.

The largest uncertainty is the usable data, not the form. Raw and processed files must be restored. The released sample may not contain enough co-op survival games or accessible description embeddings. Inspect coverage before promising a particular cohort size. Start with metadata/text matching if embeddings are unavailable. If retrieval is weak, show the limitation rather than unrelated titles.

For reception, compare a majority-class baseline, logistic regression and an MLP; a random forest can be another comparator if useful. Use held-out evidence to decide what works. Retrieval need not be a separately trained neural network. Check the actual course rubric before deciding whether this model set satisfies its architecture requirements; the sample report does not establish them.

Pre-launch use requires features a studio can provide. Existing pricing experiments include post-release engagement and predict current prices; they remain retrospective evidence until revised. Snapshot-based reception labels describe observed historical reception at differing game ages, not first-month reception. Even metadata in a current snapshot may have changed after launch, which limits claims of genuine pre-launch validation.

Keep commercial tiers, revenue estimates, an overall risk classifier, cross-store integration and lifecycle forecasts as future work. They require targets or time series that the current project has not established. GenAI optimization and report/deck preparation still need their own evidence and completion time. No deadline or guaranteed performance is assumed here.

## 1. The client meeting

A fictional four-person independent studio, Northline Games, approaches GameAudit six months before launch. It has a playable prototype but no previous commercial releases. It needs to explain its proposed price and market position before committing to its store page and marketing plan.

The client asks:

> Which historical games are closest to ours, how does $29.99 compare with those games, and what can their reception tell us about our positioning?

The assessment supports those decisions. There is no sales target, revenue prediction or promise of success.

## 2. Intake

| Field | Project Atlas input |
| --- | --- |
| Studio | Northline Games; four people; first commercial release |
| Project | Project Atlas |
| Description | A co-operative survival and crafting game where up to four players explore procedurally generated planets, gather resources, build a shared base and defend it against hostile creatures. Solo play is supported. Short expeditions feed into persistent base progression. |
| Genre | Co-op survival / crafting |
| Features | Online co-op, single-player, procedural worlds, base building, controller support |
| Platform | PC / Steam |
| Proposed price | $29.99 USD |
| Status | Pre-release; six months until launch |
| Early Access | Not planned |
| Differentiation claim | Short expedition sessions with persistent shared-base progression |
| Missing information | No client reviews, player counts, sales or publisher track record |

The current form captures the core fields. Studio size, detailed player count and differentiation are narrative context for this walkthrough; they are not automatically model features.

## 3. What happens after submission

1. Validate name, description, genre and a nonnegative USD price. Optional fields can remain unknown. A $0 input follows a separate free-game path rather than being compared silently with paid games.
2. Search the eligible historical catalog by description, genres and features. Exclude unreleased titles from historical outcome comparisons. Retain AppID, source snapshot and the reasons for each match.
3. Rank candidates and show the closest relevant games. Similarity describes a matching method, not a probability. Do not use the proposed price to select the core comparable set when investigating price positioning; otherwise the range could simply mirror the input.
4. Calculate price summaries only for comparable titles with compatible USD prices. Keep base prices separate from discounted prices and record the observation date. Use the term launch price only if actual launch-price history exists.
5. Run the selected reception classifier using eligible product features. Show its label with a plain-language interpretation and link to held-out evaluation. Client review statistics are never required for a pre-release request.
6. Assemble an assessment with match evidence, pricing context, reception context, limitations and recommended next checks. Insufficient evidence produces an explicit partial result.

## 4. Example output: historical market

**All numbers and titles in the rest of this example are fictional.** In this fixture, 40 historical candidates pass the broad genre/features screen. Five are selected as the nearest comparables. The eventual implementation may return fewer or more, depending on coverage.

| Fictional comparable | Similarity index | Shared features | Important difference | Example base price (USD) | Positive reviews |
| --- | ---: | --- | --- | ---: | ---: |
| Frontier Camp | 0.91 | Co-op, survival, base building | Fixed world | 24.99 | 82% |
| Redshift Outpost | 0.88 | Procedural planets, co-op, crafting | Longer sessions | 29.99 | 78% |
| Timber Signal | 0.85 | Survival, crafting, solo/co-op | No planetary exploration | 19.99 | 88% |
| Dust Colony | 0.82 | Base defense, co-op, exploration | More combat-focused | 34.99 | 74% |
| Small Worlds Expedition | 0.79 | Short expeditions, procedural worlds | Less base building | 24.99 | 84% |

The page must keep differences visible: games can be useful references without being interchangeable. Real records will need AppIDs and source dates. These fictional rows deliberately have neither.

## 5. Example output: price positioning

For the five displayed prices, sorted values are $19.99, $24.99, $24.99, $29.99 and $34.99. Using linear-interpolated quartiles:

| Measure | Fictional result |
| --- | ---: |
| Valid priced comparables | 5 |
| Lower quartile | $24.99 |
| Median | $24.99 |
| Upper quartile | $29.99 |
| Client price | $29.99 |
| Difference from median | +$5.00 / approximately 20% |

Client interpretation: the proposed price is at the upper edge of the central comparable range. It is plausible to investigate, but the studio needs to explain the value of the co-op and persistent-base experience. The range is a distribution of historical comparable prices, not a prediction interval or an optimal-price estimate. The price panel summarizes the five displayed games, not all 40 candidates.

Do not multiply this price by reviews to invent revenue. Do not treat a price change in the form as proof that reception would improve. If a pricing model is eventually added, present its separately evaluated estimate alongside this distribution with an honest explanation of what price it predicts.

## 6. Example output: reception

Proposed project-specific categories, pending inspection of real class counts:

| Category | Historical positive-review ratio |
| --- | --- |
| Lower | Below 40% |
| Mixed | 40% to below 80% |
| Strong | 80% and above |

These are our simplified categories, not Steam's official review labels. A minimum of 10 lifetime reviews follows the exploration notebook's current rule; test whether higher thresholds materially change the results. Games with no reviews or too few reviews have an unavailable target rather than a negative label. If class sizes cannot support three-way classification, revisit the target and document why.

In the fixture, the displayed comparables have a median positive-review ratio of 82%; three fall in Strong and two in Mixed. This descriptive cohort statistic is separate from the classifier.

**Illustrative model output: Strong reception.** Illustrative class scores: Lower 0.12; Mixed 0.28; Strong 0.60. These are invented display examples, not trained predictions, evaluated accuracy, calibrated probabilities or a 60% chance of commercial success. Do not show them as real results in the report.

Client interpretation: in the completed system, this category would express the model's learned association between product features and historical review categories. It cannot inspect an unfinished game's quality, bugs, onboarding or server stability. The evaluation panel must eventually provide actual class counts, macro-F1, per-class recall, confusion matrix and comparison against a majority baseline. No scores are filled in until measured.

## 7. Example output: market context and actions

For the five fictional comparables, all five support co-op and base prices span $19.99-$34.99. Report the denominator; this does not establish that co-op causes better performance or that the entire genre is saturated. The differentiation claim needs a manual reading of the matches; it is not a trained novelty score.

The consultant's example handoff:

> Atlas sits in the co-op survival/crafting space. Its $29.99 proposal is at the upper quartile of this five-game reference set. Keep $24.99 and $29.99 as prices to investigate with players. Make the short-session expedition loop and shared-base progression clear in the store description. Test co-op stability and onboarding before launch. The example reception category is Strong, but final advice must use evaluated model output and relevant real comparables. There is no revenue estimate in this assessment.

The suggested checks are human analysis of the fictional brief, not experimentally proven effects. In a real assessment, attach sources and make clear which observations come from models and which come from the consultant.

## 8. Team demo script

1. Open `website/index.html`. Project Atlas is prefilled; **Load Project Atlas** restores it.
2. Walk through the description, price and features, then select **Generate example assessment**.
3. Read the Overview, then open Comparable games and click a title to see the matching features and differences.
4. Open Pricing, try $19.99, $24.99 and $29.99, and compare the positions against the same reference set.
5. Open Reception. Distinguish the comparable median from the supplied example classifier scores.
6. Open Recommendations for the final handoff. These notes remain specific to the fictional original Atlas brief.
7. Inspect Test data / JSON below the report, then use Edit project to return to the form.
8. Explain the Markdown system diagram and which model/data pieces remain to be built. Replace fixture results with verified exports when available.

## 9. Acceptance checks for the eventual system

| Test | Expected behaviour |
| --- | --- |
| Atlas input | Ranked relevant games, matched reasons, sourced prices and evaluated reception output |
| Same game, price changed to $19.99 | Core comparable retrieval remains unchanged; price position recalculates. No causal claim about sales or reviews. |
| Same game without online co-op | Matching reflects the changed feature; no hard-coded Atlas result |
| Unrelated description | Relevant new set or insufficient matches; never reuse the fixture |
| Blank required field / negative price | Clear validation; no assessment |
| Free game | Dedicated free-game cohort or explicit unsupported case |
| Too few valid prices | Identify missing coverage and avoid claiming a reliable price range |
| Unknown developer | Handle unknown experience; do not invent previous releases |
| No reviews / fewer than threshold | No training label for that game; potentially usable for other tasks |
| Unreleased candidate | Excluded from historical outcome summaries |
| Recently released request | Identify that status; never mix an eventual post-launch model silently into pre-launch evaluation |
| Editing form after preview | Old preview disappears until resubmitted |
| Narrow screen / keyboard navigation | Intake, example link and report remain readable and usable |

## 10. Completion map

| Piece | Current | Needed to replace the example |
| --- | --- | --- |
| Intake | Editable JSON demo | Confirm final features supported by data |
| Data | Notebook code and saved outputs | Exact restored snapshot; reproducible exports |
| Retrieval | Defined flow; fictional example | Ranked real AppIDs; relevance evaluation |
| Price | Saved regression experiments | Verified cohort summary; corrected prediction framing |
| Reception | Review aggregation | Labels; saved splits; fitted models; held-out evaluation |
| Assessment | Complete fixed walkthrough | Actual result exports with sources and limitations |
| Website | Static project site files | GitHub Pages deployment; optional later model integration |
| Submission | Working report outline | Verified figures; original/optimized comparison; final report and deck |

The prototype is complete when the team can run the data workflow, substantiate each result, and walk through Atlas without presenting fixture values as measured evidence. For a course demonstration, offline-generated real assessments can be published on GitHub Pages without building a backend. Arbitrary new-input inference can follow if it is required and time permits.

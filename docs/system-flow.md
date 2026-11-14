# GameAudit system flow

The diagram describes the intended system. Data preparation and retrospective pricing experiments exist; reception, retrieval and model integration are planned. The website stays a single-page form-to-assessment demonstration.

```mermaid
flowchart TD
  subgraph Offline[Historical data and offline work]
    Source[Steam Dataset 2025<br/>Product records + review summaries]
    Reference[SteamDB<br/>Manual reference checks only]
    Clean[Existing preparation notebook<br/>Join by appid; validate games; deduplicate<br/>Parse description, genres, categories, prices and dates]
    Split[Separate task cohorts<br/>Save train / validation / test membership<br/>Fit learned preprocessing on training only]
    Source --> Clean --> Split
    Reference -. Source checks where permitted .-> Clean
    Split --> Index[Planned retrieval index<br/>Description + genre + supported features<br/>Text baseline; optional embeddings]
    Split --> Train[Planned reception training<br/>X: genre + supported product features<br/>Optional description representation<br/>y: review-ratio category; minimum review count]
    Train --> Model[Saved transforms + selected classifier<br/>Baseline / logistic regression / MLP comparison<br/>Held-out macro-F1, recall and confusion matrix]
    Split --> Records[Historical reference table<br/>AppID, USD price, source date<br/>Review ratio and features]
    Split --> Pricing[Existing pricing experiments<br/>X: genre/category, release metadata, free flag<br/>Review count, playtime and helpful votes<br/>y: current final_price]
    Pricing --> PriceEval[Linear / MLP / random forest<br/>Retrospective evaluation<br/>Pre-launch use needs revised inputs]
  end
  subgraph Request[Intended client assessment]
    Input[Client input<br/>Description, genre, supported feature selections<br/>Proposed price + project context]
    Encode[Validate and apply saved transforms<br/>No client reviews or engagement inputs]
    Input --> Encode
    Encode --> Search[Comparable retrieval<br/>Description + genre + features]
    Index --> Search
    Search --> Matches[Ranked AppIDs<br/>Similarity + shared features + differences]
    Encode --> Predict[Reception prediction<br/>Eligible product features only]
    Model --> Predict
    Predict --> Reception[Predicted category + class scores]
    Matches --> Summary[Look up matched historical records]
    Records --> Summary
    Summary --> Prices[USD price quartiles + priced count]
    Summary --> Context[Median historical reception<br/>Feature counts + cohort size]
    Input --> Proposed[Proposed USD price]
    Proposed --> Position[Price position against comparable range]
    Prices --> Position
    Matches --> Report[Assembled assessment<br/>Client brief, matches, pricing, reception<br/>Sources, coverage and evaluation limits]
    Position --> Report
    Reception --> Report
    Context --> Report
  end
  Report --> Export[Offline export of verified assessments]
  Export --> Pages[GitHub Pages / index.html<br/>Display results; no Python execution]
  Fixture[Current test JSON<br/>Input + fictional example_results] --> Pages
```

Proposed price does not select the core comparable set. It can enter reception classification only if a defensible equivalent historical price field is available. Name, studio experience, platform, release status and launch timing remain report context unless matching training variables exist. The current JSON demo renders supplied results and calculates simple summaries; the model path above is the intended implementation.

## Data and training

Steam Dataset 2025 supplies historical product records and review summaries. Join game and review records by `appid`, validate successful game records, deduplicate, parse descriptions and list fields, and keep source dates and price currencies. SteamDB is a reference for manual checks where permitted; no automated SteamDB training-data pipeline is implemented.

Prepare separate task datasets so missing prices do not automatically remove useful reception or similarity examples. Save train/validation/test membership before fitting imputation, encoding or feature selection. Use validation data for model selection and reserve test data for final evaluation. A description index is a retrieval artifact rather than a reception target.

| Component | Input variables | Target / fitting objective | Output |
| --- | --- | --- | --- |
| Comparable-game retrieval — planned | Clean description; genre labels; co-op, single-player, controller and other available feature indicators | Text/metadata similarity baseline; optional pretrained description embeddings if available | Ranked AppIDs, similarity indices, shared features and differences |
| Reception classifier — planned | Encoded genres and supported features; optional description representation; proposed price only if a defensible historical price equivalent exists | Project review category derived from `total_positive / total_reviews`, with minimum review threshold | Predicted review category and class scores; separate held-out evaluation |
| Comparable price summary — planned | Matched AppIDs and valid observed USD prices; client's proposed price | No training target; calculate quartiles on the priced cohort | Lower quartile, median, upper quartile, priced count and proposed-price position |
| Comparable market context — planned | Matched AppIDs, historical review ratios and available feature indicators | No classifier; descriptive cohort aggregation | Median reception, feature counts and cohort size |
| Existing pricing experiments | `is_free`, release year/month, game age, log review count, log sampled playtime, mean sampled helpful votes, genre/category indicators and list counts | Observed `final_price` | Linear/MLP/random-forest price estimates and saved evaluation results |

The existing pricing model is a separate retrospective experiment. Its engagement inputs do not exist for an unreleased client game. A pre-launch replacement needs a new allowed feature set and evaluation before it can feed a live assessment. The proposed price is always an input to price positioning, but is not the desired answer of a price predictor.

## Client request and website

The form collects project name, description, genre, planned price, feature selections, platform, studio experience, release status and optional months until launch. Project name identifies the report. Studio experience, release status, platform and launch timing are context/eligibility fields unless the training data supports equivalent variables; they are not automatically model inputs.

At assessment time, encode the description and product features using the saved training transforms. Use them to query the historical index and to run the selected reception model independently. The chosen comparables supply historical prices and review summaries for descriptive panels. Their review scores do not become the client's classifier inputs.

The assessment combines the intake, matches, price position, reception prediction, cohort context, source dates and evaluation limits. Review labels and review-derived target variables never enter the pre-launch classifier's predictor matrix. Missing information yields a partial result rather than fabricated values.

## Current hosting boundary

GitHub Pages serves static HTML, CSS, JavaScript and exported assessment files. It does not execute Python notebooks. Today the form leads to a complete fictional Atlas assessment on the same page. The simplest next demonstration is to run models offline and export verified real assessments. Arbitrary new-input inference would require an additional model-serving integration; none is implied by the diagram.

## Evaluation and GenAI optimization

Evaluate retrieval relevance, reception macro-F1/per-class recall/confusion matrix, and regression MAE/RMSE separately. Preserve original code, document GenAI changes, and compare original/optimized behaviour under the same splits and data. Publish measured evidence in the report and slides alongside the Atlas walkthrough.

# GameAudit: simplified system flow

The existing pricing study covers the main course model comparison. Retrieval and reception support a single offline Atlas assessment. The diagram is the intended flow; the website still uses sample results.

```mermaid
flowchart TD
  Data["Steam Dataset 2025<br/>Game JSON + review JSON"] --> Prep["Existing preparation notebook<br/>Join by AppID; clean genres, categories, prices, reviews"]
  Prep --> Price["Main course experiment<br/>Linear regression + MLP + random forest<br/>Target: observed final_price"]
  Price --> Pair["Random forest preprocessing comparison<br/>Same eligible games and held-out AppIDs<br/>Minimal preparation vs engineered features"]
  Pair --> Evidence["Regression evaluation<br/>MAE / RMSE / R-squared<br/>Original + GenAI-optimized Colab notebook"]
  Prep --> Catalog["Released-game catalog<br/>Description from raw JSON<br/>AppID, genres/categories, observed prices"]
  Catalog --> Search["TF-IDF + cosine similarity<br/>Description + genre/category text"]
  Prep --> Reception["Supporting reception training<br/>X: genre/category indicators only<br/>y: Strong at 80% positive; Other below<br/>Released; minimum 10 reviews"]
  Reception --> Compare["Majority baseline + logistic regression + small MLP<br/>Fixed stratified split; training-fitted encoders<br/>Macro-F1, recall and confusion matrix"]
  Concept["Atlas description + genre + supported features"] --> Search
  Concept --> Predict["Selected reception classifier<br/>Genre/category indicators only"]
  Compare --> Predict
  Search --> Matches["Five real comparable AppIDs<br/>Shared features and differences"]
  Matches --> Stats["Observed USD median + quartiles<br/>Historical reception summary"]
  Proposed["Proposed price: USD 29.99"] --> Position["Position against comparable prices"]
  Stats --> Position
  Predict --> Export["Offline Atlas result export<br/>Sources, coverage and limitations"]
  Matches --> Export
  Position --> Export
  Export --> Website["One index.html on GitHub Pages<br/>Form to assessment walkthrough<br/>No live model service"]
```

## Inputs by component

| Component | Inputs | Result |
| --- | --- | --- |
| Existing pricing study | Free flag; release metadata; genre/category indicators and counts; review count, sampled playtime/helpful votes | Retrospective observed-price estimates; three-model comparison |
| TF-IDF retrieval | Clean description + genre/category text; compatible free/paid status | Top five released AppIDs and cosine similarity |
| Reception | Genre/category indicators; historical positive-review ratio defines target only | Strong / Other category |
| Comparable price position | Matched AppIDs, compatible observed USD prices, proposed price | Priced count, median/quartiles and proposed-price position |
| Brief | Name, studio, platform, release status, months to launch | Report context, not additional model engineering |

No proposed price, client reviews, playtime or helpful votes enter reception. Proposed price does not select matches. Descriptions can be read from raw JSON without changing the existing processed CSV schema. Procedural worlds and base building may be text cues rather than structured Steam categories.

Reuse the prepared master table with task-specific eligibility masks. Save AppID split membership and fit learned preprocessing on training only. The retrieval catalog is separate from classifier evaluation; fitting the retrieval index does not justify fitting classifier transforms on its test set.

The current price regressors use post-release engagement; they stay a separate retrospective experiment. The website uses descriptive prices rather than a new regression prediction. `initial_price` is observed undiscounted price, `final_price` observed current/discounted price; neither automatically means launch price.

## Boundaries

SteamDB is an optional manual reference, not another data pipeline. No embeddings, advanced reception network, revenue/risk model, backend or arbitrary-input service is required. Offline exported assessments are enough for the demonstration. The website keeps its one-page form; the architecture stays in Markdown.

Data preparation and saved regression experiments exist. Supporting methods, controlled preprocessing evaluation, GenAI comparison and real Atlas exports remain to do. See [current plan](project-progress.md) and [guideline mapping](course-requirements.md).

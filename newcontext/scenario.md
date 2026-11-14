> Original brainstorming reference. The active, reduced scope is in [the current project plan](../docs/project-progress.md). Extra datasets, embeddings, five networks and commercial forecasting below are not implementation requirements.

The scenario
Imagine a small independent studio approaches your fictional consultancy six months before launch.

They provide:
PROJECT: "Project Atlas"

Genre:
Co-op survival / crafting

Planned Price:
$29.99 USD

Features:
- Online co-op
- Single-player
- Procedural worlds
- Base building
- Controller support

Platforms:
PC initially

Developer:
Small independent studio

Current status:
Pre-release

The question from the client is not:
"Will my game succeed?"

Instead:
"Where does our game fit in the current PC market, what products should we compare ourselves against, what price range appears reasonable, and what level of commercial performance has historically occurred among similar products?"

That is a very reasonable analytics problem.
The dataset stack
I would divide your datasets into Core, Support, and Optional.
Dataset	Role	What we use
Steam Dataset 2025	Core	Description, genre, categories, price, developer, publisher, reviews, embeddings
SteamSpy / Steam owner estimates	Core support	Estimated ownership, playtime, CCU
Steam Launch Lever Panel 2026	Commercial training support	Estimated launch revenue and launch characteristics
IGDB	Enrichment	Platforms, cross-platform release history, franchises
VGChartz/Metacritic dataset	Optional validation	Historical cross-platform sales + critic/user scores


You absolutely do not need to use everything.

For your course project, I would probably use the first three, with IGDB being optional.
1. Steam Dataset 2025 — foundation
This becomes your primary product-information dataset.

It includes:
- Steam AppID
- game name
- release date
- price
- developer
- publisher
- genres
- categories
- descriptions
- Metacritic score
- reviews
- review sentiment
- player playtime
- description embeddings
- review embeddings
The project even includes prepared analytical structures for things such as price, review count, review score, developer counts and DLC counts. GitHub

And critically for us, the descriptions already have BGE-M3 1024-dimensional embeddings, allowing semantic similarity between games. GitHub

That immediately gives us one advanced network/problem:
Find products that are conceptually similar, not merely products sharing the same genre label.

For example:
INPUT DESCRIPTION

"Co-operative survival game where players explore
procedurally generated planets, construct bases and
fight hostile creatures."

                ↓

         Semantic comparison

                ↓

Closest historical products

That becomes the beginning of the consultancy analysis.
2. SteamSpy — commercial-performance proxy
Steam itself doesn't expose unit sales publicly.

SteamSpy is useful because it provides estimated owner ranges, alongside things such as playtime and concurrent users.

Its app-level data can include:
- estimated owner range
- average playtime
- median playtime
- concurrent users
- positive/negative reviews
- current price
- original price
- discounts
- tags
- genres
Importantly, the owner value is an estimate expressed as a range, rather than audited sales data. GitHub

So:
Steam Game

Reviews:         15,320
Price:           $24.99
Owners:          500,000 – 1,000,000
Avg playtime:    32 hours
Positive:        87%

Now we have an approximate commercial-success target.

Because both Steam datasets use AppID, the join is relatively straightforward:
Steam Dataset 2025
appid = 12345

        +

SteamSpy
appid = 12345

        ↓

Combined Game Record

That's great for students because you don't need to invent complicated fuzzy matching just to build your training set.
3. Steam Launch Lever Panel — particularly interesting for your project
I found a newer open dataset that could be useful as a supplementary training/validation source.

The Steam Launch Lever Panel 2026 contains approximately 10,400 Steam launches and derives estimated week-one commercial performance using public Steam/SteamSpy signals. It includes factors such as demos, multiplayer and localization. GitHub

Its revenue estimates are explicitly estimates rather than reported financial results. The authors identify several limitations, including SteamSpy ranges, Boxleiter-derived ownership estimates, survivorship bias and compounded estimation error. GitHub

That limitation actually helps your academic report.

You can say:
Because Steam does not publicly report unit sales or revenue, commercial performance represents an estimated target variable and results are presented as ranges rather than audited revenue predictions.

That is much stronger than pretending your Y-value is perfect.
4. IGDB — useful enrichment, not essential
IGDB can help normalize things outside Steam.

Its game model includes:
- release dates
- platforms
- franchises
- genres
- game modes
- ratings
- involved companies
- similar games
- themes
and its release-date endpoint associates games with particular platforms and regions. IGDB API Docs

So eventually you can add:
Steam:
PC

IGDB:
PC
PlayStation 5
Xbox Series
Nintendo Switch

That means you could investigate whether:
Games with successful multi-platform expansion differ from PC-only titles.

But I would classify that as a stretch goal, not core scope.
5. VGChartz / Metacritic — optional historical sanity check
There are established Kaggle datasets combining game sales and ratings.

One contains:
- platform
- release year
- genre
- publisher
- North American sales
- European sales
- Japanese sales
- other sales
- global sales
- critic scores
- user scores
- developer
with roughly 6,900 complete records. Kaggle

I would not merge this directly into your Steam model because the underlying market and sales methodologies differ.

But it could provide a useful secondary question:
Do some of the relationships observed within Steam also appear historically in the broader gaming market?

That's much more academically sensible.
The actual student dataset
After cleaning and joining, I would reduce everything into one manageable training table.

Something like:
game_id
name

# PRODUCT
genre
tags
multiplayer
coop
singleplayer
early_access
controller_support

# STUDIO
developer
publisher
developer_previous_games

# PRICE
launch_price
current_price

# MARKET RECEPTION
positive_reviews
negative_reviews
review_ratio
total_reviews
metacritic

# ENGAGEMENT
estimated_owners_min
estimated_owners_max
average_playtime
median_playtime

# TEXT
description_embedding

# COMMERCIAL TARGETS
estimated_owner_band
estimated_revenue_band
commercial_performance_class

You definitely don't need all 239,000 applications.

A reasonable student experiment might reduce this to:
Paid games only
+
Valid release date
+
Valid price
+
Minimum review threshold
+
Valid genre/description
+
Commercial estimate available

≈ perhaps 10,000–40,000 useful games

That is much more manageable.
What are we actually trying to predict?
I would not make exact revenue the primary objective.

That's where this project could become unnecessarily weak.

Instead, create several outputs.
Output 1 — Comparable games
Input:
Game description
Genres
Tags
Features

Output:
Top 10 comparable historical products

For example:
Comparable                    Similarity

Game A                            0.91
Game B                            0.88
Game C                            0.84
Game D                            0.82
Game E                            0.79

This is probably your strongest feature because of the existing embeddings.
Output 2 — Price positioning
Instead of:
"$27.41 is the correct price."

Output:
COMPARABLE PRICE DISTRIBUTION

Lower quartile     $19.99
Median             $24.99
Upper quartile     $34.99

Client target      $29.99

And therefore:
The proposed $29.99 launch price lies within the central historical range of comparable products.

Very defensible.
Output 3 — Commercial performance class
Instead of predicting exact dollars, classify games:
LOW COMMERCIAL PERFORMANCE

MODERATE COMMERCIAL PERFORMANCE

HIGH COMMERCIAL PERFORMANCE

Or potentially 4–5 bands.

For example:
Estimated ownership class

Tier 1       < 10,000
Tier 2       10,000 – 50,000
Tier 3       50,000 – 200,000
Tier 4       200,000 – 1M
Tier 5       > 1M

Now you have a simple neural classification problem.

That's far easier to train and explain than predicting $2,374,892.37.
Output 4 — Commercial range
You can still provide estimated revenue, but treat it as secondary.

For example:
Estimated launch scenario

LOW
$120k – $300k

BASELINE
$300k – $850k

HIGH
$850k – $2.0M

And label it clearly:
Based on estimated ownership and historical pricing among comparable games.

Not:
Your game will earn $850k.

Huge distinction.
Output 5 — market-risk profile
This is where your consultancy starts becoming interesting.

Example:
MARKET POSITION

Genre saturation                 HIGH
Comparable product count         126
Median review score              81%
Median launch price              $24.99
Multiplayer prevalence           67%

PRODUCT DIFFERENTIATION          MODERATE
PRICE POSITION                   UPPER-MIDDLE
PUBLISHER EXPERIENCE             LOW
PLATFORM COVERAGE                LOW

Then your model might classify:
Overall historical risk profile

LOW
MODERATE   ←
HIGH

The word historical matters.

You're saying:
Similar historical products exhibited this risk profile.

Not:
Your business is objectively risky.

Your five neural networks
This now aligns quite nicely with the neural-network requirement you were working around earlier.

I'd do three fairly standard models and two somewhat more advanced models.
Model	Task	Complexity
NN1	Commercial-performance classification	Basic MLP
NN2	Price-band prediction	Basic MLP
NN3	Market-risk classification	Basic MLP
NN4	Comparable-game similarity	Embedding network
NN5	Post-launch performance trajectory	LSTM/GRU


You probably don't need five completely independent datasets.

They can share the master dataset.
NN1 — Commercial Performance
Input:
genre
price
publisher history
developer history
features
review metrics
release year

Output:
Commercial Tier 1–5

Simple classification.
NN2 — Pricing model
Input:
genre
features
developer
comparable products
release year
market competition

Output:
$0–10
$10–20
$20–30
$30–40
$40+

Again: classification rather than trying to predict something like $27.32.
NN3 — Market risk
Inputs could include:
market saturation
publisher experience
developer history
pricing deviation
genre
review characteristics of comparables

Output:
LOW
MEDIUM
HIGH

You'd have to be careful how you construct the target here. It should come from a measurable historical definition rather than manually declaring games "risky."

For example:
historical underperformance =
low estimated ownership
relative to comparable genre/price cohort

Then the label has an actual basis.
NN4 — Comparable product network
This is where your project becomes more interesting technically.

You already have semantic embeddings from the Steam dataset. GitHub

You could use them as the basis for:
Game description
        ↓
Embedding
        ↓
Similarity space

        Game B
      ↗
Game A → Game C
      ↘
        Game D

And identify the most similar historical products.

This is considerably more impressive than just:
model.fit(X, y)


while still being achievable for 4th-year students.
NN5 — Lifecycle model
I'd make this your stretch/advanced network.

Question:
Given early commercial signals, what might the game's performance trajectory look like?

Something like:
Launch
 │
 ├── Month 1
 │
 ├── Month 2
 │
 ├── Month 3
 │
 └── Month 6

An LSTM or GRU could consume temporal observations.

But there's an important limitation:

The Steam 2025 dataset is mostly a snapshot rather than complete historical time-series data.

So if obtaining good temporal observations becomes difficult, I would drop the LSTM rather than fabricate a reason for using one.

A good 4th-year project with four defensible networks is better than five networks where one has no proper data.
What the final application looks like
I'd make it look like an actual consulting intake tool.
Step 1 — Studio submits concept
PROJECT ASSESSMENT

Project Name
Project Atlas

Description
[________________________________]

Genre
[ Survival ▼ ]

Planned Price
[ $29.99 ]

Multiplayer
[x]

Co-op
[x]

Early Access
[ ]

Developer
[ New Independent Studio ]

Step 2 — system finds the market
MARKET ANALYSIS

Historical games evaluated       18,420

Relevant market cohort              412

High-similarity comparables          37

Then:
TOP COMPARABLES

Game A
Similarity: 91%

Game B
Similarity: 88%

Game C
Similarity: 85%

Game D
Similarity: 81%

Step 3 — commercial positioning
PRICE POSITIONING

Comparable Median              $24.99
Comparable Range         $19.99–34.99

Proposed Price                 $29.99

Position:
Upper-middle of comparable market

Step 4 — performance scenario
COMMERCIAL SCENARIO

Historical performance tier:

Low                 19%
Moderate            48%
High                27%
Exceptional          6%

Or more appropriately for a classifier:
Model classification:

MODERATE COMMERCIAL PERFORMANCE

Confidence:
0.68

You should not interpret that 0.68 as a literal 68% chance of commercial success unless you've calibrated it appropriately.
Step 5 — consultancy output
The client ultimately receives something like:
PROJECT ATLAS

MARKET POSITION
Co-op Survival / Crafting

COMPARABLE GAMES
37 high-similarity products identified

PRICE POSITION
$24.99–$34.99 historical core range

PROPOSED PRICE
$29.99

COMMERCIAL PERFORMANCE
Moderate historical performance class

MARKET SATURATION
High

DEVELOPER EXPERIENCE
Limited

PRODUCT DIFFERENTIATION
Moderate

PRIMARY OBSERVATIONS

+ Planned price aligns with comparable products
+ Co-op functionality appears frequently in stronger comparables
+ Comparable products show strong player engagement

- Genre is highly populated
- Developer lacks historical launch performance
- PC-only release reduces initial platform reach

MODEL CONFIDENCE
Moderate

That's a believable consultancy deliverable.
What your professor sees
This is where I think the project becomes much stronger.

It isn't just:
We trained neural networks on Steam games.

Instead:
We developed a prototype decision-support platform for independent game studios. The system integrates large-scale Steam product data with estimated ownership and commercial-performance information to identify comparable games and evaluate pricing, commercial positioning, and market risk.

Then there are clear research questions:

RQ1: Can product metadata predict a game's historical commercial-performance category?

RQ2: Can semantic representations identify meaningful comparable products beyond traditional genre classifications?

RQ3: How accurately can neural networks identify historically appropriate price ranges?

RQ4: How much do developer, publisher, genre, pricing and player reception contribute to commercial-performance estimates?

That's absolutely appropriate for a senior undergraduate project.
What I would actually build
Keep Steam as the universe for version 1.

Don't try to integrate Epic + Xbox + PlayStation + Nintendo + itch.io immediately. That will become a data-engineering project instead of a neural-network project.

I'd define the MVP as:
Steam Dataset 2025
        +
SteamSpy
        +
Steam Launch Commercial Dataset
        ↓
Clean Master Dataset
        ↓
10k–40k paid games
        ↓
3 Basic Neural Networks
        +
1 Embedding/Similarity Model
        ↓
Consultancy Dashboard

Then list:
IGDB integration
Cross-store comparisons
LSTM lifecycle forecasting
Console opportunity analysis

as future work.

That scope is important for you as 4th-year students: there is enough here to demonstrate data engineering, feature engineering, neural networks, embeddings, evaluation, explainability and a usable application without trying to recreate a professional market-research firm in one semester.
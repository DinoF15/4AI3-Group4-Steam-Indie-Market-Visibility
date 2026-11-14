# Guideline mapping for the reduced technical scope

Source: the user-supplied `ProjectGuideLine_4AI3-1.pdf` (retained locally; not published in this repository). The following distinguishes course requirements from our implementation decisions. Report formatting/planning is deferred at the user's request, except the three-page cap.

| Course requirement | Reduced project decision | Remaining action |
| --- | --- | --- |
| Real-world problem and real data (rules 1-2) | Steam game assessment; restored historical Steam snapshots | Replace website fixtures with real result exports |
| Python implementation with meaningful student contribution; cite borrowed code and understand it (rule 4) | Existing notebooks plus supporting retrieval/reception; record all sources and assistance | Review and explain every submitted component |
| Regression comparison: linear + MLP + advanced method; random forest explicitly listed (5a) | Reuse the existing three-regressor study | Rerun with consistent evaluation and training-only fitted preprocessing |
| Multi-step projects need the required comparison for only one step (5d) | Pricing is the main rubric comparison; reception is supporting | No extra advanced classification architecture planned |
| With/without preprocessing; only advanced model needs this pair (3, 5e) | Random forest only, same eligible games/targets/split | Replace the current confounded comparison with a controlled one |
| Optimize prepared code with GenAI and explain changes in program; submit original and optimized (6) | One bounded optimization pass on a coherent existing notebook | Preserve actual original; separate optimized version; compare correctness/runtime; disclose assistance |
| Code in `.ipynb`, runnable on Colab, comprehensive comments, data included or linked (delivery) | Keep submission notebook-based; scripts are local helpers | Verify clean Colab runs and accessible data |
| Report maximum three pages (p.4) | Retain this cap | No detailed report work in this refactor |

Other report/presentation requirements remain in the source guideline for the submission stage; they have not been removed. The existing MainReport is not the course template. The website is a demonstration aid, not a requirement to deploy a live model service. The guideline does not require five neural networks.

Preserving code history is not evidence of an optimization result. Record the actual original/optimized sequence and do not describe assistant-authored changes as unaided student work. Model scores and runtime improvements must be measured rather than filled from the sample website.

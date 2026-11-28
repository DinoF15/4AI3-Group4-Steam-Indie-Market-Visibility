"use strict";

function createAssessment(model) {
  const vocabulary = new Map(model.terms.map((term, index) => [term, index]));
  const stopWords = new Set(model.stopWords);
  return function assess(description, genres, categories) {
    const text = [description, ...genres, ...categories].join(" ").toLowerCase().replace(/<[^>]+>/g, " ");
    const words = (text.match(/[\p{L}\p{N}_]{2,}/gu) || []).filter(word => !stopWords.has(word));
    const terms = words.concat(words.slice(1).map((word, i) => words[i] + " " + word));
    const vector = new Map();
    for (const term of terms) {
      const i = vocabulary.get(term);
      if (i !== undefined) vector.set(i, (vector.get(i) || 0) + model.idf[i]);
    }
    const norm = Math.hypot(...vector.values());
    const matches = [];
    if (norm) {
      model.games.forEach(([appid, name, price], i) => {
        let dot = 0;
        for (let j = model.offsets[i]; j < model.offsets[i + 1]; j++) {
          dot += (vector.get(model.indices[j]) || 0) * model.weights[j];
        }
        if (dot > 0) matches.push({appid, name, price, similarity: dot / norm});
      });
    }
    matches.sort((a, b) => b.similarity - a.similarity);
    let logit = model.intercept;
    model.genres.forEach((tag, i) => { if (genres.includes(tag)) logit += model.coefficients[i]; });
    model.categories.forEach((tag, i) => {
      if (categories.includes(tag)) logit += model.coefficients[model.genres.length + i];
    });
    return {matches: matches.slice(0, 5), strong: 1 / (1 + Math.exp(-logit))};
  };
}

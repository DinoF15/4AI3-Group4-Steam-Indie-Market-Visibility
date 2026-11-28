"use strict";

const element = id => document.getElementById(id);
const money = value => value.toLocaleString("en-US", {style: "currency", currency: "USD"});
const selected = id => Array.from(element(id).querySelectorAll("input:checked"), input => input.value);

function render(assessment) {
  const rows = element("matches");
  rows.replaceChildren();
  for (const game of assessment.matches) {
    const row = rows.insertRow();
    const link = document.createElement("a");
    link.href = "https://store.steampowered.com/app/" + game.appid + "/";
    link.textContent = game.name;
    row.insertCell().append(link);
    row.insertCell().textContent = game.similarity.toFixed(3);
    row.insertCell().textContent = game.price === null ? "Unavailable" : money(game.price);
  }
  const prices = assessment.matches.map(game => game.price).filter(price => price !== null).sort((a,b) => a-b);
  const quantile = q => {
    const position = q * (prices.length - 1);
    const lower = Math.floor(position);
    return prices[lower] + (prices[Math.ceil(position)] - prices[lower]) * (position - lower);
  };
  element("pricing").textContent = prices.length
    ? "For " + prices.length + " priced matches, the median is " + money(quantile(.5)) +
      " and the middle half spans " + money(quantile(.25)) + " to " + money(quantile(.75)) +
      ". Your proposed price is " + money(element("price").valueAsNumber) + "."
    : "No comparable USD prices are available for this query.";
  element("prediction").textContent = (assessment.strong > .5 ? "Strong" : "Other") +
    " · Model score for Strong: " + assessment.strong.toFixed(4) + ".";
  element("results").hidden = false;
  element("status").textContent = assessment.matches.length + " matches found.";
}

async function start() {
  const response = await fetch("model.json");
  if (!response.ok) throw new Error("Model download failed");
  const model = await response.json();
  const assess = createAssessment(model);
  element("description").value = model.atlas.description;
  element("price").value = model.atlas.price;
  for (const group of ["genres", "categories"]) {
    for (const value of model[group]) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = value;
      input.checked = model.atlas[group].includes(value);
      label.append(input, " " + value);
      element(group).append(label);
    }
  }
  function evaluate() {
    const decoder = document.createElement("textarea");
    decoder.innerHTML = element("description").value.replace(/</g, "&lt;");
    render(assess(decoder.value, selected("genres"), selected("categories")));
  }
  element("concept").addEventListener("input", () => {
    element("results").hidden = true;
    element("status").textContent = "Assess your edited concept to update the results.";
  });
  element("concept").addEventListener("submit", event => { event.preventDefault(); evaluate(); });
  element("run").disabled = false;
  evaluate();
}
start().catch(() => { element("status").textContent = "Could not load the model. Reload this page to try again."; });

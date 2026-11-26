const CHECKOUT_URL = "https://wangster517.gumroad.com/l/kitiww";

const form = document.querySelector("#audit-form");
const results = document.querySelector("#results");
const checkoutLink = document.querySelector("#checkout-link");

checkoutLink.addEventListener("click", (event) => {
  if (!CHECKOUT_URL) {
    event.preventDefault();
    alert("Checkout is being set up. Please add your Gumroad product URL in app.js before sharing this page.");
  }
});

function addItem(list, text) {
  const item = document.createElement("li");
  item.textContent = text;
  list.appendChild(item);
}

function hasAny(text, terms) {
  return terms.some((term) => text.includes(term));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.querySelector("#title").value.trim();
  const description = document.querySelector("#description").value.trim();
  const text = `${title} ${description}`.toLowerCase();
  const strengths = [];
  const gaps = [];
  let score = 35;

  if (title.length >= 28) { score += 10; strengths.push("Your title gives a buyer more than a generic product name."); }
  else gaps.push("The title is short. Add the product type plus a concrete differentiator or intended use.");

  if (description.length >= 350) { score += 10; strengths.push("There is enough detail for a buyer to begin evaluating the product."); }
  else gaps.push("The description is thin. Buyers still need practical details before they can decide.");

  if (hasAny(text, ["size", "dimension", "inch", "cm", "oz", "ml", "fit"])) { score += 10; strengths.push("You include a measurable size, fit, or capacity detail."); }
  else gaps.push("Add dimensions, sizing, or capacity. Do not make buyers estimate from photos.");

  if (hasAny(text, ["material", "made of", "cotton", "wood", "steel", "leather", "ceramic", "ingredient"])) { score += 10; strengths.push("The listing says what the product is made from."); }
  else gaps.push("State the materials or ingredients clearly, especially for handmade products.");

  if (hasAny(text, ["shipping", "dispatch", "ships", "delivery", "processing"])) { score += 10; strengths.push("You set at least one expectation about fulfillment."); }
  else gaps.push("Tell buyers when the item ships or how long it takes to make. Uncertainty causes drop-off.");

  if (hasAny(text, ["gift", "occasion", "perfect for", "use it", "ideal for"])) { score += 5; strengths.push("The listing gives a buyer a reason or occasion to choose it."); }
  else gaps.push("Show a real use, recipient, or occasion so buyers can picture owning it.");

  score = Math.min(score, 100);
  const strengthsList = document.querySelector("#strengths");
  const gapsList = document.querySelector("#gaps");
  strengthsList.replaceChildren(); gapsList.replaceChildren();
  (strengths.length ? strengths : ["You have a starting point. The full audit can turn it into buyer-ready copy."]).forEach((item) => addItem(strengthsList, item));
  gaps.slice(0, 4).forEach((item) => addItem(gapsList, item));
  document.querySelector("#score").textContent = score;
  document.querySelector("#score-summary").textContent = score >= 70 ? "A solid foundation. Focus on removing the remaining questions a careful buyer would ask." : "Your product may be good, but the listing still asks buyers to fill in important blanks.";
  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
});

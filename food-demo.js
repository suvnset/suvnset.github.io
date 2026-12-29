const sides = {
  fries: { label: "Fries", price: 0 },
  salad: { label: "Side salad", price: 125 }
};
const basePrice = 1150;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const formatPrice = (cents) => currency.format(cents / 100);

const form = document.querySelector("#food-form");
const customization = document.querySelector("#customize-title");
const feedback = document.querySelector("#ingredient-feedback");
const addButton = document.querySelector("#add-line");
const cancelButton = document.querySelector("#cancel-edit");
const orderReview = document.querySelector("#order-review");
const orderTitle = document.querySelector("#order-title");
const status = document.querySelector("#order-status");
const ticket = document.querySelector("#ticket");
const ticketContent = document.querySelector("#ticket-content");
const ticketTitle = document.querySelector("#ticket-title");

const order = [];
let nextItemId = 1;
let editingId = null;
let replacement = null;

function price(item) {
  return basePrice + sides[item.side].price;
}

function total() {
  return formatPrice(order.reduce((sum, item) => sum + price(item), 0));
}

function readChoices() {
  return {
    side: form.elements.side.value,
    removeCheese: form.elements.removeCheese.checked,
    houseSauce: form.elements.houseSauce.checked
  };
}

function ingredientNotes(item) {
  const notes = [];
  if (form.elements.avoidDairy.checked && !item.removeCheese) {
    notes.push("Dairy warning: cheddar contains milk.");
  }
  if (item.houseSauce) {
    notes.push("House sauce ingredients are unknown.");
  }
  return notes;
}

function updateCustomizer() {
  const item = readChoices();
  const notes = ingredientNotes(item);
  const message = notes.length ? notes.join(" ") : "Check ingredient details and cross-contact with the restaurant.";
  if (feedback.textContent !== message) feedback.textContent = message;
  const action = editingId === null ? "Add burger" : "Save changes";
  addButton.textContent = `${action} · ${formatPrice(price(item))}`;
}

function lineDetails(item) {
  const cheese = item.removeCheese ? "no cheddar" : "with cheddar";
  const sauce = item.houseSauce ? ", add house sauce" : "";
  const notes = ingredientNotes(item);
  return `<p>${sides[item.side].label}, ${cheese}${sauce}.</p>
    ${notes.map((note) => `<p class="food-line-note">${note}</p>`).join("")}`;
}

function orderLines(withActions) {
  return `<ul class="food-lines">
    ${order.map((item) => `
      <li>
        <div class="food-price-row"><strong>Garden burger #${item.id}</strong><strong>${formatPrice(price(item))}</strong></div>
        ${lineDetails(item)}
        ${withActions ? `
          <div class="food-actions">
            <button class="food-button food-secondary" type="button" data-action="edit" data-id="${item.id}" aria-label="Edit garden burger ${item.id}">Edit</button>
            <button class="food-button food-secondary" type="button" data-action="remove" data-id="${item.id}" aria-label="Remove garden burger ${item.id}">Remove</button>
          </div>
        ` : ""}
      </li>
    `).join("")}
  </ul>`;
}

function updateReview() {
  orderReview.innerHTML = order.length ? `
    ${orderLines(true)}
    <p class="food-total food-price-row"><strong>Total</strong><strong>${total()}</strong></p>
    <button class="food-button" type="button" data-action="ticket">Create sample kitchen ticket</button>
  ` : "<p>Your order is empty. Add a burger to review its modifications here.</p>";
}

function updateTicket() {
  const item = replacement && order.find((line) => line.id === replacement.itemId);
  let request = '<button class="food-button" type="button" data-action="request">Simulate a replacement request</button>';
  if (item && replacement.status === "pending") {
    const difference = sides[replacement.side].price - sides[item.side].price;
    const change = difference < 0 ? "decrease" : "increase";
    request = `
      <div class="food-request">
        <h3>Replacement pending</h3>
        <p>The kitchen asks to replace ${sides[item.side].label.toLowerCase()} with ${sides[replacement.side].label.toLowerCase()} for burger #${item.id}. The total would ${change} by ${formatPrice(Math.abs(difference))}.</p>
        <div class="food-actions">
          <button class="food-button" type="button" data-action="approve">Approve replacement</button>
          <button class="food-button food-secondary" type="button" data-action="decline">Decline replacement</button>
        </div>
      </div>
    `;
  } else if (item) {
    request = `<div class="food-request"><h3>Replacement ${replacement.status}</h3>
      <p>${replacement.status === "approved" ? "The ticket and total reflect the approved side." : "The original side and price remain on the ticket for the kitchen to review."}</p></div>`;
  }
  ticketContent.innerHTML = `
    ${orderLines(false)}
    <p class="food-total food-price-row"><strong>Ticket total</strong><strong>${total()}</strong></p>
    ${request}
  `;
}

function clearTicket() {
  ticket.hidden = true;
  ticketContent.replaceChildren();
  replacement = null;
}

function endEdit() {
  editingId = null;
  form.elements.side.value = "fries";
  form.elements.removeCheese.checked = false;
  form.elements.houseSauce.checked = false;
  customization.textContent = "Customize a garden burger";
  cancelButton.hidden = true;
  updateCustomizer();
}

function editItem(item) {
  editingId = item.id;
  form.elements.side.value = item.side;
  form.elements.removeCheese.checked = item.removeCheese;
  form.elements.houseSauce.checked = item.houseSauce;
  customization.textContent = `Edit garden burger #${item.id}`;
  cancelButton.hidden = false;
  updateCustomizer();
  customization.focus();
}

form.addEventListener("change", (event) => {
  updateCustomizer();
  if (event.target.name === "avoidDairy") {
    updateReview();
    if (!ticket.hidden) updateTicket();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const choices = readChoices();
  const existing = order.find((item) => item.id === editingId);
  if (existing) {
    Object.assign(existing, choices);
    status.textContent = `Changes saved for burger #${existing.id}.`;
  } else {
    const id = nextItemId++;
    order.push({ id, ...choices });
    status.textContent = `Burger #${id} added. Order total ${total()}.`;
  }
  clearTicket();
  endEdit();
  updateReview();
  orderTitle.focus();
});

cancelButton.addEventListener("click", () => {
  endEdit();
  orderTitle.focus();
});

orderReview.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "ticket") {
    replacement = null;
    ticket.hidden = false;
    updateTicket();
    ticketTitle.focus();
    return;
  }
  const index = order.findIndex((item) => item.id === Number(id));
  if (index < 0) return;
  if (action === "edit") {
    editItem(order[index]);
    return;
  }
  if (action === "remove") {
    if (editingId === order[index].id) endEdit();
    order.splice(index, 1);
    clearTicket();
    updateReview();
    status.textContent = `Burger #${id} removed. Order total ${total()}.`;
    orderTitle.focus();
  }
});

ticketContent.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action } = button.dataset;
  if (action === "request") {
    const item = order[0];
    const proposed = item.side === "fries" ? "salad" : "fries";
    replacement = { itemId: item.id, side: proposed, status: "pending" };
  } else {
    const item = order.find((line) => line.id === replacement?.itemId);
    if (!item || replacement.status !== "pending") return;
    if (action === "approve") {
      item.side = replacement.side;
      replacement.status = "approved";
      updateReview();
    } else {
      replacement.status = "declined";
    }
  }
  updateTicket();
  const decision = ticketContent.querySelector(".food-request h3");
  decision.tabIndex = -1;
  decision.focus();
});

updateCustomizer();
updateReview();

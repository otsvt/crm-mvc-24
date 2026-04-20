import Model from "./../model.js";
import View from "./table.view.js";

const model = new Model();
const view = new View();

init();

function init() {
  model.resetFilter();
  showRequests();
  addListeners();
}

function showRequests() {
  view.renderRequests(model.requests);
  view.renderRequestCounter(model.requests);
}

function addListeners() {
  view.elements.page.addEventListener("click", showRequestsByStatus);
  view.elements.filter.addEventListener("change", showRequestsByType);
  view.elements.table.addEventListener("click", findRequestForEdit);
}

function showRequestsByStatus(event) {
  const statusButton = view.getStatusButton(event);
  if (!statusButton) return;

  view.setActiveButtons(statusButton);
  const currentValue = view.getStatusValue();
  const currentFilter = model.changeFilterOptions("status", currentValue);
  showNewRequests(currentFilter);
}

function showRequestsByType() {
  const currentValue = view.getFilterValue();
  const currentFilter = model.changeFilterOptions("type", currentValue);
  showNewRequests(currentFilter);
}

function findRequestForEdit(event) {
  if (!view.isItButtonLink(event)) return;

  const requestIdForEdit = view.findRequestIdForEdit(event);
  model.setRequestForEdit(requestIdForEdit);
}

function showNewRequests(filter) {
  const currentRequests = model.findCurrentRequests(filter);
  view.renderRequests(currentRequests);
}

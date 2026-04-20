import Model from "./../model.js";
import View from "./form.view.js";

const model = new Model();
const view = new View();

init();

function init() {
  insertRandomData();
  view.elements.form.addEventListener("submit", createRequests);
}

function insertRandomData() {
  const randomData = model.setRandomData();
  view.renderRandomData(randomData);
}

function createRequests(event) {
  event.preventDefault();

  const requestValues = view.getFormValues();
  model.addNewRequest(requestValues);
  view.clearForm();
  insertRandomData();
}

import Model from "./../model.js";
import View from "./edit.view.js";

const model = new Model();
const view = new View();

init();

function init() {
  view.renderCurrectRequest(model.requestForEdit);
  view.elements.form.addEventListener("submit", editRequest);
  view.elements.buttonBack.addEventListener("click", () => model.resetRequestForEdit());
}

function editRequest(event) {
  event.preventDefault();

  const changedRequest = view.getChangedRequest();
  model.saveChanges(changedRequest);
  view.closeEdit();
  model.resetRequestForEdit();
}

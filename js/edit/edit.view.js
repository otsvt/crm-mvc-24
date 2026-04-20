export default class View {
  constructor() {}

  elements = {
    form: document.querySelector("#change-form"),
    inputId: document.querySelector("#number"),
    inputDate: document.querySelector("#date"),
    inputType: document.querySelector("#product"),
    inputName: document.querySelector("#name"),
    inputEmail: document.querySelector("#email"),
    inputPhone: document.querySelector("#phone"),
    inputStatus: document.querySelector("#status"),
    buttonBack: document.querySelector("#button-back"),
  };

  renderCurrectRequest(request) {
    this.elements.inputId.innerHTML = request.id;
    this.elements.inputDate.innerHTML = request.date;
    this.elements.inputType.value = request.type;
    this.elements.inputName.value = request.name;
    this.elements.inputEmail.value = request.email;
    this.elements.inputPhone.value = request.phone;
    this.elements.inputStatus.value = request.status;
  }

  getChangedRequest() {
    const currentTypeOption = this.elements.inputType[this.elements.inputType.selectedIndex];
    const currentStatusOption = this.elements.inputStatus[this.elements.inputStatus.selectedIndex];

    return {
      id: +this.elements.inputId.innerHTML,
      date: this.elements.inputDate.innerHTML,
      type: this.elements.inputType.value,
      typeRu: currentTypeOption.textContent,
      name: this.elements.inputName.value,
      email: this.elements.inputEmail.value,
      phone: this.elements.inputPhone.value,
      status: this.elements.inputStatus.value,
      statusRu: currentStatusOption.textContent,
    };
  }

  closeEdit() {
    window.location.href = "table.html";
  }
}

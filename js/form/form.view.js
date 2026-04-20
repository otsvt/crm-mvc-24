export default class View {
  constructor() {}

  elements = {
    form: document.querySelector("#form"),
    inputName: document.querySelector("#name"),
    inputEmail: document.querySelector("#email"),
    inputPhone: document.querySelector("#phone"),
    inputType: document.querySelector("#product"),
  };

  renderRandomData(data) {
    this.elements.inputName.value = data.name;
    this.elements.inputPhone.value = data.phone;
    this.elements.inputEmail.value = data.email;
    this.elements.inputType.value = data.type;
  }

  getFormValues() {
    const currentOption = this.elements.inputType[this.elements.inputType.selectedIndex];

    return {
      name: this.elements.inputName.value,
      phone: this.elements.inputPhone.value,
      email: this.elements.inputEmail.value,
      type: this.elements.inputType.value,
      typeRu: currentOption.textContent,
    };
  }

  clearForm() {
    this.elements.form.reset();
  }
}

export default class View {
  constructor() {}

  elements = {
    page: document.querySelector("#page"),
    filter: document.querySelector("#productSelect"),
    table: document.querySelector("#tbody"),
    status: document.querySelector(".badge "),
    counter: document.querySelector("#badge-new"),
  };

  renderRequests(requests) {
    this.elements.table.innerHTML = "";

    requests.forEach((request) => {
      const requestHtml = `<tr data-id="${request.id}">
              <th scope="row">${request.id}</th>
              <td>${request.date}</td>
              <td>${request.typeRu}</td>
              <td>${request.name}</td>
              <td>${request.email}</td>
              <td>${request.phone}</td>
              <td>
                <div data-status="${request.status}" class="badge badge-pill color-${request.status}">${request.statusRu}</div>
              </td>
              <td>
                <a class="link" href="edit.html">Редактировать</a>
              </td>
            </tr>`;

      this.elements.table.insertAdjacentHTML("afterbegin", requestHtml);
    });
  }

  renderRequestCounter(requests) {
    const newRequests = requests.filter((request) => request.status === "new");

    if (newRequests.length > 0) {
      this.elements.counter.style = "display: inline-block";
      this.elements.counter.innerHTML = newRequests.length;
    } else {
      this.elements.counter.style = "display: none";
    }
  }

  isItButtonLink(event) {
    return event.target.classList.contains("link");
  }

  findRequestIdForEdit(event) {
    const currentRequestHtml = event.target.closest("tr");
    const correntRequestId = +currentRequestHtml.dataset.id;

    return correntRequestId;
  }

  getFilterValue() {
    return this.elements.filter.value;
  }

  getStatusValue() {
    const currentActiveButton = this.elements.page.querySelector("[data-role].active");
    return currentActiveButton.dataset.value;
  }

  getStatusButton(event) {
    return event.target.closest("[data-value]");
  }

  setActiveButtons(statusButton) {
    const leftNavButtons = this.elements.page.querySelectorAll("[data-role]");
    const topNavButtons = this.elements.page.querySelectorAll("[data-top-btn]");

    this.changeActiveButton(leftNavButtons, statusButton);
    this.changeActiveButton(topNavButtons, statusButton);
  }

  changeActiveButton(buttons, statusButton) {
    for (let button of buttons) {
      button.classList.remove("active");

      if (button.dataset.value === statusButton.dataset.value) {
        button.classList.add("active");
      }
    }
  }
}

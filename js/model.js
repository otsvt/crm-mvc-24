export default class Model {
  constructor() {
    this.requests = this.getRequestsFromLocalStorage();
    this.requestForEdit = this.getRequestFromLocalStorage();
    this.filter = this.getFilterFromLocalStorage();
  }

  saveToLocalStorage() {
    localStorage.setItem("requests", JSON.stringify(this.requests));
    localStorage.setItem("requestForEdit", JSON.stringify(this.requestForEdit));
    localStorage.setItem("filter", JSON.stringify(this.filter));
  }

  getRequestsFromLocalStorage() {
    const data = localStorage.getItem("requests");
    return data ? JSON.parse(data) : [];
  }

  getRequestFromLocalStorage() {
    const data = localStorage.getItem("requestForEdit");
    return data ? JSON.parse(data) : [];
  }

  getFilterFromLocalStorage() {
    const data = localStorage.getItem("filter");

    if (data) return JSON.parse(data);
    else
      return {
        status: "all",
        type: "all",
      };
  }

  getDate() {
    const date = new Date();
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  }

  setRandomData() {
    const data = [
      {
        name: "Дмитрий Воеводин",
        phone: 9035643245,
        email: "voevodin@mail.ru",
        type: "course-html",
      },
      {
        name: "Анна Иванова",
        phone: 9123345678,
        email: "anna@mail.ru",
        type: "course-js",
      },
      {
        name: "Иван Петров",
        phone: 9056376543,
        email: "ivan@mail.ru",
        type: "course-vue",
      },
      {
        name: "Елена Смирнова",
        phone: 9056987365,
        email: "elena@mail.ru",
        type: "course-php",
      },
      {
        name: "Алексей Козлов",
        phone: 9056312345,
        email: "alexey@mail.ru",
        type: "course-wordpress",
      },
      {
        name: "Мария Новикова",
        phone: 9305634567,
        email: "maria@mail.ru",
        type: "course-php",
      },
      {
        name: "Сергей Сидоров",
        phone: 9056789435,
        email: "sergey@mail.ru",
        type: "course-vue",
      },
      {
        name: "Наталья Кузнецова",
        phone: 9056233456,
        email: "natalia@mail.ru",
        type: "course-js",
      },
      {
        name: "Павел Федоров",
        phone: 9056356789,
        email: "pa3vel@mail.ru",
        type: "course-wordpress",
      },
      {
        name: "Ольга Морозова",
        phone: 9056334569,
        email: "olga@mail.ru",
        type: "course-html",
      },
    ];
    const randomIndex = Math.floor(Math.random() * data.length);

    return data[randomIndex];
  }

  addNewRequest(requestValues) {
    const date = this.getDate();
    const id = this.requests.length > 0 ? this.requests.at(-1).id + 1 : 1;

    const newRequest = {
      ...requestValues,
      status: "new",
      statusRu: "Новая",
      id: id,
      date: date,
    };

    this.requests.push(newRequest);
    this.saveToLocalStorage();
  }

  setRequestForEdit(requestIdForEdit) {
    this.requestForEdit = this.requests.find((request) => request.id === requestIdForEdit);
    this.saveToLocalStorage();
  }

  saveChanges(changedRequest) {
    const currentIndex = this.requests.findIndex((request) => request.id === changedRequest.id);

    this.requests[currentIndex] = { ...changedRequest };
    this.requestForEdit = changedRequest;
    this.saveToLocalStorage();
  }

  resetRequestForEdit() {
    this.requestForEdit = {};
    this.saveToLocalStorage();
  }

  changeFilterOptions(option, value) {
    this.filter[option] = value;
    this.saveToLocalStorage();

    return this.filter;
  }

  findCurrentRequests({ type, status }) {
    let currentRequests;

    if (type !== "all") {
      currentRequests = this.requests.filter((request) => request.type === type);
    } else currentRequests = [...this.requests];

    if (status !== "all") {
      currentRequests = currentRequests.filter((request) => request.status === status);
    }

    return currentRequests;
  }

  resetFilter() {
    this.filter = {
      status: "all",
      type: "all",
    };
    this.saveToLocalStorage();
  }
}

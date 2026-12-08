async function loadAboutData() {
  try {
    const response = await fetch("data/student.json");
    if (!response.ok) throw new Error("Ошибка загрузки данных");
    const data = await response.json();
    renderStudent(data.student);
    renderProgram(data.program);
  } catch (error) {
    console.error(error);
    document.getElementById("studentBlock").innerHTML =
      '<p class="text-danger">Не удалось загрузить данные.</p>';
  }
}

function renderStudent(student) {
  document.getElementById("studentBlock").innerHTML = `
    <div class="person-card h-100">
      <div class="row align-items-center">
        <div class="col-md-4 text-center">
          <img src="${student.photo}" alt="${student.full_name}">
        </div>
        <div class="col-md-8">
          <h4>${student.full_name}</h4>
          <p><strong>Email:</strong> <a href="mailto:${student.email}">${student.email}</a></p>
          <p>
            <strong>Контрольные работы:</strong><br>
            <a href="${student.test1_url}" target="_blank">Контрольная 1</a> |
            <a href="${student.test2_url}" target="_blank">Контрольная 2</a>
          </p>
        </div>
      </div>
    </div>
  `;
}

function renderProgram(program) {
  document.getElementById("programBlock").innerHTML = `
    <h3 class="mb-3">${program.name}</h3>
    <p>${program.description}</p>
    <p><a href="${program.website}" target="_blank" class="btn btn-flower">
      Сайт образовательной программы
    </a></p>
  `;

  document.getElementById("headBlock").innerHTML = `
    <div class="person-card h-100 text-center">
      <img src="${program.head.photo}" alt="${program.head.full_name}" class="mb-3">
      <h5>Руководитель программы</h5>
      <p class="mb-1"><strong>${program.head.full_name}</strong></p>
      <p class="mb-1"><a href="mailto:${program.head.email}">${program.head.email}</a></p>
      <a href="${program.head.profile_url}" target="_blank">Страница руководителя</a>
    </div>
  `;

  document.getElementById("managerBlock").innerHTML = `
    <div class="person-card h-100 text-center">
      <img src="${program.manager.photo}" alt="${program.manager.full_name}" class="mb-3">
      <h5>Менеджер программы</h5>
      <p class="mb-1"><strong>${program.manager.full_name}</strong></p>
      <p class="mb-1"><a href="mailto:${program.manager.email}">${program.manager.email}</a></p>
      <a href="${program.manager.profile_url}" target="_blank">Страница менеджера</a>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", loadAboutData);
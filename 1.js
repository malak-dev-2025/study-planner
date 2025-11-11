// Page elements
const container = document.querySelector('.container');
const subjectInput = document.getElementById('subjectInput');
const addSubjectBtn = document.querySelector('.add-subject button');

// Load subjects from localStorage on page load
let subjectsData = JSON.parse(localStorage.getItem('subjectsData')) || [];
subjectsData.forEach(subject => {
  createSubject(subject.name, subject.tasks);
});

// Save subjects to localStorage
function saveSubjects() {
  localStorage.setItem('subjectsData', JSON.stringify(subjectsData));
}

// Function to create subject card
function createSubject(subjectName, tasks=[]) {
  const subjectDiv = document.createElement('div');
  subjectDiv.className = 'subject';
  subjectDiv.innerHTML = `
    <h2>📘 ${subjectName} <button class="delete-subject">❌</button></h2>
    <div class="tasks-list"></div>
    <div class="add-task">
      <input type="text" placeholder="Enter new task...">
      <button>＋</button>
    </div>
  `;

  container.appendChild(subjectDiv);

  // Reference to task list div
  const tasksList = subjectDiv.querySelector('.tasks-list');
  const taskInput = subjectDiv.querySelector('.add-task input');
  const addTaskBtn = subjectDiv.querySelector('.add-task button');

  // Add existing tasks if any
  tasks.forEach(task => {
    createTask(tasksList, task.text, task.completed);
  });

  // Add new task
  addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;
    createTask(tasksList, taskText);
    taskInput.value = '';
    // Update localStorage
    const subjectIndex = subjectsData.findIndex(s => s.name === subjectName);
    subjectsData[subjectIndex].tasks.push({text: taskText, completed: false});
    saveSubjects();
  });

  // Delete entire subject
  const deleteSubjectBtn = subjectDiv.querySelector('.delete-subject');
  deleteSubjectBtn.addEventListener('click', () => {
    container.removeChild(subjectDiv);
    subjectsData = subjectsData.filter(s => s.name !== subjectName);
    saveSubjects();
  });

  // Add subject to subjectsData if not loaded from localStorage
  if (!subjectsData.some(s => s.name === subjectName)) {
    subjectsData.push({name: subjectName, tasks: []});
    saveSubjects();
  }
}

// Function to create a task
function createTask(tasksList, text, completed=false) {
  const taskDiv = document.createElement('div');
  taskDiv.className = 'task';
  taskDiv.innerHTML = `<input type="checkbox"> <span>${text}</span> <button>❌</button>`;

  const checkbox = taskDiv.querySelector('input[type="checkbox"]');
  const span = taskDiv.querySelector('span');
  const deleteBtn = taskDiv.querySelector('button');

  // Set completed if needed
  if (completed) {
    checkbox.checked = true;
    span.style.textDecoration = 'line-through';
  }

  // Complete task
  checkbox.addEventListener('change', () => {
    const subjectName = taskDiv.closest('.subject').querySelector('h2').childNodes[0].nodeValue.trim().slice(2).trim();
    const subjectIndex = subjectsData.findIndex(s => s.name === subjectName);
    const taskIndex = subjectsData[subjectIndex].tasks.findIndex(t => t.text === text);
    if (checkbox.checked) {
      span.style.textDecoration = 'line-through';
      subjectsData[subjectIndex].tasks[taskIndex].completed = true;
    } else {
      span.style.textDecoration = 'none';
      subjectsData[subjectIndex].tasks[taskIndex].completed = false;
    }
    saveSubjects();
  });

  // Delete task
  deleteBtn.addEventListener('click', () => {
    const subjectName = taskDiv.closest('.subject').querySelector('h2').childNodes[0].nodeValue.trim().slice(2).trim();
    const subjectIndex = subjectsData.findIndex(s => s.name === subjectName);
    subjectsData[subjectIndex].tasks = subjectsData[subjectIndex].tasks.filter(t => t.text !== text);
    saveSubjects();
    tasksList.removeChild(taskDiv);
  });

  tasksList.appendChild(taskDiv);
}

// Add new subject from input
addSubjectBtn.addEventListener('click', () => {
  const subjectName = subjectInput.value.trim();
  if (subjectName === '') return;
  createSubject(subjectName);
  subjectInput.value = '';
});

document.addEventListener('DOMContentLoaded', () => {
  
  const THEME_KEY = 'todoTheme';
  const root = document.documentElement; 
  const themeToggleBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }
  function getSavedTheme() {
    return localStorage.getItem(THEME_KEY) || 'light';
  }
  function saveTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }

  let currentTheme = getSavedTheme();
  applyTheme(currentTheme);
  themeToggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
    saveTheme(currentTheme);
  });


  const addBeep = new Audio('data:audio/mp3;base64,SUQzAwAAAAAAQ1JFQVRPUgAAACAAAACQAAACAAACAAACAAACAAACAAACAAAAAAA...'); // trimmed placeholder

  const delBeep = new Audio('data:audio/mp3;base64,SUQzAwAAAAAAQ1JFQVRPUgAAACAAAACQAAACAAACAAACAAACAAACAAACAAAAAAA...'); // trimmed placeholder



  function playAdd() {
    try { addBeep.currentTime = 0; addBeep.play(); } catch (_) {}
  }
  function playDelete() {
    try { delBeep.currentTime = 0; delBeep.play(); } catch (_) {}
  }


  let state = {
    tasks: [],
    lists: [],
    tags: [],
    selectedTaskId: null,
    activeListId: 'today',
  };


  const listsContainer = document.getElementById('lists-container');
  const tagsContainer = document.getElementById('tags-container');
  const taskListContainer = document.getElementById('task-list-container');
  const taskDetailsPanel = document.getElementById('task-details-panel');
  const taskCountEl = document.getElementById('task-count');

  const addListBtn = document.getElementById('add-list-btn');
  const addTagBtn = document.getElementById('add-tag-btn');
  const addTaskBtn = document.getElementById('add-task-btn');

  // --- LOCAL STORAGE --- //
  const saveState = () => {
    localStorage.setItem('todoAppState', JSON.stringify(state));
  };

  const loadState = () => {
    const savedState = localStorage.getItem('todoAppState');
    if (savedState) {
      state = JSON.parse(savedState);
    } else {
  
state = {
  tasks: [], // start empty
  lists: [
    { id: 'list1', name: 'Personal' },
    { id: 'list2', name: 'Work' },
  ],
  tags: [
    { id: 'tag1', name: 'Tag 1', color: '#3b82f6' },
    { id: 'tag2', name: 'Tag 2', color: '#10b981' },
  ],
  selectedTaskId: null,
  activeListId: 'today',
};
    }
}

  const renderLists = () => {
    listsContainer.innerHTML = '';
    state.lists.forEach(list => {
      const taskInListCount = state.tasks.filter(t => t.list === list.name).length;
      const item = document.createElement('li');
      item.className = `flex justify-between items-center p-2 rounded-lg cursor-pointer ${state.activeListId === list.id ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'hover:bg-gray-100'}`;
      item.innerHTML = `<span>${list.name}</span> <span class="text-sm text-gray-500">${taskInListCount}</span>`;
      item.onclick = () => {
        state.activeListId = list.id;
        renderAll();
      };
      listsContainer.appendChild(item);
    });
  };

  const renderTags = () => {
    tagsContainer.innerHTML = '';
    state.tags.forEach(tag => {
      const tagEl = document.createElement('span');
      tagEl.className = 'px-2 py-1 text-sm rounded';
      tagEl.textContent = tag.name;
      tagEl.style.backgroundColor = tag.color + '20'; 
      tagsContainer.appendChild(tagEl);
    });
  };

  const renderTasks = () => {
    taskListContainer.innerHTML = '';
    const tasksToRender = state.tasks; 
    taskCountEl.textContent = tasksToRender.length;

    if (tasksToRender.length === 0) {
      taskListContainer.innerHTML = `<p class="text-center text-gray-500 mt-10">No tasks yet!</p>`;
      return;
    }

    tasksToRender.forEach(task => {
      const item = document.createElement('li');
      item.className = `task-list-item bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center cursor-pointer hover:border-indigo-500 transition-colors ${state.selectedTaskId === task.id ? 'active' : ''}`;
      item.innerHTML = `
        <div class="flex items-center">
          <input type="checkbox" class="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mr-4">
          <div>
            <p class="text-gray-800 font-medium">${task.title}</p>
            <div class="flex items-center text-sm text-gray-500 mt-1 space-x-4">
              ${task.dueDate ? `<div class="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span class="ml-1.5">${task.dueDate}</span>
              </div>` : ''}
              ${task.list ? `<div class="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round">
                  <line x1="8" y1="6" x2="21" y2="6"></line>
                  <line x1="8" y1="12" x2="21" y2="12"></line>
                  <line x1="8" y1="18" x2="21" y2="18"></line>
                  <line x1="3" y1="6" x2="3.01" y2="6"></line>
                  <line x1="3" y1="12" x2="3.01" y2="12"></line>
                  <line x1="3" y1="18" x2="3.01" y2="18"></line>
                </svg>
                <span class="ml-1.5">${task.list}</span>
              </div>` : ''}
              ${task.subtasks.length > 0 ? `<span>${task.subtasks.length} Subtasks</span>` : ''}
            </div>
          </div>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
             viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      `;
      item.onclick = () => {
        state.selectedTaskId = task.id;
        renderAll();
      };
      taskListContainer.appendChild(item);
    });
  };

  const renderTaskDetails = () => {
    const task = state.tasks.find(t => t.id === state.selectedTaskId);
    if (!task) {
      taskDetailsPanel.innerHTML = `<div class="flex items-center justify-center h-full"><p class="text-gray-500">Select a task to see details</p></div>`;
      return;
    }

    const subtasksHtml = task.subtasks.map(sub => `
      <li class="flex items-center">
        <input type="checkbox" data-subtask-id="${sub.id}" ${sub.completed ? 'checked' : ''} class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mr-3">
        <span class="text-gray-700 ${sub.completed ? 'line-through text-gray-400' : ''}">${sub.title}</span>
      </li>
    `).join('');

    taskDetailsPanel.innerHTML = `
      <div class="flex flex-col h-full">
        <div class="flex-1">
          <div class="mb-6">
            <label class="text-sm font-medium text-gray-500">Task</label>
            <input type="text" id="detail-title" value="${task.title}" class="w-full text-lg font-semibold text-gray-800 border-b-2 border-gray-200 focus:outline-none focus:border-indigo-500 py-1">
          </div>
          <div class="mb-6">
            <label class="text-sm font-medium text-gray-500">Description</label>
            <textarea id="detail-desc" class="w-full text-gray-600 border-b border-gray-200 focus:outline-none focus:border-indigo-500 py-1 h-20 resize-none">${task.description}</textarea>
          </div>
          <div class="mb-6 grid grid-cols-2 gap-4">
            <div>
              <label class="text-sm font-medium text-gray-500">List</label>
              <select id="detail-list" class="w-full p-2 border border-gray-200 rounded-md">
                ${state.lists.map(l => `<option ${l.name === task.list ? 'selected' : ''}>${l.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-sm font-medium text-gray-500">Due Date</label>
              <input type="date" id="detail-due-date" value="${task.dueDate}" class="w-full p-2 border border-gray-200 rounded-md">
            </div>
          </div>
          <div>
            <label class="text-sm font-medium text-gray-500 mb-2 block">Subtasks</label>
            <ul class="space-y-2 mb-2">${subtasksHtml}</ul>
            <div class="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                   viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                   stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 mr-2 text-gray-400">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              <input type="text" id="new-subtask-input" placeholder="Add New Subtask" class="w-full text-gray-600 focus:outline-none">
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between mt-8">
          <button id="delete-task-btn" class="text-sm font-medium text-red-600 hover:text-red-800">Delete Task</button>
          <button id="save-task-btn" class="px-6 py-2 bg-yellow-400 text-yellow-900 font-semibold rounded-lg hover:bg-yellow-500">Save changes</button>
        </div>
      </div>
    `;
    attachDetailListeners(task);
  };

  const renderAll = () => {
    saveState();
    renderLists();
    renderTags();
    renderTasks();
    renderTaskDetails();
  };


  addListBtn.onclick = () => {
    const listName = prompt('Enter new list name:');
    if (listName && listName.trim()) {
      state.lists.push({ id: `list${Date.now()}`, name: listName.trim() });
      renderAll();
    }
  };

  addTagBtn.onclick = () => {
    const tagName = prompt('Enter new tag name:');
    if (tagName && tagName.trim()) {
      const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
      state.tags.push({ id: `tag${Date.now()}`, name: tagName.trim(), color: randomColor });
      renderAll();
    }
  };

  addTaskBtn.onclick = () => {
    const newTask = {
      id: `task${Date.now()}`,
      title: 'New Task',
      description: '',
      list: state.lists[0]?.name || 'Personal',
      dueDate: '',
      tags: [],
      subtasks: []
    };
    state.tasks.unshift(newTask);
    state.selectedTaskId = newTask.id;
    renderAll();
    playAdd(); // sound on add
  };

  function attachDetailListeners(task) {
    document.getElementById('save-task-btn').onclick = () => {
      task.title = document.getElementById('detail-title').value;
      task.description = document.getElementById('detail-desc').value;
      task.list = document.getElementById('detail-list').value;
      task.dueDate = document.getElementById('detail-due-date').value;
      renderAll();
    };

    document.getElementById('delete-task-btn').onclick = () => {
      if (confirm('Are you sure you want to delete this task?')) {
        state.tasks = state.tasks.filter(t => t.id !== task.id);
        state.selectedTaskId = null;
        renderAll();
        playDelete(); 
      }
    };

    const newSubtaskInput = document.getElementById('new-subtask-input');
    newSubtaskInput.onkeypress = (e) => {
      if (e.key === 'Enter' && newSubtaskInput.value.trim()) {
        task.subtasks.push({ id: `sub${Date.now()}`, title: newSubtaskInput.value.trim(), completed: false });
        newSubtaskInput.value = '';
        renderAll();
      }
    };

    taskDetailsPanel.querySelectorAll('input[type="checkbox"][data-subtask-id]').forEach(checkbox => {
      checkbox.onchange = (e) => {
        const subtaskId = e.target.dataset.subtaskId;
        const subtask = task.subtasks.find(s => s.id === subtaskId);
        if (subtask) {
          subtask.completed = e.target.checked;
          renderAll();
        }
      };
    });
  }

 
  loadState();
  renderAll();
});

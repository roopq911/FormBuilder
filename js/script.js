document.addEventListener('DOMContentLoaded', function() {
  // DOM Elements
  const fieldBtns = document.querySelectorAll('.field-btn');
  const fieldsContainer = document.getElementById('fieldsContainer');
  const fieldModal = document.getElementById('fieldModal');
  const helpModal = document.getElementById('helpModal');
  const exportModal = document.getElementById('exportModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const closeHelpBtn = document.getElementById('closeHelpBtn');
  const closeExportBtn = document.getElementById('closeExportBtn');
  const saveFieldBtn = document.getElementById('saveFieldBtn');
  const cancelBtn = document.getElementById('cancelBtn');
  const labelInput = document.getElementById('labelInput');
  const placeholderInput = document.getElementById('placeholderInput');
  const optionsInput = document.getElementById('optionsInput');
  const requiredCheckbox = document.getElementById('requiredCheckbox');
  const fieldTypeDisplay = document.getElementById('fieldTypeDisplay');
  const saveFormBtn = document.getElementById('saveFormBtn');
  const clearFormBtn = document.getElementById('clearFormBtn');
  const exportBtn = document.getElementById('exportBtn');
  const helpBtn = document.getElementById('helpBtn');
  const themeToggle = document.getElementById('themeToggle');
  const previewForm = document.getElementById('previewForm');
  const fieldCount = document.getElementById('fieldCount');
  const exportCode = document.getElementById('exportCode');
  const copyCodeBtn = document.getElementById('copyCodeBtn');
  const placeholderGroup = document.getElementById('placeholderGroup');
  const optionsGroup = document.getElementById('optionsGroup');
  const modalTitle = document.getElementById('modalTitle');
  const toast = document.getElementById('toast');

  // State
  let fields = [];
  let currentFieldType = null;
  let editingFieldIndex = null;
  const STORAGE_KEY = 'formBuilder_v1';
  const THEME_KEY = 'formBuilderTheme_v1';
  let draggedFieldIndex = null;

  // Initialize
  initializeTheme();
  loadForm();
  attachEventListeners();
  renderForm();

  /**
   * Attach all event listeners
   */
  function attachEventListeners() {
    // Field type buttons
    fieldBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        currentFieldType = btn.dataset.type;
        openFieldModal(currentFieldType);
      });
    });

    // Modal buttons
    closeModalBtn.addEventListener('click', closeFieldModal);
    closeHelpBtn.addEventListener('click', closeHelpModalFunc);
    closeExportBtn.addEventListener('click', closeExportModalFunc);
    cancelBtn.addEventListener('click', closeFieldModal);
    saveFieldBtn.addEventListener('click', saveField);

    // Action buttons
    saveFormBtn.addEventListener('click', saveForm);
    clearFormBtn.addEventListener('click', clearForm);
    exportBtn.addEventListener('click', openExportModal);
    helpBtn.addEventListener('click', openHelpModal);
    themeToggle.addEventListener('click', toggleTheme);
    copyCodeBtn.addEventListener('click', copyToClipboard);

    // Modal close on outside click
    fieldModal.addEventListener('click', (e) => {
      if (e.target === fieldModal) closeFieldModal();
    });
    helpModal.addEventListener('click', (e) => {
      if (e.target === helpModal) closeHelpModalFunc();
    });
    exportModal.addEventListener('click', (e) => {
      if (e.target === exportModal) closeExportModalFunc();
    });

    // Form submission
    previewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Form submitted successfully!', 'success');
      previewForm.reset();
    });

    // Update options/placeholder visibility based on field type
    labelInput.addEventListener('input', updateFieldModal);
    placeholderInput.addEventListener('input', updateFieldModal);
    optionsInput.addEventListener('input', updateFieldModal);
    requiredCheckbox.addEventListener('change', updateFieldModal);
  }

  /**
   * Open field configuration modal
   */
  function openFieldModal(fieldType) {
    currentFieldType = fieldType;
    editingFieldIndex = null;
    
    // Clear form
    labelInput.value = '';
    placeholderInput.value = '';
    optionsInput.value = '';
    requiredCheckbox.checked = false;

    // Update modal title
    modalTitle.textContent = `Add ${capitalizeWord(fieldType)} Field`;
    saveFieldBtn.textContent = 'Add Field';
    fieldTypeDisplay.textContent = fieldType;

    // Show/hide options based on field type
    updateModalVisibility(fieldType);

    fieldModal.classList.add('active');
    labelInput.focus();
  }

  /**
   * Update modal visibility based on field type
   */
  function updateModalVisibility(fieldType) {
    const hasOptions = ['radio', 'checkbox', 'dropdown'].includes(fieldType);
    const hasPlaceholder = ['text', 'email', 'password', 'number', 'textarea'].includes(fieldType);

    optionsGroup.style.display = hasOptions ? 'block' : 'none';
    placeholderGroup.style.display = hasPlaceholder ? 'block' : 'none';
  }

  /**
   * Update field modal display (callback)
   */
  function updateFieldModal() {
    // This is just a placeholder for any real-time updates
  }

  /**
   * Close field modal
   */
  function closeFieldModal() {
    fieldModal.classList.remove('active');
    currentFieldType = null;
    editingFieldIndex = null;
  }

  /**
   * Close help modal
   */
  function closeHelpModalFunc() {
    helpModal.classList.remove('active');
  }

  /**
   * Close export modal
   */
  function closeExportModalFunc() {
    exportModal.classList.remove('active');
  }

  /**
   * Save field to form
   */
  function saveField() {
    const label = labelInput.value.trim();

    // Validation
    if (!label) {
      showToast('Field label is required', 'error');
      return;
    }

    const fieldData = {
      id: editingFieldIndex !== null ? fields[editingFieldIndex].id : generateId(),
      type: currentFieldType,
      label: label,
      placeholder: placeholderInput.value.trim(),
      options: optionsInput.value.split('\n').filter(opt => opt.trim()),
      required: requiredCheckbox.checked
    };

    if (editingFieldIndex !== null) {
      // Update existing field
      fields[editingFieldIndex] = fieldData;
      showToast('Field updated successfully', 'success');
    } else {
      // Add new field
      fields.push(fieldData);
      showToast('Field added successfully', 'success');
    }

    closeFieldModal();
    renderForm();
  }

  /**
   * Edit existing field
   */
  function editField(index) {
    const field = fields[index];
    editingFieldIndex = index;
    currentFieldType = field.type;

    // Populate modal with field data
    labelInput.value = field.label;
    placeholderInput.value = field.placeholder || '';
    optionsInput.value = field.options.join('\n');
    requiredCheckbox.checked = field.required;

    // Update modal
    modalTitle.textContent = `Edit ${capitalizeWord(field.type)} Field`;
    saveFieldBtn.textContent = 'Update Field';
    fieldTypeDisplay.textContent = field.type;
    updateModalVisibility(field.type);

    fieldModal.classList.add('active');
    labelInput.focus();
  }

  /**
   * Delete field
   */
  function deleteField(index) {
    if (confirm('Are you sure you want to delete this field?')) {
      fields.splice(index, 1);
      renderForm();
      showToast('Field deleted', 'success');
    }
  }

  /**
   * Render the form preview
   */
  function renderForm() {
    // Update field count
    fieldCount.textContent = `${fields.length} field${fields.length !== 1 ? 's' : ''}`;

    if (fields.length === 0) {
      fieldsContainer.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-inbox"></i>
          <p>No fields added yet</p>
          <small>Click a button on the left to add fields</small>
        </div>
      `;
      return;
    }

    // Clear and rebuild
    fieldsContainer.innerHTML = '';

    fields.forEach((field, index) => {
      const fieldEl = createFieldElement(field, index);
      fieldsContainer.appendChild(fieldEl);
    });
  }

  /**
   * Create individual field element
   */
  function createFieldElement(field, index) {
    const fieldDiv = document.createElement('div');
    fieldDiv.className = 'form-field';
    fieldDiv.draggable = true;
    fieldDiv.dataset.index = index;

    let fieldHTML = `
      <header>
        <div class="label-info">
          <span class="drag-handle" title="Drag to reorder">
            <i class="fas fa-grip-vertical"></i>
          </span>
          <label>${escapeHtml(field.label)}</label>
          ${field.required ? '<span class="required-badge">Required</span>' : ''}
        </div>
        <div class="field-actions">
          <button type="button" class="edit-btn" title="Edit field">
            <i class="fas fa-edit"></i>
          </button>
          <button type="button" class="delete-btn" title="Delete field">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </header>
    `;

    // Field input based on type
    switch (field.type) {
      case 'text':
      case 'email':
      case 'password':
      case 'number':
        fieldHTML += `
          <input 
            type="${field.type}" 
            placeholder="${field.placeholder || ''}"
            ${field.required ? 'required' : ''}
            disabled
          >
        `;
        break;

      case 'textarea':
        fieldHTML += `
          <textarea 
            placeholder="${field.placeholder || ''}"
            ${field.required ? 'required' : ''}
            disabled
          ></textarea>
        `;
        break;

      case 'radio':
        fieldHTML += `
          <div class="options-group">
            ${field.options.map(opt => `
              <div class="option-item">
                <input type="radio" name="field_${field.id}" value="${opt}" ${field.required ? 'required' : ''} disabled>
                <label>${escapeHtml(opt)}</label>
              </div>
            `).join('')}
          </div>
        `;
        break;

      case 'checkbox':
        fieldHTML += `
          <div class="options-group">
            ${field.options.map(opt => `
              <div class="option-item">
                <input type="checkbox" name="field_${field.id}" value="${opt}" disabled>
                <label>${escapeHtml(opt)}</label>
              </div>
            `).join('')}
          </div>
        `;
        break;

      case 'dropdown':
        fieldHTML += `
          <select ${field.required ? 'required' : ''} disabled>
            <option value="">-- Select ${field.label} --</option>
            ${field.options.map(opt => `
              <option value="${opt}">${escapeHtml(opt)}</option>
            `).join('')}
          </select>
        `;
        break;
    }

    fieldDiv.innerHTML = fieldHTML;

    // Add event listeners
    const editBtn = fieldDiv.querySelector('.edit-btn');
    const deleteBtn = fieldDiv.querySelector('.delete-btn');

    editBtn.addEventListener('click', () => editField(index));
    deleteBtn.addEventListener('click', () => deleteField(index));

    // Drag and drop
    fieldDiv.addEventListener('dragstart', () => {
      draggedFieldIndex = index;
      fieldDiv.classList.add('being-dragged');
    });

    fieldDiv.addEventListener('dragend', () => {
      fieldDiv.classList.remove('being-dragged');
      draggedFieldIndex = null;
    });

    fieldDiv.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (draggedFieldIndex !== null && draggedFieldIndex !== index) {
        // Reorder fields
        [fields[draggedFieldIndex], fields[index]] = [fields[index], fields[draggedFieldIndex]];
        draggedFieldIndex = index;
        renderForm();
      }
    });

    return fieldDiv;
  }

  /**
   * Save form to localStorage
   */
  function saveForm() {
    if (fields.length === 0) {
      showToast('Please add at least one field', 'warning');
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fields));
      showToast('Form saved successfully!', 'success');
    } catch (error) {
      showToast('Error saving form', 'error');
      console.error(error);
    }
  }

  /**
   * Load form from localStorage
   */
  function loadForm() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        fields = JSON.parse(saved);
      }
    } catch (error) {
      console.error('Error loading form:', error);
    }
  }

  /**
   * Clear all fields
   */
  function clearForm() {
    if (confirm('Are you sure you want to clear all fields? This cannot be undone.')) {
      fields = [];
      localStorage.removeItem(STORAGE_KEY);
      renderForm();
      showToast('Form cleared', 'success');
    }
  }

  /**
   * Open export modal
   */
  function openExportModal() {
    if (fields.length === 0) {
      showToast('Please add at least one field to export', 'warning');
      return;
    }

    const htmlCode = generateFormHTML();
    exportCode.value = htmlCode;
    exportModal.classList.add('active');
  }

  /**
   * Generate HTML code for the form
   */
  function generateFormHTML() {
    let html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Form</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .form-container {
            background: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            max-width: 500px;
            width: 100%;
        }

        .form-container h1 {
            color: #333;
            margin-bottom: 30px;
            text-align: center;
        }

        .form-group {
            margin-bottom: 20px;
        }

        label {
            display: block;
            margin-bottom: 6px;
            color: #333;
            font-weight: 600;
            font-size: 14px;
        }

        input[type="text"],
        input[type="email"],
        input[type="password"],
        input[type="number"],
        textarea,
        select {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #ddd;
            border-radius: 6px;
            font-size: 14px;
            font-family: inherit;
            transition: border-color 0.3s;
        }

        input[type="text"]:focus,
        input[type="email"]:focus,
        input[type="password"]:focus,
        input[type="number"]:focus,
        textarea:focus,
        select:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        textarea {
            resize: vertical;
            min-height: 120px;
        }

        .form-group label.required::after {
            content: " *";
            color: #ef4444;
        }

        .options-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .option-item {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .option-item input {
            width: auto;
            margin: 0;
            cursor: pointer;
        }

        .option-item label {
            margin: 0;
            font-weight: 400;
            cursor: pointer;
        }

        .form-actions {
            display: flex;
            gap: 12px;
            margin-top: 30px;
        }

        button {
            flex: 1;
            padding: 12px 20px;
            border: none;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
        }

        [type="submit"] {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        [type="submit"]:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        [type="reset"] {
            background: #f3f4f6;
            color: #333;
        }

        [type="reset"]:hover {
            background: #e5e7eb;
        }
    </style>
</head>
<body>
    <div class="form-container">
        <h1>Generated Form</h1>
        <form>
`;

    // Add form fields
    fields.forEach(field => {
      html += `            <div class="form-group">\n`;
      html += `                <label${field.required ? ' class="required"' : ''}>${escapeHtml(field.label)}</label>\n`;

      switch (field.type) {
        case 'text':
        case 'email':
        case 'password':
        case 'number':
          html += `                <input type="${field.type}" placeholder="${escapeHtml(field.placeholder)}"${field.required ? ' required' : ''}>\n`;
          break;

        case 'textarea':
          html += `                <textarea placeholder="${escapeHtml(field.placeholder)}"${field.required ? ' required' : ''}></textarea>\n`;
          break;

        case 'radio':
          html += `                <div class="options-group">\n`;
          field.options.forEach(opt => {
            html += `                    <div class="option-item">\n`;
            html += `                        <input type="radio" name="field_${field.id}" value="${escapeHtml(opt)}"${field.required ? ' required' : ''}>\n`;
            html += `                        <label>${escapeHtml(opt)}</label>\n`;
            html += `                    </div>\n`;
          });
          html += `                </div>\n`;
          break;

        case 'checkbox':
          html += `                <div class="options-group">\n`;
          field.options.forEach(opt => {
            html += `                    <div class="option-item">\n`;
            html += `                        <input type="checkbox" name="field_${field.id}" value="${escapeHtml(opt)}">\n`;
            html += `                        <label>${escapeHtml(opt)}</label>\n`;
            html += `                    </div>\n`;
          });
          html += `                </div>\n`;
          break;

        case 'dropdown':
          html += `                <select${field.required ? ' required' : ''}>\n`;
          html += `                    <option value="">-- Select ${escapeHtml(field.label)} --</option>\n`;
          field.options.forEach(opt => {
            html += `                    <option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>\n`;
          });
          html += `                </select>\n`;
          break;
      }

      html += `            </div>\n`;
    });

    html += `
            <div class="form-actions">
                <button type="submit">Submit</button>
                <button type="reset">Reset</button>
            </div>
        </form>
    </div>
</body>
</html>`;

    return html;
  }

  /**
   * Open help modal
   */
  function openHelpModal() {
    helpModal.classList.add('active');
  }

  /**
   * Copy exported code to clipboard
   */
  function copyToClipboard() {
    exportCode.select();
    document.execCommand('copy');
    showToast('Code copied to clipboard!', 'success');
  }

  /**
   * Toggle theme
   */
  function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  }

  /**
   * Apply theme
   */
  function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    localStorage.setItem(THEME_KEY, theme);
    updateThemeIcon(theme === 'dark');
  }

  /**
   * Initialize theme from localStorage or system preference
   */
  function initializeTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    applyTheme(theme);
  }

  /**
   * Update theme toggle button icon
   */
  function updateThemeIcon(isDark) {
    const icon = themeToggle.querySelector('i');
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  }

  /**
   * Show toast notification
   */
  function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  /**
   * Generate unique ID
   */
  function generateId() {
    return `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Capitalize word
   */
  function capitalizeWord(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

  /**
   * Escape HTML to prevent XSS
   */
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
});

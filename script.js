document.addEventListener('DOMContentLoaded', function() {
  // Login Form Handler
  const loginForm = document.getElementById('loginForm');
  const loginContainer = document.getElementById('loginContainer');
  const mainContainer = document.getElementById('mainContainer');
  const userDisplay = document.getElementById('userDisplay');
  const logoutBtn = document.getElementById('logoutBtn');

  // Demo users list - parsed from a standardized Last, First MiddleInitial format
  const NAMES_RAW = [
    'ADAN, JOHN-JOHN B.',
    'ARELLANO, MICKHEIL CKIANNE S.',
    'AVILES, KRISTINA DIANE C.',
    'BACCAY, AIRE ZHYRELL S.',
    'BANIEL, RUBEN RAPHAEL S.',
    'BARNUEVO, JAY-R M.',
    'CABIAL, ANTONIA JANE G.',
    'CARDENOZA, JUSTIN EMIREE R.',
    'CERDA, GABRIELLE V.',
    'CHIN, KIM JACKSON C.',
    'DABALOS, MERVIN LLANDRO T.',
    'DANGCALAN, ANGEL JERICK L.',
    'DAVIS, SEAN PARIS GABRIEL L.',
    'DESPI, ADRIAN LEE G.',
    'DUMPA, IAN LESTER DC.',
    'ENGCO, NATHANIEL P.',
    'ENRIQUEZ, JENRIX S.',
    'ESPIÑA, JAMAICA JEAN M.',
    'GAMBOA, ROGELIO B.',
    'GARCIA, GILSON SOFIO EMIL S.',
    'GARCIA, JOY ANTONETTE C.',
    'GAYO, MICHAEL G.',
    'GONZALO  III, FRANCISCO S.',
    'GUZMAN, HERJAN A',
    'IMPERIAL, HAYDEN PAUL S.',
    'JACOB, NARDO JR I.',
    'LABORES, STEPHANIE MAE V.',
    'LINCHOCO, ROMEO T',
    'MABUTIN, FRANCINE JOY D.',
    'MACALAM, IRVEN C.',
    'MACASAET, LOVELY RAYNE G.',
    'MENDOZA, LARIZ ANNE R.',
    'MIOLE, ANGEL HEARTH R.',
    'PEREZ, DANE MACNEL V.',
    'PICZON, RUGILZON B.',
    'RAMURAN, KURT ANDREI T.',
    'REYES, JEUSH DANREY B.',
    'RODRIGUEZ, SHAIRA JANE P.',
    'SALAN, JEEKEE B.',
    'SAN BUENAVENTURA, NIÑA MAY P.',
    'SANTOS, JARED ARVIN L.',
    'SINDO, JUNNEL ANTHONY C.',
    'TAN, ELIANA JANE R.',
    'TANAGON, KYLE ROWAN D.',
    'TATARO, ADRIAN RADAM.',
    'TOBIAS, ANDREI JOHN S.',
    'TORREFIEL, TRISHIA DOLL.',
    'TRAQUEÑA, MIGUEL S.',
    'VALLEJOS, MARKUS QRIANE O.',
    'VILLANUEVA, KIEL ANTHONY C.'
  ];

  // Gender alignment for each name in NAMES_RAW (lowercase to match form values)
  const GENDERS = [
    'male','male','female','male','male','male','female','male','female','male',
    'male','male','male','male','male','male','male','female','male','male',
    'female','male','male','male','male','male','female','male','female','male',
    'female','female','female','male','male','male','male','female','male','female',
    'male','male','female','male','male','male','female','male','male','male'
  ];

  const USERS = NAMES_RAW.map((line, idx) => {
    const parts = line.split(',');
    const last = (parts[0] || '').trim();
    const rest = (parts[1] || '').trim();
    // split rest into tokens; last token is the middle initial, preceding tokens are the full first name
    const tokens = rest.split(/\s+/).filter(Boolean);
    let firstName = '';
    let middleInitial = '';
    if (tokens.length === 0) {
      firstName = '';
    } else if (tokens.length === 1) {
      firstName = tokens[0];
    } else {
      firstName = tokens.slice(0, -1).join(' ');
      middleInitial = tokens[tokens.length - 1].replace(/\./g, '').trim();
    }

    // username: lowercase first token of firstName only (strip non-alphanumeric except hyphen)
    const firstToken = (firstName.split(/\s+/)[0] || '').toLowerCase();
    let username = firstToken.replace(/[^a-z0-9\-ñÑ]/gi, '');
    if (!username) username = firstToken;

    // displayName: FirstName MiddleInitial Last
    const displayName = [firstName, middleInitial, last].filter(Boolean).join(' ');

    // profile with requested program and year; set gender from GENDERS array
    const profile = {
      firstName: firstName,
      middleName: middleInitial,
      lastName: last,
      birthdate: '',
      gender: (GENDERS[idx] || '').toLowerCase(),
      nationality: 'Filipino',
      address: '',
      email: '',
      phone: '',
      emergencyContact: '',
      program: 'DIPLOMAT IN INFORMATION TECHNOLOGY',
      yearLevel: '1st Year',
      studentId: ''
    };

    return { username, password: '123', displayName, profile };
  });

  // Modal Elements
  const modal = document.getElementById('modal');
  const closeModal = document.getElementById('closeModal');
  const cancelModal = document.getElementById('cancelModal');
  const confirmModal = document.getElementById('confirmModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const modalIcon = document.getElementById('modalIcon');

  // Profile Avatar Elements
  const profileAvatar = document.getElementById('profileAvatar');
  const avatarModal = document.getElementById('avatarModal');
  const closeAvatarModal = document.getElementById('closeAvatarModal');
  const cancelAvatarModal = document.getElementById('cancelAvatarModal');
  const saveAvatar = document.getElementById('saveAvatar');
  const avatarOptions = document.querySelectorAll('.avatar-option');

  // Theme Toggle
  const themeSwitch = document.getElementById('themeSwitch');

  // Navigation Tree
  const carets = document.querySelectorAll('.caret');
  const menuItems = document.querySelectorAll('.menu-item');
  const contentTitle = document.getElementById('contentTitle');
  const contentContainer = document.getElementById('contentContainer');

  // Handle Login
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;

      // Find matching user from USERS list (case-insensitive username)
      const uname = username.trim().toLowerCase();
      const user = USERS.find(u => (u.username || '').toLowerCase() === uname && u.password === password);

      if (user) {
        loginContainer.classList.add('hidden');
        mainContainer.classList.remove('hidden');
        userDisplay.textContent = `Welcome, ${user.displayName}`;
        // set current user for other parts of the app
        CURRENT_USER = user;

        // Show chatbot after login
        const chatbotContainer = document.querySelector('.chatbot-container');
        if (chatbotContainer) {
          chatbotContainer.style.display = 'block';
        }

        // Generate dashboard content on login
        updateContent('Dashboard', 'dashboard');
      } else {
        alert('Invalid credentials. Please use a valid username and password.');
      }
    });
  }

  // Modal Close Handlers
  function closeModalFunction() {
    modal.classList.add('hidden');
  }

  if (closeModal) {
    closeModal.addEventListener('click', closeModalFunction);
  }

  if (cancelModal) {
    cancelModal.addEventListener('click', closeModalFunction);
  }
  if (confirmModal) {
    confirmModal.addEventListener('click', closeModalFunction);
  }
  // Handle Log Out
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      loginContainer.classList.remove('hidden');
      mainContainer.classList.add('hidden');
      document.getElementById('username').value = '';
      document.getElementById('password').value = '';
      // clear current user on logout
      CURRENT_USER = null;
      // clear profile fields if present
      ['profileFirstName','profileMiddleName','profileLastName','profileBirthdate','profileGender','profileNationality','profileAddress','profileEmail','profilePhone','profileEmergencyContact'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    });
  }

  // Update Content Function
  function updateContent(title, contentId) {
    if (contentTitle) {
      // Set appropriate icon for the content title
      const iconClass = getIconForContentId(contentId);
      contentTitle.innerHTML = `<i class="${iconClass}"></i> ${title}`;
    }

    if (contentContainer) {
      // Clear current active menu item
      document.querySelectorAll('.active-item').forEach(item => {
        if (!item.classList.contains('caret')) {
          item.classList.remove('active-item');
        }
      });

      // Set new active menu item
      const newActiveItem = document.querySelector(`[data-content-id="${contentId}"]`);
      if (newActiveItem) {
        newActiveItem.classList.add('active-item');
      }

      // Generate content based on contentId
      contentContainer.innerHTML = generateContent(contentId);

      // Initialize dashboard widget behaviors (e.g., See more toggles)
      setupDashboardWidgets();

      // Populate profile settings if that view was loaded
      if (contentId === 'profile-settings') {
        populateProfileSettings();
      }
    }
  }

  // Fill profile settings fields from CURRENT_USER.profile (if available)
  function populateProfileSettings() {
    if (!CURRENT_USER) return;

    // If profile missing, derive one from displayName (split into first/middle/last)
    if (!CURRENT_USER.profile) {
      const full = (CURRENT_USER.displayName || '').trim();
      const parts = full.split(/\s+/).filter(Boolean);
      let first = '';
      let middle = '';
      let last = '';
      if (parts.length === 1) {
        first = parts[0];
      } else if (parts.length === 2) {
        first = parts[0];
        last = parts[1];
      } else if (parts.length > 2) {
        first = parts[0];
        last = parts[parts.length - 1];
        middle = parts.slice(1, parts.length - 1).join(' ');
      }

      CURRENT_USER.profile = {
        firstName: first,
        middleName: middle,
        lastName: last,
        birthdate: '',
        gender: '',
        nationality: '',
        address: '',
        email: '',
        phone: '',
        emergencyContact: '',
        program: 'DIPLOMAT IN INFORMATION TECHNOLOGY',
        yearLevel: '1st Year',
        studentId: ''
      };
    }

    const p = CURRENT_USER.profile;
    const map = {
      profileFirstName: p.firstName || '',
      profileMiddleName: p.middleName || '',
      profileLastName: p.lastName || '',
      profileBirthdate: p.birthdate || '',
      profileGender: p.gender || '',
      profileNationality: p.nationality || '',
      profileAddress: p.address || '',
      profileEmail: p.email || '',
      profilePhone: p.phone || '',
      profileEmergencyContact: p.emergencyContact || '',
      profileProgram: p.program || 'DIPLOMAT IN INFORMATION TECHNOLOGY',
      profileYearLevel: p.yearLevel || '1st Year',
      profileStudentId: p.studentId || ''
    };

    Object.keys(map).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = map[id];
    });
  }

  // Setup dashboard-specific widget behaviors (called after content injection)
  function setupDashboardWidgets() {
    // See more / See less for upcoming widget
    document.querySelectorAll('.see-more-btn').forEach(btn => {
      // avoid attaching multiple listeners
      if (btn._hasListener) return;
      btn._hasListener = true;

      const textNode = btn.querySelector('.see-more-text');
      const icon = btn.querySelector('.see-more-icon');

      btn.addEventListener('click', function() {
        const widget = btn.closest('.widget');
        if (!widget) return;
        const more = widget.querySelector('.more-items');
        if (!more) return;

        const expanded = more.classList.contains('hidden');
        if (expanded) {
          more.classList.remove('hidden');
          if (textNode) textNode.textContent = 'See less';
          if (icon) icon.classList.add('rotated');
          btn.setAttribute('aria-expanded', 'true');
        } else {
          more.classList.add('hidden');
          if (textNode) textNode.textContent = 'See more';
          if (icon) icon.classList.remove('rotated');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Handle Modal Opening
  function openModal(title, contentId) {
    modalTitle.innerHTML = `<i id="modalIcon" class="${getModalIconClass(contentId)}"></i> ${title}`;
    modalContent.innerHTML = generateModalContent(contentId);

    // Set the confirm button text based on the modal type
    confirmModal.textContent = getModalAction(contentId);

    modal.classList.remove('hidden');
  }

  // Get Icon Class for Modal Title
  function getModalIconClass(contentId) {
    const iconMap = {
      'payment-center': 'fas fa-credit-card',
      'grade-completion': 'fas fa-tasks',
      'change-password': 'fas fa-key',
      'student-maintenance': 'fas fa-user-edit',
      'default': 'fas fa-info-circle'
    };

    return iconMap[contentId] || iconMap['default'];
  }

  // Get Action Text for Modal Confirm Button
  function getModalAction(contentId) {
    const actionMap = {
      'payment-center': 'Process Payment',
      'grade-completion': 'Submit Request',
      'change-password': 'Update Password',
      'student-maintenance': 'Save Changes',
      'default': 'Confirm'
    };

    return actionMap[contentId] || actionMap['default'];
  }

  // Generate Content Based on Content ID
  function generateContent(contentId) {
    if (contentId === 'dashboard') {
      return generateDashboardContent();
    } else if (contentId === 'grade-display') {
      return generateHSGSGradeDisplay();
    } else if (contentId === 'online-enrollment') {
      return generateOnlineEnrollment();
    } else if (contentId === 'schedule-inquiry') {
      return generateScheduleInquiry();
    } else if (contentId === 'current-enrollment') {
      return generateCurrentEnrollment();
    } else if (contentId === 'grades-display') {
      return generateCollegeGradesDisplay();
    } else if (contentId === 'grade-completion') {
      return generateGradeCompletionRequest();
    } else if (contentId === 'change-password') {
      return generateChangePassword();
    } else if (contentId === 'profile-settings') {
      return generateProfileSettings();
    }

    // For other sections, return placeholder content
    return `
      <div class="content-placeholder">
        <div class="info-box">
          <i class="fas fa-info-circle"></i>
          <div>
            <p>This is a demonstration of the <strong>${contentId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</strong> section.</p>
            <p>In a complete implementation, this would contain actual data and functionality.</p>
          </div>
        </div>

        <p>You selected the <strong>${contentId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</strong> option. This is where the content for this section would be displayed.</p>

        <button class="widget-config-btn" onclick="openModal('${contentId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}', '${contentId}')">
          <i class="${getIconForContentId(contentId)}"></i> Open ${contentId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
        </button>
      </div>
    `;
  }

  // Generate HS/GS Latest Grade Display
  function generateHSGSGradeDisplay() {
    return `
      <div class="content-section">
        <div class="info-box">
          <i class="fas fa-info-circle"></i>
          <div>
            <p>Below are your latest grades for the current semester (2025 Spring).</p>
          </div>
        </div>

        <h3 class="content-subtitle">GRADES</h3>

        <table class="modal-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>MIDTERM</th>
              <th>FINALS</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Introduction to Computing</td>
              <td>94</td>
              <td>92</td>
              <td><span class="status-pill status-paid">Passed</span></td>
            </tr>

            <tr>
              <td>Computer Programming</td>
              <td>89</td>
              <td>91</td>
              <td><span class="status-pill status-paid">Passed</span></td>

            </tr>
            <tr>
              <td>Mathematics in the Modern World</td>
              <td>95</td>
              <td>94</td>
              
              <td><span class="status-pill status-paid">Passed</span></td>
            </tr>
            <tr>
              <td>Purposive Communication</td>
              <td>92</td>
              <td>90</td>
              
              <td><span class="status-pill status-paid">Passed</span></td>
            </tr>
            <tr>
              <td>Keyboaring and Documents Processing with Laboratory</td>
              <td>88</td>
              <td>90</td>
              
              <td><span class="status-pill status-paid">Passed</span></td>
            </tr>
            <tr>
              <td>Basic Computer Hardware Servicing</td>
              <td>95</td>
              <td>96</td>
              
              <td><span class="status-pill status-paid">Passed</span></td>
            </tr>
            <tr>
              <td>Civic Welfare Training Service 1</td>
              <td>94</td>
              <td>95</td>
              
              <td><span class="status-pill status-paid">Passed</span></td>
            </tr>
            <tr>
              <td>Physical Activity Towards Health and Fitness 1</td>
              <td>96</td>
              <td>95</td>
              
              <td><span class="status-pill status-paid">Passed</span></td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colspan="2">General Weighted Average</td>
              <td>93.34</td>
              <td><span class="status-pill status-paid">Passed</span></td>
            </tr>
          </tfoot>
        </table>

       <div style="margin-top: 20px;">
          <button onclick="window.print()" style="padding: 10px 20px; background-color: #2c3e50; color: white; border: none; cursor: pointer;">
            <i class="fas fa-print"></i> Download / Print Statement
          </button>

        <div class="update-msg" style="margin-top: 10px;">Last updated: May 5, 2025</div>
      </div>
      
    `;
  }

  // Generate Online Enrollment
  function generateOnlineEnrollment() {
    return `
      <div class="content-section">
        <div class="info-box">
          <i class="fas fa-info-circle"></i>
          <div>
            <p>Welcome to the Online Enrollment System. Please follow the steps below to complete your enrollment for the upcoming semester.</p>
          </div>
        </div>

        <div class="enrollment-progress">
          <div class="progress-step active">
            <div class="step-number">1</div>
            <div class="step-label">Student Information</div>
          </div>
          <div class="progress-connector"></div>
          <div class="progress-step">
            <div class="step-number">2</div>
            <div class="step-label">Subject Selection</div>
          </div>
          <div class="progress-connector"></div>
          <div class="progress-step">
            <div class="step-number">3</div>
            <div class="step-label">Assessment</div>
          </div>
          <div class="progress-connector"></div>
          <div class="progress-step">
            <div class="step-number">4</div>
            <div class="step-label">Payment</div>
          </div>
          <div class="progress-connector"></div>
          <div class="progress-step">
            <div class="step-number">5</div>
            <div class="step-label">Confirmation</div>
          </div>
        </div>

        <div class="enrollment-form" style="margin-top: 30px;">
          <h3 class="form-title">Step 1: Student Information</h3>

          <div class="form-section">
            <div class="form-row">
              <div class="form-group">
                <label for="studentId">Student ID</label>
                <input type="text" id="studentId" value="2023-12345" disabled>
              </div>
              <div class="form-group">
                <label for="enrollmentType">Enrollment Type</label>
                <select id="enrollmentType">
                  <option value="regular">Regular</option>
                  <option value="irregular">Irregular</option>
                  <option value="transferee">Transferee</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name</label>
                <input type="text" id="firstName" value="John">
              </div>
              <div class="form-group">
                <label for="middleName">Middle Name</label>
                <input type="text" id="middleName" value="Michael">
              </div>
              <div class="form-group">
                <label for="lastName">Last Name</label>
                <input type="text" id="lastName" value="Smith">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="birthdate">Birthdate</label>
                <input type="date" id="birthdate" value="2000-05-15">
              </div>
              <div class="form-group">
                <label for="gender">Gender</label>
                <select id="gender">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group full-width">
                <label for="address">Complete Address</label>
                <input type="text" id="address" value="123 Main Street, Anytown, CA 12345">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="emailAddress">Email Address</label>
                <input type="email" id="emailAddress" value="john.smith@example.com">
              </div>
              <div class="form-group">
                <label for="contactNumber">Contact Number</label>
                <input type="tel" id="contactNumber" value="(555) 123-4567">
              </div>
            </div>
          </div>

          <div class="buttons-container">
            <button class="widget-config-btn">
              <i class="fas fa-arrow-right"></i> Next: Subject Selection
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Generate Subject Schedule Inquiry
  function generateScheduleInquiry() {
    return `
      <div class="content-section">
        <div class="info-box">
          <i class="fas fa-info-circle"></i>
          <div>
            <p>You can view your class schedule for the current semester (2025 Spring) below.</p>
          </div>
        </div>

        <div class="schedule-filters" style="margin-bottom: 20px;">
          <div class="form-row">
            <div class="form-group">
              <label for="scheduleDay">Filter by Day</label>
              <select id="scheduleDay">
                <option value="all">All Days</option>
                <option value="monday">Monday</option>
                <option value="tuesday">Tuesday</option>
                <option value="wednesday">Wednesday</option>
                <option value="thursday">Thursday</option>
                <option value="friday">Friday</option>
                <option value="saturday">Saturday</option>
                <option value="sunday">Sunday</option>
              </select>
            </div>
            <div class="form-group">
              <label for="scheduleSubject">Filter by Subject</label>
              <select id="scheduleSubject">
                <option value="all">All Subjects</option>
                <option value="COMP 001">Introduction to Computing</option>
                <option value="COMP 002">Computer Programming</option>
                <option value="GEED 004">Mathematics in the Modern World</option>
                <option value="GEED 005">Purposive Communication</option>
                <option value="ITECH 101">Keyboaring and Documents Processing with Laboratory</option>
                <option value="ITECH 102">Basic Computer Hardware Servicing</option>
                <option value="CWTS 001">Civic Welfare Training Service 1</option>
                option value="PATHFIT 1">Physical Activity Towards Health and Fitness 1</option>
              </select>
            </div>
          </div>
        </div>

        <table class="modal-table">
          <thead>
            <tr>
              <th>Subject Code</th>
              <th>Description</th>
              <th>Section</th>
              <th>Units</th>
              <th>Schedule</th>
              <th>Room</th>
              <th>Instructor</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>COMP 001</td>
              <td>Introduction to Computing</td>
              <td>A</td>
              <td>3</td>
              <td>TH 10:30 am - 03:30 pm</td>
              <td>Room 301</td>
              <td>Prof. Crasco, Melania Melanie</td>
            </tr>
            <tr>
              <td>COMP 002</td>
              <td>Computer Programming</td>
              <td>B</td>
              <td>4</td>
              <td>WS 07:30 am - 10:00 am</td>
              <td>Room 405</td>
              <td>Prof. Malubay, Roel</td>
            </tr>
            <tr>
              <td>GEED 004</td>
              <td>Mathematics in the Modern World</td>
              <td>A</td>
              <td>3</td>
              <td>W 10:30 am - 01:30 pm</td>
              <td>Room 204</td>
              <td>Prof. Sevilla, Dennis Henry</td>
            </tr>
            <tr>
              <td>GEED 005</td>
              <td>Purposive Communication</td>
              <td>C</td>
              <td>4</td>
              <td>W 01:30 pm - 04:30 pm</td>
              <td>ITECH</td>
              <td>Prof. </td>
            </tr>
            <tr>
              <td>ITECH 101</td>
              <td>Keyboaring and Documents Processing with Laboratory</td>
              <td>B</td>
              <td>3</td>
              <td>S 03:00 pm - 08:00 pm</td>
              <td>ITECH</td>
              <td>Prof. Solano, Ma. Corazon</td>
            </tr>
             <tr>
              <td>ITECH 102</td>
              <td>Basic Computer Hardware Servicing</td>
              <td>B</td>
              <td>3</td>
              <td>TH 04:00 pm - 09:00 pm</td>
              <td>ITECH</td>
              <td>Prof. Dela Isla, Jonard John</td>
            </tr>
             <tr>
              <td>CWTS 001</td>
              <td>Civic Welfare Training Service 1</td>
              <td>B</td>
              <td>3</td>
              <td>Sun 08:00 am - 06:00 pm</td>
              <td>PUP MAIN</td>
              <td>Prof. Asis, Rechelle</td>
            </tr>
             <tr>
              <td>PATHFIT 1</td>
              <td>Physical Activity Towards Health and Fitness 1</td>
              <td>B</td>
              <td>3</td>
              <td>S 12:30 pm - 02:30 pm</td>
              <td>Gymnasium</td>
              <td>Guiriba, Ronald Alejo/td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colspan="3">Total Units</td>
              <td>16</td>
              <td colspan="3"></td>
            </tr>
          </tfoot>
        </table>

        <div class="weekly-schedule" style="margin-top: 30px;">
          <h3 class="content-subtitle">Weekly Schedule View</h3>
          <div class="weekly-table-container">
            <table class="schedule-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Monday</th>
                  <th>Tuesday</th>
                  <th>Wednesday</th>
                  <th>Thursday</th>
                  <th>Friday</th>
                  <th>Saturday</th>
                  <th>Sunday</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>8:00 - 9:00</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td>9:00 - 10:30</td>
                  <td></td>
                  <td class="scheduled-class math-class">Computer Programming<br>Room 301</td>
                  <td></td>
              
                </tr>
                <tr>
                  <td>10:30 - 11:00</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td>11:00 - 12:30</td>
                  <td></td>
                  <td class="scheduled-class physics-class">PHYS201<br>Room 405</td>
                  <td></td>
                  <td class="scheduled-class physics-class">PHYS201<br>Room 405</td>
                  <td></td>
                </tr>
                <tr>
                  <td>12:30 - 1:00</td>
                  <td colspan="5" class="break-time">LUNCH BREAK</td>
                </tr>
                <tr>
                  <td>1:00 - 2:30</td>
                  <td class="scheduled-class english-class">ENGL150<br>Room 204</td>
                  <td></td>
                  <td class="scheduled-class english-class">ENGL150<br>Room 204</td>
                  <td></td>
                  <td class="scheduled-class english-class">ENGL150<br>Room 204</td>
                </tr>
                <tr>
                  <td>2:30 - 3:00</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td>3:00 - 4:30</td>
                  <td></td>
                  <td class="scheduled-class cs-class">COMP220<br>Lab 101</td>
                  <td></td>
                  <td class="scheduled-class cs-class">COMP220<br>Lab 101</td>
                  <td class="scheduled-class pe-class" rowspan="2">PE100<br>Gymnasium</td>
                </tr>
                <tr>
                  <td>4:30 - 5:00</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

       <div style="margin-top: 20px;">
          <button onclick="window.print()" style="padding: 10px 20px; background-color: #2c3e50; color: white; border: none; cursor: pointer;">
            <i class="fas fa-print"></i> Download / Print Statement
          </button>
          <style>
      @media print {
        body {
          font-family: Arial, sans-serif;
          margin: 20px;
        }

        .content-section {
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
        }

        .form-row, .form-group, .info-box {
          display: none;
        }

        .modal-table {
          width: 100%;
          border-collapse: collapse;
        }

        .modal-table th, .modal-table td {
          border: 1px solid #ddd;
          padding: 8px;
        }

        .modal-table th {
          background-color: #f4f4f4;
        }

        button {
          display: none;
        }
      }
    </style>
    `;
  }

  // Generate Current Enrollment: list all students (names)
  function generateCurrentEnrollment() {
    const students = Array.isArray(USERS) ? USERS : [];
    const rows = students.map((u, i) => {
      const p = u.profile || {};
      const name = u.displayName || [p.firstName, p.middleName, p.lastName].filter(Boolean).join(' ');
      const gender = (p.gender || '').toString();
      const nat = p.nationality || '';
      const program = p.program || '';
      const year = p.yearLevel || '';
      const sid = p.studentId || '';
      return `
            <tr>
              <td>${i+1}</td>
              <td>${name}</td>
              <td>${u.username}</td>
              <td>${gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : ''}</td>
              <td>${nat}</td>
              <td>${program}</td>
              <td>${year}</td>
              <td>${sid}</td>
            </tr>`;
    }).join('');

    return `
      <div class="content-section">
        <div class="info-box">
          <i class="fas fa-users"></i>
          <div>
            <p>Current enrollment roster — list of all students.</p>
          </div>
        </div>

        <h3 class="content-subtitle" style="margin-top: 10px;">Student Roster</h3>

        <table class="modal-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Username</th>
              <th>Gender</th>
              <th>Nationality</th>
              <th>Program</th>
              <th>Year</th>
              <th>Student ID</th>
            </tr>
          </thead>
          <tbody>
${rows}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="8">Total students: ${students.length}</td>
            </tr>
          </tfoot>
        </table>
      </div>`;
  }

  // Generate College Grades Display
  function generateCollegeGradesDisplay() {
  return `
    <div class="content-section">
      <div class="info-box">
        <i class="fas fa-info-circle"></i>
        <div>
          <p>Below are your grades for the current semester (2025 Spring).</p>
        </div>
      </div>

      <div class="form-row" style="margin-bottom: 20px;">
        <div class="form-group">
          <label for="semesterSelect">Select Semester</label>
          <select id="semesterSelect">
            <option value="2025-2">Spring 2025 (Current)</option>
            <option value="2025-1">Fall 2024</option>
            <option value="2024-2">Spring 2024</option>
            <option value="2024-1">Fall 2023</option>
          </select>
        </div>
      </div>

      <table class="modal-table" style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <thead>
          <tr>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">Subject Code</th>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">Description</th>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">Units</th>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">Midterm</th>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">Final</th>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">Grade</th>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">Remarks</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">COMP 001</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Introduction to Computing</td>
            <td style="border: 1px solid #ddd; padding: 8px;">3</td>
            <td style="border: 1px solid #ddd; padding: 8px;">92</td>
            <td style="border: 1px solid #ddd; padding: 8px;">93</td>
            <td style="border: 1px solid #ddd; padding: 8px;">92.5 (A)</td>
            <td style="border: 1px solid #ddd; padding: 8px;"><span class="status-pill status-paid">Passed</span></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">COMP 002</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Computer Programming</td>
            <td style="border: 1px solid #ddd; padding: 8px;">3</td>
            <td style="border: 1px solid #ddd; padding: 8px;">87</td>
            <td style="border: 1px solid #ddd; padding: 8px;">89</td>
            <td style="border: 1px solid #ddd; padding: 8px;">88.0 (B+)</td>
            <td style="border: 1px solid #ddd; padding: 8px;"><span class="status-pill status-paid">Passed</span></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">GEED 004</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Mathematics in the Modern World</td>
            <td style="border: 1px solid #ddd; padding: 8px;">3</td>
            <td style="border: 1px solid #ddd; padding: 8px;">94</td>
            <td style="border: 1px solid #ddd; padding: 8px;">96</td>
            <td style="border: 1px solid #ddd; padding: 8px;">95.0 (A)</td>
            <td style="border: 1px solid #ddd; padding: 8px;"><span class="status-pill status-paid">Passed</span></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">GEED 005</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Purposive Communication</td>
            <td style="border: 1px solid #ddd; padding: 8px;">2</td>
            <td style="border: 1px solid #ddd; padding: 8px;">91</td>
            <td style="border: 1px solid #ddd; padding: 8px;">89</td>
            <td style="border: 1px solid #ddd; padding: 8px;">90.0 (A-)</td>
            <td style="border: 1px solid #ddd; padding: 8px;"><span class="status-pill status-paid">Passed</span></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">ITECH 101</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Keyboaring and Documents Processing with Laboratory</td>
            <td style="border: 1px solid #ddd; padding: 8px;">3</td>
            <td style="border: 1px solid #ddd; padding: 8px;">97</td>
            <td style="border: 1px solid #ddd; padding: 8px;">99</td>
            <td style="border: 1px solid #ddd; padding: 8px;">98.0 (A+)</td>
            <td style="border: 1px solid #ddd; padding: 8px;"><span class="status-pill status-paid">Passed</span></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">ITECH 102</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Basic Computer Hardware Servicing</td>
            <td style="border: 1px solid #ddd; padding: 8px;">3</td>
            <td style="border: 1px solid #ddd; padding: 8px;">97</td>
            <td style="border: 1px solid #ddd; padding: 8px;">99</td>
            <td style="border: 1px solid #ddd; padding: 8px;">98.0 (A+)</td>
            <td style="border: 1px solid #ddd; padding: 8px;"><span class="status-pill status-paid">Passed</span></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">CWTS 001</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Civic Welfare Training Service 1</td>
            <td style="border: 1px solid #ddd; padding: 8px;">2</td>
            <td style="border: 1px solid #ddd; padding: 8px;">97</td>
            <td style="border: 1px solid #ddd; padding: 8px;">99</td>
            <td style="border: 1px solid #ddd; padding: 8px;">98.0 (A+)</td>
            <td style="border: 1px solid #ddd; padding: 8px;"><span class="status-pill status-paid">Passed</span></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">PATHFIT 1</td>
            <td style="border: 1px solid #ddd; padding: 8px;">Physical Activity Towards Health and Fitness 1</td>
            <td style="border: 1px solid #ddd; padding: 8px;">2</td>
            <td style="border: 1px solid #ddd; padding: 8px;">97</td>
            <td style="border: 1px solid #ddd; padding: 8px;">99</td>
            <td style="border: 1px solid #ddd; padding: 8px;">98.0 (A+)</td>
            <td style="border: 1px solid #ddd; padding: 8px;"><span class="status-pill status-paid">Passed</span></td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="2" style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">Semester GPA</td>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">16</td>
            <td colspan="2"></td>
            <td style="border: 1px solid #ddd; padding: 8px; background-color: #f4f4f4;">92.7 (A)</td>
            <td></td>
          </tr>
        </tfoot>
      </table>

      <div style="margin-top: 20px; text-align: center;">
        <button onclick="window.print()" style="padding: 10px 20px; background-color: #2c3e50; color: white; border: none; cursor: pointer; font-size: 16px; border-radius: 5px;">
          <i class="fas fa-print"></i> Download / Print Statement
        </button>
      </div>
    </div>

    <style>
      @media print {
        body {
          font-family: Arial, sans-serif;
          margin: 20px;
        }

        .content-section {
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
        }

        .form-row, .form-group, .info-box {
          display: none;
        }

        .modal-table {
          width: 100%;
          border-collapse: collapse;
        }

        .modal-table th, .modal-table td {
          border: 1px solid #ddd;
          padding: 8px;
        }

        .modal-table th {
          background-color: #f4f4f4;
        }

        button {
          display: none;
        }
      }
    </style>
  `;
}


  // Generate Grade Completion Request
  function generateGradeCompletionRequest() {
    return `
      <div class="content-section">
        <div class="info-box">
          <i class="fas fa-info-circle"></i>
          <div>
            <p>Use this form to request grade completion for subjects with incomplete marks.</p>
          </div>
        </div>
  
        <div class="alert-box">
          <i class="fas fa-exclamation-circle"></i>
          <div>
            <p><strong>Important Notice:</strong></p>
            <p>Grade completion requests must be submitted within 30 days of grade posting. Processing may take up to 5 working days.</p>
          </div>
        </div>
  
        <div class="grade-completion-form" style="margin-top: 30px;">
          <h3 class="form-title">Grade Completion Request Form</h3>
  
          <div class="form-section">
            <div class="form-row">
              <div class="form-group">
                <label for="subjectSelect">Select Subject</label>
                <select id="subjectSelect">
                  <option value="">-- Select a subject --</option>
                  <option value="math">Mathematics 101</option>
                  <option value="physics">Physics 201</option>
                  <option value="english">English Literature</option>
                  <option value="cs">Computer Science</option>
                </select>
              </div>
              <div class="form-group">
                <label for="semesterSelect">Semester & Year</label>
                <select id="semesterSelect">
                  <option value="2025">2025 (Current)</option>
                  <option value="2024">2024</option>
                </select>
              </div>
            </div>
  
            <div class="form-row">
  <div class="form-group">
    <label for="instructorName">Instructor Name</label>
    <select id="instructorName">
      <option value="">-- Select instructor --</option>
      <option value="Prof. Ariana-Butera (Mathematics 101)">Prof. Ariana-Butera (Mathematics 101)</option>
      <option value="Dr. Abel-Tesfaye (Physics 201)">Dr. Abel-Tesfaye (Physics 201)</option>
      <option value="Prof. Aubrey-Graham (English Literature)">Prof. Aubrey-Graham (English Literature)</option>
      <option value="Dr. Elizabeth-Grant (Computer Science)">Dr. Elizabeth-Grant (Computer Science)</option>
      <option value="Coach Ashton-Simmonds (Physical Education)">Coach Ashton-Simmonds (Physical Education)</option>
    </select>
  </div>
</div>
  
            <div class="form-row">
              <div class="form-group">
                <label for="reasonSelect">Reason for Request</label>
                <select id="reasonSelect">
                  <option value="">-- Select a reason --</option>
                  <option value="incomplete">Incomplete Requirements</option>
                  <option value="missed">Missed Final Examination</option>
                  <option value="error">Error in Grade Entry</option>
                  <option value="other">Other (Specify Below)</option>
                </select>
              </div>
            </div>
  
            <div class="form-row">
              <div class="form-group full-width">
                <label for="requestDetails">Details of Request</label>
                <textarea id="requestDetails" rows="4" placeholder="Please provide detailed information about your grade completion request"></textarea>
              </div>
            </div>
  
            <div class="form-row">
              <div class="form-group full-width">
                <label for="supportingDocs">Supporting Documents</label>
                <input type="file" id="supportingDocs" multiple accept=".pdf,.jpg,.png" style="display:none;" />
                <div class="file-upload-container" onclick="document.getElementById('supportingDocs').click()">
                  <button class="file-upload-btn" type="button">
                    <i class="fas fa-cloud-upload-alt"></i> Upload Files
                  </button>
                  <span class="file-upload-text" id="fileUploadText">No files selected</span>
                </div>
                <div class="file-upload-note">Accepted formats: PDF, JPG, PNG (Max size: 5MB per file)</div>
              </div>
            </div>
          </div>
  
          <div class="buttons-container">
            <button class="widget-config-btn" style="background-color: #e0e0e0; color: #546e7a;" onclick="saveDraft()">
              <i class="fas fa-save"></i> Save Draft
            </button>
            <button class="widget-config-btn" onclick="submitGradeCompletionRequest()">
              <i class="fas fa-paper-plane"></i> Submit Request
            </button>
          </div>
        </div>
  
        <div class="previous-requests" style="margin-top: 40px;">
          <h3 class="content-subtitle">Previous Requests</h3>
  
          <table class="modal-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Subject</th>
                <th>Semester</th>
                <th>Submission Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>REQ-2024-001</td>
                <td>Computer Science</td>
                <td>Fall 2024</td>
                <td>Dec 20, 2024</td>
                <td><span class="status-pill status-paid">Approved</span></td>
                <td><button class="action-btn"><i class="fas fa-eye"></i> View</button></td>
              </tr>
              <tr>
                <td>REQ-2024-002</td>
                <td>Physics 201</td>
                <td>Fall 2024</td>
                <td>Dec 15, 2024</td>
                <td><span class="status-pill status-pending">Pending</span></td>
                <td><button class="action-btn"><i class="fas fa-eye"></i> View</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Show selected file names
document.addEventListener('change', function (e) {
  if (e.target && e.target.id === 'supportingDocs') {
    const files = Array.from(e.target.files);
    const fileNames = files.length > 0 ? files.map(f => f.name).join(', ') : 'No files selected';
    document.getElementById('fileUploadText').textContent = fileNames;
  }
});

// Save Draft
function saveDraft() {
  const draftData = collectFormData();
  console.log('Draft saved:', draftData);
  alert("Draft saved successfully (in console for now).");
}

// Submit Request
function submitGradeCompletionRequest() {
  const data = collectFormData();

  // Basic validation
  if (!data.subject || !data.semester || !data.instructor || !data.reason) {
    alert("Please complete all required fields.");
    return;
  }

  // Confirm submission
  if (!confirm("Do you want to submit this grade completion request?")) return;

  // Simulated submission
  console.log("Submitted Data:", data);
  alert("Grade completion request submitted successfully!");
}

// Helper to collect all form values
function collectFormData() {
  const fileInput = document.getElementById('supportingDocs');
  const files = fileInput ? Array.from(fileInput.files).map(f => f.name) : [];

  return {
    subject: document.getElementById('subjectSelect').value,
    semester: document.getElementById('semesterSelect').value,
    instructor: document.getElementById('instructorName').value,
    date: document.getElementById('submissionDate').value,
    reason: document.getElementById('reasonSelect').value,
    details: document.getElementById('requestDetails').value,
    attachments: files
  };
}


  // Generate Change Password
  function generateChangePassword() {
    return `
      <div class="content-section">
        <div class="info-box">
          <i class="fas fa-info-circle"></i>
          <div>
            <p>Update your account password below. For security purposes, you'll need to enter your current password.</p>
          </div>
        </div>

        <div class="password-form" style="margin-top: 30px;">
          <h3 class="form-title">Change Password</h3>

          <div class="form-section">
            <div class="form-row">
              <div class="form-group full-width">
                <label for="currentPassword">Current Password</label>
                <input type="password" id="currentPassword" placeholder="Enter your current password">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group full-width">
                <label for="newPassword">New Password</label>
                <input type="password" id="newPassword" placeholder="Enter your new password">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group full-width">
                <label for="confirmPassword">Confirm New Password</label>
                <input type="password" id="confirmPassword" placeholder="Confirm your new password">
              </div>
            </div>
          </div>

          <div class="password-strength" style="margin: 20px 0;">
            <div class="strength-label">Password Strength:</div>
            <div class="strength-meter">
              <div class="strength-bar" style="width: 0%; background-color: #e0e0e0;"></div>
            </div>
            <div class="strength-text">Weak</div>
          </div>

          <div class="info-box">
            <i class="fas fa-shield-alt"></i>
            <div>
              <p><strong>Password Requirements:</strong></p>
              <ul style="margin-top: 5px; padding-left: 20px;">
                <li>At least 8 characters long</li>
                <li>Include at least one uppercase letter</li>
                <li>Include at least one number</li>
                <li>Include at least one special character</li>
                <li>Cannot be the same as your previous 3 passwords</li>
              </ul>
            </div>
          </div>

          <div class="buttons-container" style="margin-top: 20px;">
            <button class="widget-config-btn">
              <i class="fas fa-key"></i> Update Password
            </button>
          </div>
        </div>

        <div class="password-history" style="margin-top: 40px;">
          <h3 class="content-subtitle">Password Change History</h3>

          <table class="modal-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>IP Address</th>
                <th>Device</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>January 15, 2025</td>
                <td>10:30 AM</td>
                <td>192.168.1.105</td>
                <td>Windows PC (Chrome)</td>
              </tr>
              <tr>
                <td>November 5, 2024</td>
                <td>3:45 PM</td>
                <td>192.168.1.232</td>
                <td>iPhone (Safari)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Generate Profile Settings
  function generateProfileSettings() {
    return `
      <div class="content-section">
        <div class="info-box">
          <i class="fas fa-info-circle"></i>
          <div>
            <p>Manage your profile settings and preferences below.</p>
          </div>
        </div>

        <div class="profile-settings-container">
          <div class="profile-sidebar">
            <div class="profile-avatar-large">
              <img src="data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 50' width='50' height='50'%3e%3ccircle cx='25' cy='25' r='25' fill='%234285F4'/%3e%3ccircle cx='25' cy='18' r='7' fill='white'/%3e%3cpath d='M40,42c0-8.3-6.7-15-15-15s-15,6.7-15,15' fill='white'/%3e%3c/svg%3e" alt="Profile">
              <button class="change-avatar-btn">
                <i class="fas fa-camera"></i>
              </button>
            </div>

            <div class="profile-nav">
              <button class="profile-nav-item active">
                <i class="fas fa-user"></i> Personal Information
              </button>
              <button class="profile-nav-item">
                <i class="fas fa-mobile-alt"></i> Connected Devices
              </button>
            </div>
          </div>

          <div class="profile-content">
            <h3 class="section-title">Personal Information</h3>

            <div class="form-section">
              <div class="form-row">
                <div class="form-group">
                  <label for="profileFirstName">First Name</label>
                  <input type="text" id="profileFirstName" value="John">
                </div>
                <div class="form-group">
                  <label for="profileMiddleName">Middle Name</label>
                  <input type="text" id="profileMiddleName" value="Michael">
                </div>
                <div class="form-group">
                  <label for="profileLastName">Last Name</label>
                  <input type="text" id="profileLastName" value="Smith">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="profileBirthdate">Birthdate</label>
                  <input type="date" id="profileBirthdate" value="2000-05-15">
                </div>
                <div class="form-group">
                  <label for="profileGender">Gender</label>
                  <select id="profileGender" disabled>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="profileNationality">Nationality</label>
                  <input type="text" id="profileNationality" value="American" disabled>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group full-width">
                  <label for="profileAddress">Complete Address</label>
                  <input type="text" id="profileAddress" value="123 Main Street, Anytown, CA 12345">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="profileEmail">Email Address</label>
                  <input type="email" id="profileEmail" value="john.smith@example.com">
                </div>
                <div class="form-group">
                  <label for="profilePhone">Phone Number</label>
                  <input type="tel" id="profilePhone" value="(555) 123-4567">
                </div>
                <div class="form-group">
                  <label for="profileEmergencyContact">Emergency Contact</label>
                  <input type="tel" id="profileEmergencyContact" value="(555) 987-6543">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="profileProgram">Program/Course</label>
                  <input type="text" id="profileProgram" value="Bachelor of Science in Computer Science" disabled>
                </div>
                <div class="form-group">
                  <label for="profileYearLevel">Year Level</label>
                  <input type="text" id="profileYearLevel" value="2nd Year" disabled>
                </div>
                <div class="form-group">
                  <label for="profileStudentId">Student ID</label>
                  <input type="text" id="profileStudentId" value="2023-12345" disabled>
                </div>
              </div>
            </div>

            <div class="buttons-container">
              <button class="widget-config-btn" style="background-color: #e0e0e0; color: #546e7a;">
                <i class="fas fa-times"></i> Cancel
              </button>
              <button class="widget-config-btn">
                <i class="fas fa-save"></i> Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Generate Modal Content
  function generateModalContent(contentId) {
    if (contentId === 'payment-center') {
      return `
        <p>Please select a payment method and enter the amount to pay:</p>
        <div style="margin: 20px 0;">
          <label for="paymentAmount">Payment Amount (PHP):</label>
          <input type="number" id="paymentAmount" min="100" value="5000" style="padding: 8px; width: 150px; margin-left: 10px;">
        </div>

        <div style="margin: 20px 0;">
          <div style="margin-bottom: 10px;"><strong>Payment Method:</strong></div>
          <div style="display: flex; gap: 15px; flex-wrap: wrap;">
            <div style="padding: 15px; border: 1px solid #e0e0e0; border-radius: 5px; width: 120px; text-align: center; cursor: pointer;">
              <i class="fas fa-credit-card" style="font-size: 24px; color: #1a73e8; margin-bottom: 10px;"></i>
              <div>Credit Card</div>
            </div>
            <div style="padding: 15px; border: 1px solid #e0e0e0; border-radius: 5px; width: 120px; text-align: center; cursor: pointer;">
              <i class="fas fa-university" style="font-size: 24px; color: #1a73e8; margin-bottom: 10px;"></i>
              <div>Bank Transfer</div>
            </div>
            <div style="padding: 15px; border: 1px solid #e0e0e0; border-radius: 5px; width: 120px; text-align: center; cursor: pointer;">
              <i class="fas fa-building" style="font-size: 24px; color: #1a73e8; margin-bottom: 10px;"></i>
              <div>Over the Counter</div>
            </div>
            <div style="padding: 15px; border: 1px solid #e0e0e0; border-radius: 5px; width: 120px; text-align: center; cursor: pointer;">
              <i class="fas fa-mobile-alt" style="font-size: 24px; color: #1a73e8; margin-bottom: 10px;"></i>
              <div>Mobile Payment</div>
            </div>
          </div>
        </div>

        <table class="modal-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tuition Fee</td>
              <td>₱20,000.00</td>
            </tr>
            <tr>
              <td>Miscellaneous Fee</td>
              <td>₱5,000.00</td>
            </tr>
            <tr>
              <td>Laboratory Fee</td>
              <td>₱3,500.00</td>
            </tr>
            <tr>
              <td>Development Fee</td>
              <td>₱2,500.00</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td>Total</td>
              <td>₱31,000.00</td>
            </tr>
            <tr>
              <td>Amount Paid</td>
              <td>₱18,500.00</td>
            </tr>
            <tr>
              <td>Balance</td>
              <td>₱16,000.00</td>
            </tr>
          </tfoot>
        </table>
      `;
    } else if (contentId === 'grade-completion') {
      return `
        <p>Fill out this form to request grade completion for a subject:</p>

        <div style="margin: 20px 0;">
          <label for="subjectSelect">Select Subject:</label>
          <select id="subjectSelect" style="padding: 8px; width: 100%; margin-top: 5px;">
            <option value="math">Mathematics 101</option>
            <option value="physics">Physics 201</option>
            <option value="english">English Literature</option>
            <option value="cs">Computer Science</option>
          </select>
        </div>

        <div style="margin: 20px 0;">
          <label for="instructorName">Instructor Name:</label>
          <input type="text" id="instructorName" style="padding: 8px; width: 100%; margin-top: 5px;">
        </div>

        <div style="margin: 20px 0;">
          <label for="reasonSelect">Reason for Request:</label>
          <select id="reasonSelect" style="padding: 8px; width: 100%; margin-top: 5px;">
            <option value="incomplete">Incomplete Requirements</option>
            <option value="missed">Missed Final Examination</option>
            <option value="error">Error in Grade Entry</option>
            <option value="other">Other (Specify Below)</option>
          </select>
        </div>

        <div style="margin: 20px 0;">
          <label for="requestDetails">Additional Details:</label>
          <textarea id="requestDetails" rows="4" style="padding: 8px; width: 100%; margin-top: 5px; resize: vertical;"></textarea>
        </div>

        <div class="alert-box">
          <i class="fas fa-exclamation-circle"></i>
          <div>
            <p><strong>Important Notice:</strong></p>
            <p>Grade completion requests must be submitted within 30 days of grade posting. Processing may take up to 5 working days.</p>
          </div>
        </div>
      `;
    } else if (contentId === 'change-password') {
      return `
        <p>Update your account password below:</p>

        <div style="margin: 20px 0;">
          <label for="currentPassword">Current Password:</label>
          <input type="password" id="currentPassword" style="padding: 8px; width: 100%; margin-top: 5px;">
        </div>

        <div style="margin: 20px 0;">
          <label for="newPassword">New Password:</label>
          <input type="password" id="newPassword" style="padding: 8px; width: 100%; margin-top: 5px;">
        </div>

        <div style="margin: 20px 0;">
          <label for="confirmPassword">Confirm New Password:</label>
          <input type="password" id="confirmPassword" style="padding: 8px; width: 100%; margin-top: 5px;">
        </div>

        <div class="info-box">
          <i class="fas fa-shield-alt"></i>
          <div>
            <p><strong>Password Requirements:</strong></p>
            <ul style="margin-top: 5px; padding-left: 20px;">
              <li>At least 8 characters long</li>
              <li>Include at least one uppercase letter</li>
              <li>Include at least one number</li>
              <li>Include at least one special character</li>
            </ul>
          </div>
        </div>
      `;
    } else if (contentId === 'teacher-evaluation') {
      return `
        <p>Please fill out the form to evaluate a teacher's performance:</p>
    
        <div style="margin: 20px 0;">
          <label for="teacherName"><strong>Teacher's Name:</strong></label><br>
          <select id="teacherName" style="width: 100%; padding: 8px; margin-top: 5px;">
            <option value="Prof. Ariana-Butera">Prof. Ariana-Butera (Mathematics 101)</option>
            <option value="Dr. Abel-Tesfaye">Dr. Abel-Tesfaye (Physics 201)</option>
            <option value="Prof. Aubrey-Graham">Prof. Aubrey-Graham (English Literature)</option>
            <option value="Dr. Elizabeth-Grant">Dr. Elizabeth-Grant (Computer Science)</option>
            <option value="Coach Ashton-Simmonds">Coach Ashton-Simmonds (Physical Education)</option>
          </select>
        </div>
    
        <div style="margin: 20px 0;">
          <label for="subjectTaught"><strong>Subject(s) Taught:</strong></label><br>
          <select id="subjectTaught" style="width: 100%; padding: 8px; margin-top: 5px;">
            <option value="MATH101">Mathematics 101</option>
            <option value="PHYS201">Physics 201</option>
            <option value="ENGL150">English Literature</option>
            <option value="COMP220">Computer Science</option>
            <option value="PE100">Physical Education</option>
          </select>
        </div>
    
        <div style="margin: 20px 0;">
          <table class="modal-table">
            <thead>
              <tr>
                <th>Criteria</th>
                <th>Rating (1-5)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Clarity of Instruction</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Subject Knowledge</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Classroom Management</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Approachability</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Punctuality</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
            </tbody>
          </table>
        </div>
    
        <div style="margin-top: 20px;">
          <label for="comments"><strong>Additional Comments:</strong></label><br>
          <textarea id="comments" rows="4" style="width: 100%; padding: 10px; margin-top: 8px;"></textarea>
        </div>
      `;

    
    } else if (contentId === 'evaluation-report') { 
      return `
        <p>Please fill out the form to evaluate the individual's performance:</p>
    
        <div style="margin: 20px 0;">
          <label for="individualName"><strong>Full Name:</strong></label><br>
          <input type="text" id="individualName" placeholder="Enter full name" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin: 20px 0;">
          <label for="roleOrPosition"><strong>Role/Position:</strong></label><br>
          <input type="text" id="roleOrPosition" placeholder="e.g. Student, Team Leader, Employee" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin: 20px 0;">
          <table class="modal-table">
            <thead>
              <tr>
                <th>Criteria</th>
                <th>Rating (1-5)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Work Quality / Academic Performance</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Communication Skills</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Teamwork / Collaboration</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Initiative / Participation</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Reliability / Responsibility</td>
                <td><input type="number" min="1" max="5" value="3" style="width: 60px; padding: 5px;"></td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }else if (contentId === 'document-request') {
      return `
        <p>Please fill out the form to request official documents:</p>
    
        <div style="margin: 20px 0;">
          <label for="fullName"><strong>Full Name:</strong></label><br>
          <input type="text" id="fullName" placeholder="Enter your full name" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin: 20px 0;">
          <label for="studentId"><strong>Student ID / Reference No.:</strong></label><br>
          <input type="text" id="studentId" placeholder="Enter your student ID or reference number" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin: 20px 0;">
          <label><strong>Select Document(s) to Request:</strong></label>
          <table class="modal-table" style="margin-top: 10px;">
            <thead>
              <tr>
                <th>Document</th>
                <th>Price (PHP)</th>
                <th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Transcript of Records</td>
                <td>₱150.00</td>
                <td><input type="number" min="0" value="0" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Certificate of Enrollment</td>
                <td>₱100.00</td>
                <td><input type="number" min="0" value="0" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Good Moral Certificate</td>
                <td>₱80.00</td>
                <td><input type="number" min="0" value="0" style="width: 60px; padding: 5px;"></td>
              </tr>
              <tr>
                <td>Diploma (Certified Copy)</td>
                <td>₱200.00</td>
                <td><input type="number" min="0" value="0" style="width: 60px; padding: 5px;"></td>
              </tr>
            </tbody>
          </table>
        </div>
    
        <div style="margin: 20px 0;">
          <label for="pickupDate"><strong>Preferred Pickup Date:</strong></label><br>
          <input type="date" id="pickupDate" style="padding: 8px; width: 100%; margin-top: 5px;">
        </div>
    
        <div class="info-box">
          <i class="fas fa-info-circle"></i>
          <div>
            <p><strong>Note:</strong> Please allow 3–5 working days for processing. Make sure all details are correct before submitting your request.</p>
          </div>
        </div>  
      `;
    } else if (contentId === 'school-map') {
      return `
        <p>Please explore the school campus map below:</p>
    
        <div style="margin: 20px 0;">
          <label for="mapDescription"><strong>Map Description:</strong></label><br>
          <input type="text" id="mapDescription" placeholder="Describe the map or campus" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <!-- Embed the Google Map -->
        <div style="width: 100%; height: 400px; overflow: hidden;">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d1695.2286645290735!2d121.01069318114854!3d14.598257995447142!3m2!1i1024!2i768!4f13.1!2m1!1spup%20sta%20mesa%20map!5e0!3m2!1sen!2sph!4v1764169041405!5m2!1sen!2sph"
            width="100%" 
            height="400" 
            style="border:0;" 
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
    
        <p style="font-size: 14px; color: #555;">You can zoom in and out of the map using the controls. Explore the campus by interacting with the map.</p>
      `;
    }else if (contentId === 'account-statement') {
      return `
        <p>Please review your Statement of Account below:</p>
    
        <table class="modal-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tuition Fee</td>
              <td>₱20,000.00</td>
            </tr>
            <tr>
              <td>Miscellaneous Fee</td>
              <td>₱5,000.00</td>
            </tr>
            <tr>
              <td>Laboratory Fee</td>
              <td>₱3,500.00</td>
            </tr>
            <tr>
              <td>Development Fee</td>
              <td>₱2,500.00</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td><strong>Total</strong></td>
              <td><strong>₱31,000.00</strong></td>
            </tr>
            <tr>
              <td>Amount Paid</td>
              <td>₱18,500.00</td>
            </tr>
          </tfoot>
        </table>
    
        <div style="margin-top: 20px;">
          <button onclick="window.print()" style="padding: 10px 20px; background-color: #2c3e50; color: white; border: none; cursor: pointer;">
            <i class="fas fa-print"></i> Download / Print Statement
          </button>
        </div>
        
      `;
    } else if (contentId === 'payment-report') {
      return `
        <p>View your detailed payment history below:</p>
    
        <div style="margin: 20px 0;">
          <label for="reportDateRange"><strong>Date Range:</strong></label><br>
          <input type="date" id="startDate" style="padding: 8px; margin-right: 10px;">
          to
          <input type="date" id="endDate" style="padding: 8px; margin-left: 10px;">
        </div>
    
        <table class="modal-table" style="margin-top: 20px;">
          <thead>
            <tr>
              <th>Date</th>
              <th>Reference No.</th>
              <th>Payment Method</th>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2025-01-15</td>
              <td>REF123456</td>
              <td>Credit Card</td>
              <td>Tuition Fee - 1st Installment</td>
              <td>₱10,000.00</td>
            </tr>
            <tr>
              <td>2025-02-20</td>
              <td>REF789012</td>
              <td>Bank Transfer</td>
              <td>Miscellaneous Fee</td>
              <td>₱5,000.00</td>
            </tr>
            <tr>
              <td>2025-03-05</td>
              <td>REF345678</td>
              <td>Mobile Payment</td>
              <td>Laboratory Fee</td>
              <td>₱3,500.00</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colspan="4"><strong>Total Paid</strong></td>
              <td><strong>₱18,500.00</strong></td>
            </tr>
          </tfoot>
        </table>
    
        <p style="font-size: 13px; color: #777; margin-top: 10px;">
          This report summarizes all completed transactions. For official receipts, please visit the registrar's office.
        </p>
      `;
    }else if (contentId === 'student-maintenance') {
      return `
        <p>Please fill out the form to update or view a student's information:</p>
    
        <div style="margin: 20px 0;">
          <label for="studentName"><strong>Student's Name:</strong></label><br>
          <input type="text" id="studentName" placeholder="Enter student's full name" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin: 20px 0;">
          <label for="studentId"><strong>Student ID:</strong></label><br>
          <input type="text" id="studentId" placeholder="Enter student ID" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin: 20px 0;">
          <label for="dateOfBirth"><strong>Date of Birth:</strong></label><br>
          <input type="date" id="dateOfBirth" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin: 20px 0;">
          <label for="programEnrolled"><strong>Program Enrolled:</strong></label><br>
          <input type="text" id="programEnrolled" placeholder="e.g. BS Psychology, BS Nursing" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin: 20px 0;">
          <label for="yearLevel"><strong>Year Level:</strong></label><br>
          <select id="yearLevel" style="width: 100%; padding: 8px; margin-top: 5px;">
            <option value="1st">1st Year</option>
            <option value="2nd">2nd Year</option>
            <option value="3rd">3rd Year</option>
            <option value="4th">4th Year</option>
            <option value="5th">5th Year</option>
          </select>
        </div>
    
        <div style="margin: 20px 0;">
          <label for="contactNumber"><strong>Contact Number:</strong></label><br>
          <input type="text" id="contactNumber" placeholder="Enter contact number" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin-top: 20px;">
          <label for="address"><strong>Address:</strong></label><br>
          <textarea id="address" rows="4" style="width: 100%; padding: 10px; margin-top: 8px;"></textarea>
        </div>
    
        <div style="margin-top: 20px;">
          <label for="emergencyContact"><strong>Emergency Contact Name:</strong></label><br>
          <input type="text" id="emergencyContact" placeholder="Enter emergency contact name" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
    
        <div style="margin-top: 20px;">
          <label for="emergencyContactNumber"><strong>Emergency Contact Number:</strong></label><br>
          <input type="text" id="emergencyContactNumber" placeholder="Enter emergency contact number" style="width: 100%; padding: 8px; margin-top: 5px;">
        </div>
      `;
    }else if (contentId === 'registration-cert') {
      return `
        <p><strong>Registration Certificate</strong></p>
    
        <div style="margin: 20px 0;">
          <p><strong>Student Name:</strong> John Doe</p>
          <p><strong>Student ID:</strong> 2025-0001</p>
          <p><strong>Program:</strong> BS Computer Science</p>
          <p><strong>Miscellaneous Fee Paid:</strong> ₱5,000.00</p>
        </div>
    
        <p>This is to certify that the student is officially enrolled for the current semester (Spring 2025).</p>
    
        <table class="modal-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tuition Fee</td>
              <td>₱20,000.00</td>
            </tr>
            <tr>
              <td>Miscellaneous Fee</td>
              <td>₱5,000.00</td>
            </tr>
            <tr>
              <td>Laboratory Fee</td>
              <td>₱3,500.00</td>
            </tr>
            <tr>
              <td>Development Fee</td>
              <td>₱2,500.00</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td><strong>Total</strong></td>
              <td><strong>₱31,000.00</strong></td>
            </tr>
            <tr>
              <td>Amount Paid</td>
              <td>₱18,500.00</td>
            </tr>
          </tfoot>
        </table>
    
        <div style="margin-top: 30px;">
          <p><strong>Course Schedule:</strong></p>
          <table class="modal-table">
            <thead>
              <tr>
                <th>Subject Code</th>
                <th>Description</th>
                <th>Section</th>
                <th>Units</th>
                <th>Schedule</th>
                <th>Room</th>
                <th>Instructor</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>COMP 001</td>
                <td>Introduction to Computing</td>
                <td>Major</td>
                <td>3</td>
                <td>TH 10:30am - 03:30pm</td>
                <td>Room 301</td>
                <td>Prof. Crasco, Melania Melanie</td>
              </tr>
              <tr>
                <td>PHYS201</td>
                <td>Physics 201</td>
                <td>B</td>
                <td>4</td>
                <td>TTh 11:00AM - 12:30PM</td>
                <td>Room 405</td>
                <td>Dr. Abel-Tesfaye</td>
              </tr>
              <tr>
                <td>ENGL150</td>
                <td>English Literature</td>
                <td>A</td>
                <td>3</td>
                <td>MWF 1:00PM - 2:30PM</td>
                <td>Room 204</td>
                <td>Prof. Aubrey-Graham</td>
              </tr>
              <tr>
                <td>COMP220</td>
                <td>Computer Science</td>
                <td>C</td>
                <td>4</td>
                <td>TTh 3:00PM - 4:30PM</td>
                <td>Lab 101</td>
                <td>Dr. Elizabeth-Grant</td>
              </tr>
              <tr>
                <td>PE100</td>
                <td>Physical Education</td>
                <td>B</td>
                <td>2</td>
                <td>F 3:00PM - 5:00PM</td>
                <td>Gymnasium</td>
                <td>Coach Ashton-Simmonds</td>
              </tr>
            </tbody>
          </table>
          
          <p><strong>Total Units:</strong> 16</p>
        </div>
    
        <div style="margin-top: 20px;">
          <button onclick="window.print()" style="padding: 10px 20px; background-color: #2c3e50; color: white; border: none; cursor: pointer;">
            <i class="fas fa-print"></i> Download / Print Certificate
          </button>
        </div>
    
        <p style="font-size: 13px; color: #777; margin-top: 10px;">
          This certificate confirms that the student is registered for the current semester. For further inquiries, please contact the registrar's office.
        </p>
      `;
    }else if (contentId === 'medical-record') {
      return `
        <style>
          @media print {
            body {
              font-family: Arial, sans-serif;
            }
            .content-section {
              margin: 20px;
              padding: 20px;
              border: 1px solid #ccc;
            }
            table {
              width: 100%;
              margin-top: 20px;
              border-collapse: collapse;
            }
            table th, table td {
              border: 1px solid #ddd;
              padding: 8px;
              text-align: left;
            }
            table th {
              background-color: #f2f2f2;
            }
            button {
              display: none; /* Hide print button during print */
            }
          }
        </style>
    
        <div class="content-section">
    
          <!-- Student Information Table -->
          <table class="modal-table">
            <thead>
              <tr>
                <th colspan="2">Student Information</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Name</strong></td>
                <td>John Doe</td>
              </tr>
              <tr>
                <td><strong>Student ID</strong></td>
                <td>2025-0001</td>
              </tr>
              <tr>
                <td><strong>Course</strong></td>
                <td>BS Computer Science</td>
              </tr>
              <tr>
                <td><strong>Date of Birth</strong></td>
                <td>2002-05-14</td>
              </tr>
              <tr>
                <td><strong>Blood Type</strong></td>
                <td>O+</td>
              </tr>
              <tr>
                <td><strong>Contact Number</strong></td>
                <td>0917-000-0000</td>
              </tr>
            </tbody>
          </table>
    
          <!-- Medical History Table -->
          <table class="modal-table">
            <thead>
              <tr>
                <th colspan="4">Medical History</th>
              </tr>
              <tr>
                <th>Condition</th>
                <th>Diagnosis Date</th>
                <th>Treatment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Asthma</td>
                <td>2018-08-12</td>
                <td>Inhaler Prescription</td>
                <td>Stable</td>
              </tr>
              <tr>
                <td>Chickenpox</td>
                <td>2010-03-25</td>
                <td>Self-treatment</td>
                <td>Recovered</td>
              </tr>
              <tr>
                <td>Allergic Rhinitis</td>
                <td>2023-01-10</td>
                <td>Antihistamines</td>
                <td>Under Control</td>
              </tr>
            </tbody>
          </table>
    
          <!-- Allergies Table -->
          <table class="modal-table">
            <thead>
              <tr>
                <th colspan="2">Allergies</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Penicillin</td>
                <td></td>
              </tr>
              <tr>
                <td>Peanuts</td>
                <td></td>
              </tr>
            </tbody>
          </table>
    
          <!-- Emergency Contact Table -->
          <table class="modal-table">
            <thead>
              <tr>
                <th colspan="2">Emergency Contact</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Name</strong></td>
                <td>Jane Doe</td>
              </tr>
              <tr>
                <td><strong>Relationship</strong></td>
                <td>Mother</td>
              </tr>
              <tr>
                <td><strong>Contact Number</strong></td>
                <td>0917-111-1111</td>
              </tr>
            </tbody>
          </table>
    
          <!-- Checkup Dates Table -->
          <table class="modal-table">
            <thead>
              <tr>
                <th colspan="2">Medical Checkup Dates</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Last Checkup Date</strong></td>
                <td>2025-04-15</td>
              </tr>
              <tr>
                <td><strong>Next Checkup Date</strong></td>
                <td>2025-10-15</td>
              </tr>
            </tbody>
          </table>
    
          <!-- Print Button -->
          <div style="margin-top: 30px;">
            <button onclick="window.print()" style="padding: 10px 20px; background-color: #2c3e50; color: white; border: none; cursor: pointer;">
              <i class="fas fa-print"></i> Download / Print Medical Record
            </button>
          </div>
    
          <p style="font-size: 13px; color: #777; margin-top: 10px;">
            This medical record is a summary of your health history. For more detailed information, please visit the health services office.
          </p>
        </div>
      `;
    }
    
    
    
    
    
    
    
    
    
    
    
    
    
  }

  
  // Function to get icon class for a content ID
  function getIconForContentId(contentId) {
    const iconMap = {
      'dashboard': 'fas fa-tachometer-alt',
      'account-statement': 'fas fa-file-invoice-dollar',
      'payment-report': 'fas fa-receipt',
      'payment-center': 'fas fa-credit-card',
      'student-maintenance': 'fas fa-user-edit',
      'grade-display': 'fas fa-chart-bar',
      'online-enrollment': 'fas fa-user-plus',
      'registration-cert': 'fas fa-certificate',
      'schedule-inquiry': 'fas fa-calendar-alt',
      'current-enrollment': 'fas fa-clipboard-list',
      'school-map': 'fas fa-map-marked-alt',
      'evaluation-report': 'fas fa-chart-line',
      'teacher-evaluation': 'fas fa-chalkboard-teacher',
      'grades-display': 'fas fa-graduation-cap',
      'grade-completion': 'fas fa-tasks',
      'medical-record': 'fas fa-notes-medical',
      'change-password': 'fas fa-key',
      'profile-settings': 'fas fa-user-cog',
      'default': 'fas fa-file-alt'
    };

    return iconMap[contentId] || iconMap['default'];
  }

  // Generate Dashboard Content
  function generateDashboardContent() {
    return `
      <div class="dashboard-grid">
        <div class="widget upcoming-widget">
          <div class="widget-header">
            <h3 class="widget-title"><i class="fas fa-clock"></i> Upcoming Deadlines</h3>
            <div class="widget-controls">
              <button class="widget-btn"><i class="fas fa-sync-alt"></i></button>
            </div>
          </div>
          <div class="widget-content">
            <div class="list-item">
              <div class="list-item-primary">Introduction to Computing</div>
              <div class="list-item-secondary">Due: Apr 10, 2025</div>
            </div>
            <div class="list-item">
              <div class="list-item-primary">Computer Programmingt</div>
              <div class="list-item-secondary">Due: Apr 15, 2025</div>
            </div>
            <div class="list-item">
              <div class="list-item-primary">Mathematics in the Modern World</div>
              <div class="list-item-secondary">Due: Apr 20, 2025</div>
            </div>
            <div class="list-item">
              <div class="list-item-primary">Purposive Communication</div>
              <div class="list-item-secondary">Due: Apr 30, 2025</div>
            </div>
            <div class="more-items hidden">
              <div class="list-item">
                <div class="list-item-primary">Keyboarding and Documents Processing with Laboratory</div>
                <div class="list-item-secondary">Due: May 15, 2025</div>
              </div>
              <div class="list-item">
                <div class="list-item-primary">Basic Computer Hardware Servicing</div>
                <div class="list-item-secondary">Due: May 15, 2025</div>
              </div>
              <div class="list-item">
                <div class="list-item-primary">Civil Welfare Training Services (CWTS)</div>
                <div class="list-item-secondary">Due: May 15, 2025</div>
              </div>
              <div class="list-item">
                <div class="list-item-primary">Physical Activity Towards Health and Fitness 1</div>
                <div class="list-item-secondary">Due: May 15, 2025</div>
              </div>
            </div>
            <div class="see-more-container">
              <button class="see-more-btn" aria-expanded="false">
                <span class="see-more-text">See more</span>
                <i class="fas fa-chevron-down see-more-icon" aria-hidden="true"></i>
              </button>
            </div>
            <div class="update-msg">Last updated: Just now</div>
          </div>
        </div>

        <div class="widget grades-widget">
          <div class="widget-header">
            <h3 class="widget-title"><i class="fas fa-chart-bar"></i> Recent Grades</h3>
            <div class="widget-controls">
              <button class="widget-btn"><i class="fas fa-sync-alt"></i></button>
            </div>
          </div>
          <div class="widget-content">
            <div class="grade-item">
              <div class="grade-subject">Introduction to Computing</div>
              <div class="grade-value">92</div>
            </div>
            <div class="grade-item">
              <div class="grade-subject">Computer Programming</div>
              <div class="grade-value">88</div>
            </div>
            <div class="grade-item">
              <div class="grade-subject">Mathematics in the Modern World</div>
              <div class="grade-value">95</div>
            </div>
            <div class="grade-item">
              <div class="grade-subject">Purposive Communication</div>
              <div class="grade-value">90</div>
            </div>
            <div class="more-items hidden">
              <div class="grade-item">
                <div class="grade-subject">Keyboarding and Documents Processing with Laboratory</div>
                <div class="grade-value">98</div>
              </div>
              <div class="grade-item">
                <div class="grade-subject">Basic Computer Hardware Servicing</div>
                <div class="grade-value">98</div>
              </div>
              <div class="grade-item">
                <div class="grade-subject">Civil Welfare Training Services (CWTS)</div>
                <div class="grade-value">98</div>
              </div>
              <div class="grade-item">
                <div class="grade-subject">Physical Activity Towards Health and Fitness 1</div>
                <div class="grade-value">98</div>
              </div>
            </div>
            <div class="see-more-container">
              <button class="see-more-btn" aria-expanded="false">
                <span class="see-more-text">See more</span>
                <i class="fas fa-chevron-down see-more-icon" aria-hidden="true"></i>
              </button>
            </div>
            <div class="update-msg">Last updated: Just now</div>
          </div>
        </div>

        <div class="widget announcements-widget">
          <div class="widget-header">
            <h3 class="widget-title"><i class="fas fa-bullhorn"></i> Announcements</h3>
            <div class="widget-controls">
              <button class="widget-btn"><i class="fas fa-sync-alt"></i></button>
            </div>
          </div>
          <div class="widget-content">
            <div class="announcement">
              <div class="announcement-title">Final Exam Schedule Posted</div>
              <div class="announcement-date">Apr 01, 2025</div>
              <p>The final examination schedule for the current semester has been posted. Please check your email for details.</p>
            </div>
            <div class="announcement">
              <div class="announcement-title">Library Extended Hours</div>
              <div class="announcement-date">Mar 28, 2025</div>
              <p>The library will be open extended hours during finals week. New hours: 7 AM - 11 PM</p>
            </div>
            <div class="announcement">
              <div class="announcement-title">Enrollment for Next Semester</div>
              <div class="announcement-date">Mar 25, 2025</div>
              <p>Enrollment for the next semester begins on May 1. Make sure to clear any outstanding balances.</p>

              </div>
             <style>
  .announcement .full-text {
    display: none;
  }

  .toggle-checkbox:checked ~ .short-text {
    display: none;
  }

  .toggle-checkbox:checked ~ .full-text {
    display: block;
  }

  .toggle-btn-label {
    color: #007bff;
    cursor: pointer;
    display: inline-block;
    margin-top: 8px;
  }
</style>

<div class="announcement">
  <div class="announcement-title">𝘐𝘕𝘛𝘙𝘈𝘔𝘜𝘙𝘈𝘓𝘚 </div>
  <div class="announcement-date">November 13, 2025</div>
  <img src="intrams.jpg" alt="Labor Day Tribute" />

  <!-- Hidden checkbox to control the toggle -->
  <input type="checkbox" id="toggle-announcement-1" class="toggle-checkbox" hidden>

  <p class="announcement-text short-text">
    𝟏𝟐𝟏𝐬𝐭 𝐔𝐧𝐢𝐯𝐞𝐫𝐬𝐢𝐭𝐲 𝐈𝐧𝐭𝐫𝐚𝐦𝐮𝐫𝐚𝐥𝐬 𝟐𝟎𝟐𝟓; 𝐏𝐔𝐏@𝟏𝟐𝟏: 𝐈𝐧𝐬𝐩𝐢𝐫𝐢𝐧𝐠, 𝐔𝐩𝐥𝐢𝐟𝐭𝐢𝐧𝐠, 𝐓𝐫𝐚𝐧𝐬𝐟𝐨𝐫𝐦𝐢𝐧𝐠
  </p>

  <p class="announcement-text full-text">
    🎉 IT’S OFFICIALLY GAME TIME, ISKOLAR NG BAYAN! 🎉 <br>
<br>
Join us as we kick off the PUP University Intramurals 2025 Opening Ceremony on November 13, 2025 (Thursday), 8:00 AM at the PUP GYM! 🏅
With the theme “PUP@121: Inspiring. Uplifting. Transforming.”, let’s ignite the flame of unity, sportsmanship, and pride as we open this year’s grand celebration of athletic excellence and Iskolar spirit!
  </p>


  <!-- Label that acts as a toggle button -->
  <label for="toggle-announcement-1" class="toggle-btn-label">See More</label>
</div>

  <p class="announcement-text full-text">
<div class="update-msg">Last updated: Just now</div>
</div>
          </div>
        </div>

        <div class="widget balance-widget">
          <div class="widget-header">
            <h3 class="widget-title"><i class="fas fa-money-bill-wave"></i> Account Balance</h3>
            <div class="widget-controls">
              <button class="widget-btn"><i class="fas fa-sync-alt"></i></button>
            </div>
          </div>
          <div class="widget-content">
            <div class="balance-display">
              <div class="balance-value">₱16,000.00</div>
              <div class="balance-label">Remaining Balance</div>
            </div>
            <div class="balance-info">
              <div class="balance-item">
                <div class="balance-item-value">₱31,000.00</div>
                <div class="balance-item-label">Total Fees</div>
              </div>
              <div class="balance-item">
                <div class="balance-item-value">₱18,500.00</div>
                <div class="balance-item-label">Amount Paid</div>
              </div>
            </div>
            <div style="margin-top: 15px; text-align: center;">
              <button class="widget-config-btn" style="margin: 0; display: inline-flex;">
                <i class="fas fa-credit-card"></i> Pay Now
              </button>
            </div>
            <div class="update-msg">Last updated: Just now</div>
          </div>
        </div>
      </div>

      <div class="info-box">
        <i class="fas fa-info-circle"></i>
        <div>
          <p><strong>Welcome to your Student Dashboard!</strong></p>
          <p>Here you can access all your important academic information, track deadlines, view grades, and manage your student account. Use the menu on the left to navigate to different sections. Today is <span class="current-date">May 5, 2025</span>.</p>
        </div>
      </div>
    `;
  }

  // See more or see less in Announcement
  
  function toggleText(button) {
    const announcement = button.closest('.announcement');
    if (!announcement) return;
  
    announcement.classList.toggle('expanded');
    button.textContent = announcement.classList.contains('expanded') ? 'See Less' : 'See More';
  }
  


  

  // Initialize Dashboard
  function initDashboard() {
    // Toggle nested items
    carets.forEach(caret => {
      caret.addEventListener('click', function() {
        this.classList.toggle('caret-down')
        const nested = this.nextElementSibling;
        if (nested && nested.classList.contains('nested')) {
          nested.classList.toggle('active');
        }
      });

      // Also check if this caret has a content-id for direct navigation
      const contentId = caret.getAttribute('data-content-id');
      if (contentId) {
        caret.addEventListener('click', function() {
          updateContent(this.textContent.trim(), contentId);
        });
      }
    });

    // Handle menu item clicks
    menuItems.forEach(item => {
      item.addEventListener('click', function() {
        const contentId = this.getAttribute('data-content-id');
        const title = this.textContent.trim();
        updateContent(title, contentId);
      });
    });

    // Handle avatar modal
    if (profileAvatar) {
      profileAvatar.addEventListener('click', function() {
        avatarModal.classList.remove('hidden');
      });
    }

    if (closeAvatarModal) {
      closeAvatarModal.addEventListener('click', function() {
        avatarModal.classList.add('hidden');
      });
    }

    if (cancelAvatarModal) {
      cancelAvatarModal.addEventListener('click', function() {
        avatarModal.classList.add('hidden');
      });
    }

    // Avatar selection
    avatarOptions.forEach(option => {
      option.addEventListener('click', function() {
        avatarOptions.forEach(o => o.classList.remove('selected'));
        this.classList.add('selected');
      });
    });

    if (saveAvatar) {
      saveAvatar.addEventListener('click', function() {
        const selectedAvatar = document.querySelector('.avatar-option.selected');
        if (selectedAvatar) {
          const avatarColor = selectedAvatar.getAttribute('data-color');
          const avatarSrc = selectedAvatar.querySelector('img').src;

          // Update the profile avatar
          document.querySelector('#profileAvatar img').src = avatarSrc;

          // Save preference
          localStorage.setItem('userAvatar', avatarSrc);

          // Close modal
          avatarModal.classList.add('hidden');
        }
      });
    }

    // Theme Switch
    if (themeSwitch) {
      // Check for saved theme preference
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeSwitch.checked = true;
      }

      themeSwitch.addEventListener('change', function() {
        if (this.checked) {
          document.body.setAttribute('data-theme', 'dark');
          localStorage.setItem('theme', 'dark');
        } else {
          document.body.setAttribute('data-theme', 'light');
          localStorage.setItem('theme', 'light');
        }
      });
    }

    // Load saved avatar if exists
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar && document.querySelector('#profileAvatar img')) {
      document.querySelector('#profileAvatar img').src = savedAvatar;
    }

    // Add global function to open modal
    window.openModal = openModal;
  }

  // Initialize dashboard
  initDashboard();
});

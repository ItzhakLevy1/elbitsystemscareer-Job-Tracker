// Always write comments in the code in English in this chat and in all future chats.

let isSidebarClosedByUser = false;

// Helper function to extract job ID from URL query parameters
function getJobId() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('jid');
}

// Injects a static floating indicator with a close button directly into the webpage DOM
function injectStatusSidebar() {
  if (isSidebarClosedByUser) return;
  
  if (!document.getElementById('tracker-sidebar')) {
    const sidebar = document.createElement('div');
    sidebar.id = 'tracker-sidebar';
    sidebar.innerText = 'התוסף שלי פעיל 🟢';
    
    // Create the close button (X)
    const closeBtn = document.createElement('span');
    closeBtn.id = 'tracker-sidebar-close';
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      sidebar.remove();
      isSidebarClosedByUser = true; // Prevent the observer from re-injecting it
    });
    
    sidebar.appendChild(closeBtn);
    document.body.appendChild(sidebar);
  }
}

// Creates a standardized 'Applied ✅' badge element
function createBadgeElement(id) {
  const badge = document.createElement('span');
  badge.id = id;
  badge.className = 'applied-tracker-badge';
  badge.innerText = 'Applied ✅';
  return badge;
}

// Function to update the UI across multiple headers and apply backgrounds if the job was applied to
function markJobAsApplied() {
  // 1. Target main job title header
  const mainTitleHeader = document.querySelector('.MuiTypography-h2');
  if (mainTitleHeader && !document.getElementById('applied-badge-main')) {
    mainTitleHeader.classList.add('tracker-main-title-container');
    mainTitleHeader.appendChild(createBadgeElement('applied-badge-main'));
  }

  // Find all h2 headings to map sections from the provided HTML fragments
  const allH2Headers = document.querySelectorAll('h2');
  
  allH2Headers.forEach(header => {
    const headerText = header.innerText ? header.innerText.trim() : '';

    // 2. Target "תיאור המשרה" header
    if (headerText.includes('תיאור המשרה') && !document.getElementById('applied-badge-desc')) {
      header.classList.add('applied-header-highlight'); // Apply the semi-transparent green background to the whole element
      header.appendChild(createBadgeElement('applied-badge-desc'));
    }

    // 3. Target "הגש מועמדות" header
    if (headerText.includes('הגש מועמדות') && !document.getElementById('applied-badge-form')) {
      header.classList.add('applied-header-highlight'); // Apply the semi-transparent green background to the whole element
      header.appendChild(createBadgeElement('applied-badge-form'));
    }
  });
}

// Function to attach click listener to the submit button
function attachSubmitListener(jobId) {
  const submitButton = document.querySelector('form button[type="submit"]');
  
  if (submitButton && !submitButton.classList.contains('tracker-listener-attached')) {
    submitButton.classList.add('tracker-listener-attached');
    
    submitButton.addEventListener('click', function() {
      const data = {};
      data[jobId] = {
        appliedAt: new Date().toISOString(),
        title: document.querySelector('.MuiTypography-h2')?.innerText || 'Unknown Job'
      };

      chrome.storage.local.set(data, function() {
        console.log('Job ' + jobId + ' marked as applied.');
        markJobAsApplied();
      });
    });
  }
}

// Core execution logic run continuously by the observer
function checkAndProcessPage() {
  injectStatusSidebar();
  
  const jobId = getJobId();
  if (!jobId) return;

  chrome.storage.local.get([jobId], function(result) {
    if (result[jobId]) {
      markJobAsApplied();
    }
  });

  attachSubmitListener(jobId);
}

// Watch the DOM for dynamic changes caused by React rendering
const observer = new MutationObserver(() => {
  checkAndProcessPage();
});

// Start listening for page modifications
observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Run immediately on script load
checkAndProcessPage();
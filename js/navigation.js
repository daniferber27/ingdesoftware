/**
 * Navigation Module
 * Controls screen visibility and navigation link active states.
 */

export function navigate(id) {
  const targetScreen = document.getElementById(id);
  if (!targetScreen) {
    console.error(`Screen with ID "${id}" not found.`);
    return;
  }

  // Deactivate all screens
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });

  // Activate the target screen
  targetScreen.classList.add('active');

  // Scroll to top of page on navigation
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Update active states on sidebar navigation items
  // Sidebar might contain multiple links pointing to the same screens
  document.querySelectorAll('.sidebar .nav-item').forEach(item => {
    // Check if the item's onclick attribute contains the target screen ID
    const onclickStr = item.getAttribute('onclick') || '';
    if (onclickStr.includes(id)) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

// Bind to window to allow inline onclick handlers in HTML to function
window.navigate = navigate;

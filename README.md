Elbit Careers Auto-Scanner & Filter
A specialized Chrome Extension designed to automate the job search process on the Elbit Systems careers portal. It eliminates the need for manual scrolling and helps identify relevant junior-level positions.

Features
1. Auto-Expanding Batch Loader
The Elbit career site loads jobs in small batches. This extension handles simulated human scrolling by performing incremental "jumps" to trigger the site's internal observers. It uses recursive interaction to automatically detect and force-click the "Load More" (תוצאות חיפוש נוספות) button until the entire job catalog is visible. It also includes advanced wait handling to manage the initial 5-10 second loading state of the portal before starting the scan.

2. Smart Junior Filtering
Focuses your attention on relevant roles by visually de-emphasizing senior positions. It applies experience filtering to fade out listings requiring 2+ years of experience or senior-level keywords like Senior, Lead, or Principal. It features degree logic that flags degree requirements unless the job is explicitly marked as "Junior" or "Student" friendly. The visual hierarchy ensures non-relevant jobs are set to low opacity and grayscale to keep the UI clean without breaking the React DOM.

3. Application Tracking
Highlights jobs you have already applied to with a distinct visual emphasis to prevent double submissions. It injects a static tracking sidebar showing "התוסף שלי פעיל 🟢" with a black background, green border, and a close button. When a job is marked as applied, it adds a larger, slightly tilted "Applied ✅" badge centered at the top of the main header, while transforming the background of the job description and application form headers into a light, semi-transparent green color.

How to Install
Download the files: Ensure you have manifest.json, content.js, and styles.css in one folder.

Open Chrome Extensions: Navigate to chrome://extensions.

Enable Developer Mode: Toggle the switch in the top right corner.

Load Unpacked: Click "Load unpacked" and select the extension folder.

Technical Details
The extension utilizes a Recursive Polling & Scroll mechanism. Unlike standard observers, it simulates real user movement to bypass UI constraints of Material-UI components. It stores submission states using chrome.storage.local to cross-reference job IDs, specifically targeting MuiCard-root elements for processing, MuiButton-root for navigation, and MuiTypography-h2 for status injections.

Usage
Simply open the Elbit Systems careers page. The extension will display a black and green banner indicating it is active. Sit back while it scrolls, filters, and highlights all available positions for you.
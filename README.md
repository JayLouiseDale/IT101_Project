README
Angel's Burger: Self-Service Kiosk and Single-Employee Order Management System

Development of a Self-Service Kiosk and Single-Employee Order Management System for Angel's Burger

IS108 Human Computer Interaction | IT101 MSME Final Project | AY 2026–2027
Caraga State University

Project Description

This project is a web-based self-service ordering and point-of-sale (POS) system designed for an Angel's Burger kiosk operated by a single employee. It helps customers place orders independently while allowing employees to manage payments, food preparation, inventory and daily transactions. Owners can review sales and expenses to monitor business performance.

The GitHub Pages edition uses sample data and browser-based storage instead of a MySQL database. It is intended for academic demonstration.

Project Objectives

- Reduce the workload of a single employee by allowing customers to place their own orders.
- Improve order accuracy through a visual menu, cart and order confirmation.
- Provide clear order status updates for customers and employees.
- Track ingredient availability and identify low-stock items.
- Help owners monitor sales, expenses and estimated profit.
- Apply Human-Computer Interaction principles to create a clear, consistent and accessible interface.

Target Users

User	Purpose
Customer	Browse the menu, place orders and view order status.
Employee	Process orders and payments, update preparation status and monitor stock.
Owner	Manage menu items, inventory, staff and business reports.

Features and Functionality

- Self-service ordering: visual menu, product photos, cart, quantities, order totals and payment selection.
- Queue board: displays order progress and ready orders.
- Order management: staff can process payments and update order status.
- Inventory: ingredient-based stock tracking, automatic deduction and low-stock indicators.
- Menu management: interface for managing products, prices and categories.
- Sales analytics: sales, expenses, ingredient costs and estimated profit; CSV report downloads compatible with Excel.
- Data backup: downloadable JSON backup.
- Demo authentication: owner and staff accounts for demonstrating role-based workflows.
- Keyboard navigation: press Esc on the Board or Ordering screen to return to the main selection screen without a visible back button.

Application of HCI Principles

Principle	Application in the interface
Visibility of system status	Queue status, order progress and stock indicators communicate current activity.
Consistency and standards	Repeated button styles, labels and status colors help users recognize actions.
Error prevention	Stock availability and payment amount validation help prevent invalid transactions.
Recognition rather than recall	Product photos, visible prices and menu categories reduce the need to memorize information.
User control and freedom	Cart controls and the Esc shortcut allow users to revise selections or return to the main screen.
Accessibility and readability	Large touch targets, readable fonts and text labels support interaction.

These are design intentions and examples, not a formal accessibility certification or usability-study result.

Technologies and Tools Used

Technology	Purpose
HTML5, CSS3, JavaScript	Browser interface and application logic
React 18	Original component-based user interface
Vite	Original frontend build tool
Tailwind CSS	Original interface styling
React Router	Screen navigation
Lucide React and Recharts	Icons and analytics charts
JSON	Initial sample data and downloadable backups
localStorage / sessionStorage	Browser data persistence and demo sessions
GitHub / GitHub Pages	Source hosting and static deployment
Node.js	Optional local automated tests

The original project used Node.js, Express and MySQL. The static edition replaces the server APIs with JavaScript and does not require a running backend or database.

Project Structure

.
├── index.html             # Application entry point
├── demo.js                # Browser-based API and data management
├── escape-navigation.js   # Esc keyboard shortcut
├── seed.json              # Initial sample data
├── assets/                # Compiled React interface, CSS and fonts
├── uploads/               # Sample product images
├── tests.cjs              # Automated JavaScript tests
├── favicon.svg            # Application icon
├── .nojekyll              # Static GitHub Pages deployment
└── README.md              # Project documentation

Installation and Setup

Option 1: GitHub Pages (recommended)

1. Create a GitHub repository and upload the extracted project files, including index.html and .nojekyll, to its root.
2. Open Settings > Pages in the repository.
3. Under Build and deployment, choose Deploy from a branch.
4. Select the main branch and / (root) folder, then click Save.
5. Wait for deployment to finish and open the published URL shown under Pages.

No MySQL, XAMPP, npm installation or Express server is required for the hosted application.

Option 2: Run locally

If Python 3 is already installed, open a terminal in the extracted project folder and run:

python -m http.server 8000

Open http://localhost:8000 in a browser. Press Ctrl+C in the terminal to stop the local server. Use an HTTP server rather than opening index.html directly, because the application loads JSON and JavaScript modules.

How to Use the Application

The main screen provides three options: Login, Board and Ordering.

Customer ordering

1. Select Ordering and browse the menu.
2. Choose products and quantities, then review the cart and total.
3. Select a payment method and place the order.
4. Note the order number and monitor its progress on the Board.
5. Press Esc to return to the main selection screen. Unsubmitted cart contents may be cleared.

Queue board

Select Board to view order progress. Press Esc to return to the main selection screen.

Staff and owner access

Select Login and use one of the public demonstration accounts:

Role	Username	Password
Owner	owner	Demo1234
Employee	staff	Demo1234

Process a sample order, confirm payment, update its preparation status and mark it ready or completed as appropriate. Use the available management screens to review stock, menu items and reports. Owners can download available reports and JSON backups.

Testing and Known Limitations

Run node tests.cjs from the project root if Node.js is installed. Previous automated checks passed for menu loading, order creation, payment validation, duplicate payment prevention, inventory deduction, order completion, sales calculations, persistence, backup and CSV generation. Full visual browser testing and live deployment were not verified during conversion.

- Data is stored in the current browser; separate devices do not synchronize.
- Clearing browser site data resets the demonstration.
- Authentication and cash, GCash and card payment workflows are simulations. Do not enter real credentials or customer information.
- Reports use CSV rather than native XLSX. JSON backup restoration is not implemented.
- Audit records are not tamper-proof. This edition is not intended for commercial use.
- This deployment contains the compiled React interface and readable browser API code, not the complete original editable React source. Include the sanitized original source separately in the repository to satisfy the instructor's complete-source requirement.

Group Members and Contributions

The following responsibilities are based on the group’s assigned presentation and submission roles in Roles.docx. Development-specific contributions are not listed because they were not specified in the role assignment.

Group member	Assigned contributions
Jan Erika Gemilo	Project introduction, problem identification, project overview, objectives and target users.
Stephen Roldan	Features and functionality presentation, conclusion, OBS recording and YouTube video upload.
Kent Harvy Saavedra	User interface and design presentation, including visual design decisions; Google Form submission.
Zion Andit	HCI principles and usability test results presentation; video transcription.
Jay Louise Bada	System demonstration, including the complete order workflow, inventory and sales updates; GitHub repository preparation and submission.

Project Links

- GitHub repository: [Insert repository URL]
- Live application: [Insert GitHub Pages URL]
- Video presentation: [Insert YouTube URL]

Conclusion

The project demonstrates how a self-service kiosk and a single-employee order management system can simplify customer ordering and support daily kiosk operations. Its interface applies HCI principles to reduce unnecessary steps, improve feedback and help users understand system status. Future improvements include secure server-side authentication, synchronized data across devices, backup restoration and further usability testing with actual users.

Developed for academic purposes as part of the Human Computer Interaction final project. This is a student demonstration, not an official Angel's Burger application.

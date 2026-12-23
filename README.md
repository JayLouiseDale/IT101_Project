# IT101 Project – GitHub Pages demo

Static edition of Angel's Burger ordering and POS project. Upload the contents of this folder (not the ZIP itself) to a GitHub repository. In Settings > Pages choose Deploy from a branch, main, / (root), then Save. Open the URL GitHub displays. No MySQL, Express, npm or XAMPP is needed for deployment.

Demo accounts: `owner` and `staff`, both with password `Demo1234`. These are intentionally public demonstration credentials, not secure authentication. Do not enter real customer information or passwords. GCash/card payments are simulations only.

`seed.json` provides sample menu and stock; `demo.js` implements local browser APIs. The assets folder contains the original compiled React UI with routing and API adaptations. Data is stored per browser and repository path, and login per tab. Clearing site data resets the demo. Same-browser tabs receive storage events; separate devices do not synchronize. Backups are JSON downloads; restoration is not implemented. Reports download CSV files that Excel can open, not native XLSX. Audit records are not tamper-proof. Browser storage quotas apply, especially to uploaded pictures and backups.

## Tests and limitations
Node syntax checks and simulated browser-storage API tests passed for menu, order creation, insufficient cash, duplicate payment, inventory deduction, order completion, sales totals, persisted orders, backup creation, export creation and logout. Run `node tests.cjs` from this folder to repeat. Browser navigation was blocked by the test environment, so visual rendering, actual downloads, all screen interactions and GitHub deployment remain unverified. This is a demo conversion, not a production-ready POS. The sample seed was reconstructed from SQL migrations; archived menu entries are omitted. The original React source is not included in this static distribution; the original ZIP retains it.

### Keyboard shortcut
Press Esc on the Board or Ordering screen to return to the main mode selection screen. Submitted orders remain saved; unfinished carts may be cleared when leaving Ordering. No visible back arrow is added.

Technical Assessment REPORT:

# Bema Integrated Services Ltd – Technical Assessment

**Candidate:** Edwin Ogbu  
**Role:** Developer (Next.js + WordPress Headless CMS)  

---

## Table of Contents

1. [Setup & WordPress Configuration](#part-0-wordpress-setup)  
2. [Next.js Integration](#part-1-connect-nextjs-to-wordpress)  
3. [External Exchange Rate](#part-2-rest-api-external-exchange-rate)  
4. [EDD Plugin Variable via REST](#part-3-rest-api-retrieve-plugin-variable)  
5. [Custom Name Form API](#part-4-rest-api-custom-name-form)  
6. [Architecture & Reasoning](#part-5-architecture--reasoning)  
7. [Automation Concept](#part-6-automation-optional)  
8. [Screenshots](#screenshots)  
9. [Notes & Assumptions](#notes--assumptions)  


---

## Part 0: WordPress Setup

**Goal:** Set up a local WordPress site and expose content via GraphQL and REST APIs.

**Steps Taken:**

1. Installed **Local by Flywheel** for a local WordPress environment.  
2. Created a site: `wp-headless-test`.  
3. Installed and activated plugins:
   - **WPGraphQL** – exposes GraphQL API  
   - **Easy Digital Downloads (EDD)** – plugin for REST variable testing  
4. Created **3 sample blog posts** with dummy titles for testing.

**Reasoning:**  
- WPGraphQL allows structured and performant data fetching in Next.js.  
- EDD plugin exposes REST endpoint for demonstrating integration.  

---

## Part 1: Connect Next.js to WordPress

**Goal:** Fetch and display blog post titles using GraphQL.

**Steps Taken:**

1. Created Next.js app: `wp-next-test`.  
2. Installed dependency: `graphql-request`.  
3. In `pages/index.js`:
   - Fetched **3 most recent posts** from `http://wp-headless-test.local/graphql`.  
   - Added a **toggle button** to switch between 3 recent posts and all posts.  
   - Used React hooks (`useState`, `useEffect`) for state management.  

**Code Snippet:**

```js
const [showAll, setShowAll] = useState(false);
const [posts, setPosts] = useState([]);

useEffect(() => {
  fetchPosts().then(data => setPosts(data));
}, []);

const displayedPosts = showAll ? posts : posts.slice(0,3);
Reasoning:

Keeps API fetch logic separate from JSX.

Enables dynamic, interactive UI with minimal server load.

Part 2: REST API – External Exchange Rate
Goal: Fetch NGN → USD exchange rate and display it.

Steps Taken:

Created exchange-rate.js in lib/api/.

Fetched from:

https://api.exchangerate.host/latest?base=NGN&symbols=USD
Implemented error handling for network failures and invalid responses.

Code Snippet:

async function getExchangeRate() {
  try {
    const res = await fetch('https://api.exchangerate.host/latest?base=NGN&symbols=USD');
    const data = await res.json();
    return data.rates.USD;
  } catch (error) {
    console.error('Exchange rate fetch failed:', error);
    return null;
  }
}

FOR THE STANDALONE Exchange Rate CLI

Exchange Rate CLI
Run: node exchange-rate.js


Part 3: REST API – Retrieve Plugin Variable
Goal: Fetch EDD plugin settings via REST.

Steps Taken:

Endpoint: http://wp-headless-test.local/wp-json/edd/v1/settings.

Displayed currency:

Store Currency: NGN
Reasoning:

Demonstrates integration with WordPress REST API.

Allows dynamic frontend rendering of plugin settings.

Part 4: REST API – Custom Name Form
Goal: Post a name, store, transform, and retrieve it via REST.

Steps Taken:

Implemented CustomNameForm component in Next.js.

POST request to /wp-json/custom/v1/submit-name:

{ "name": "Eko" }
GET request to /wp-json/custom/v1/get-name to retrieve reversed name.

Displayed reversed name dynamically on the page.

Included error handling for failed POST/GET requests.

Code Snippet:

async function handleSubmit(e) {
  e.preventDefault();
  try {
    await submitName(name);
    const data = await getReversedName();
    setReversed(data.reversed_name);
  } catch (err) {
    setError(err.message || "Something went wrong.");
  }
}
Reasoning:

Demonstrates full CRUD with custom WordPress REST API.

Handles asynchronous state updates in React.

Part 5: Architecture & Reasoning
5A: Refactor Requirement
Implementation:

lib/api/ – all GraphQL and REST calls

lib/types/ – type definitions for posts & API responses

components/ – reusable UI components: PostList, ToggleButton, CustomNameForm

pages/ – page composition only (no inline API fetch)

Hooks Used:

useState for local state (toggle, input)

useEffect for initial data fetch

Benefits:

Clear separation of concerns → scalable, maintainable code.

Easy to add new API calls or components without breaking structure.

5B: Architecture & Reasoning Questions
Folder organization reasoning:

Keeps API logic separate from UI.

Components are reusable and isolated.

Pages handle layout only → separation of concerns.

State location:

Local component state (e.g., toggle, form inputs).

Trade-off: simplicity over global state; avoids unnecessary re-renders.

Scaling to 10+ API calls:

Potential issues: multiple network requests, slow performance.

Mitigation: caching with SWR / React Query, modular API abstraction.

WordPress downtime handling:

Error boundaries / fallback UI prevent page crash.

Shows user-friendly message: “Data not available”.

Automation with n8n:

Trigger workflow on new post publish via WP webhook.

Actions: Slack notification, database update, email digest.

AI usage:

Used AI to generate GraphQL queries, REST integration examples.

Verified correctness locally and adjusted endpoint URLs.

Part 6: Automation (Optional)
Concept:

Trigger n8n workflow when WordPress publishes a new post:

WP Webhook → n8n HTTP Trigger

Action: Send Slack message with post title & URL

Benefits: Immediate notifications for team, automated workflow.

Screenshots
Replace placeholders with actual screenshots of your app.

WordPress Admin: ![WP Admin](./screenshots/wp-admin.png)

Next.js Blog Display: ![Blog Home](./screenshots/blog-home.png)

Custom Name Form: ![Custom Name](./screenshots/custom-name.png)

Exchange Rate Display: ![Exchange Rate](./screenshots/exchange-rate.png)

About Section: ![About Section](./screenshots/about-section.png)

Notes & Assumptions
Local WordPress URL: http://wp-headless-test.local

EDD plugin installed with currency set to NGN

AI used for code suggestions (GraphQL, API)

All AI-generated code manually validated and tested

Next.js project structure follows clean, component-driven architecture



FIND THE PROJECT ON GITHUB Repository

🔗 GitHub:
https://github.com/edwinogbu/bema-wp-nextjs-project.git








NOW HERE DEVELOPERS PROJECT HISTORY WALKTHROUGH:
# Bema Integrated Services — Headless WordPress + Next.js Test

**One-line:**  
A small, production-minded demo that uses **WordPress (headless)** as the CMS and **Next.js** as the frontend, demonstrating **GraphQL + REST integration**, a **custom WordPress REST API**, and an **external exchange-rate integration**. The project follows a clean **lib → components → pages** architecture with clear separation of concerns, scalability considerations, and automation notes.

---

## Table of Contents

1. Requirements  
2. Quick Start  
3. Dependencies  
4. Environment Variables  
5. Project Structure  
6. Feature Implementation (Parts 0–4)  
7. How to Run & Test  
8. Architecture & Reasoning  
9. Automation (n8n)  
10. AI Usage & Verification  
11. Notes & Troubleshooting  

---

## 1. Requirements

- **Node.js v18+** (tested on v22.x)
- **npm**
- **Local WordPress installation** accessible at:  
  `http://wp-headless-test.local`
- WordPress plugins:
  - **WPGraphQL**
  - **Easy Digital Downloads (EDD)**
- (Optional) Exchange-rate API key

---

## 2. Quick Start

```bash
cd wp-next-test
npm install
npm run dev
Open in browser:

http://localhost:3000
(Optional exchange-rate CLI test):

node exchange-rate.js
3. Dependencies
Installed automatically via npm install.

Dependencies
next

react

react-dom

graphql

graphql-request

Dev Dependencies
typescript

eslint

eslint-config-next

@types/node

@types/react

@types/react-dom

4. Environment Variables (.env.local)
Create .env.local in the project root:

# WordPress
NEXT_PUBLIC_WP_GRAPHQL=http://wp-headless-test.local/graphql
NEXT_PUBLIC_WP_BASE_URL=http://wp-headless-test.local

# Exchange Rate API
EXCHANGE_RATE_API_KEY=79ab0d7d747ddb1335627271
EXCHANGE_BASE_URL=https://v6.exchangerate-api.com/v6

PORT=3000
Restart the dev server after changes.

5. Project Structure
wp-next-test/
├─ lib/
│  ├─ api/
│  │  ├─ graphql.js        # WPGraphQL queries (posts, settings)
│  │  ├─ edd.js            # EDD REST API wrapper
│  │  ├─ customName.js     # Custom WP REST endpoints
│  │  └─ exchangeRate.js   # External exchange-rate API
│  └─ types/
│     └─ post.js
│
├─ components/
│  ├─ PostList.js
│  ├─ ToggleButton.js
│  └─ CustomNameForm.js
│
├─ pages/
│  └─ index.js             # Page composition only
│
├─ exchange-rate.js        # Standalone CLI script
├─ README.md
└─ package.json

6. Feature Implementation (Task Mapping)
Part 0 — WordPress Setup
Local WordPress site: wp-headless-test

Plugins installed:

WPGraphQL

Easy Digital Downloads

Three sample blog posts created

Custom REST routes added via functions.php

Part 1 — Next.js + GraphQL
GraphQL queries defined in lib/api/graphql.js

Blog posts and site settings fetched via WPGraphQL

UI displays:

3 most recent posts by default

Toggle button to show all posts without refetching

React state (useState, useEffect) used intentionally

No inline fetch logic inside JSX

Part 2 — External Exchange Rate (REST)
exchange-rate.js created

Fetches NGN → USD exchange rate

Uses ExchangeRate-API

Includes error handling for:

Missing API key

Invalid responses

Network errors

Part 3 — Retrieve Plugin Variable (EDD)
Fetches:

/wp-json/edd/v1/settings
Displays store currency (e.g. Store Currency: NGN) in the UI

Part 4 — Custom WordPress REST API (Name Form)
Endpoints

POST /wp-json/custom/v1/submit-name

GET /wp-json/custom/v1/get-name

Behavior

Name is sanitized

Name is reversed and stored in WordPress

Reversed name retrieved and displayed in UI

Error handling for failed POST/GET requests

7. How to Run & Test
WordPress Endpoints
GraphQL
http://wp-headless-test.local/graphql

Custom REST GET
http://wp-headless-test.local/wp-json/custom/v1/get-name

Custom REST POST
http://wp-headless-test.local/wp-json/custom/v1/submit-name

EDD Settings
http://wp-headless-test.local/wp-json/edd/v1/settings

Exchange Rate CLI
node exchange-rate.js
Expected output:

1 NGN → USD: <rate>
8. Architecture & Reasoning
1. Why this folder structure?
Enforces separation of concerns

lib/api isolates data access

components are reusable and presentation-focused

pages handle composition only

Improves scalability and maintainability

2. Where does state live?
Local component state (useState)

Suitable for UI-only concerns (toggles, forms)

Avoids premature global state complexity

3. What breaks at 10+ API calls?
Redundant requests

Slower renders

Harder coordination

Mitigation

Centralized API helpers

Caching (SWR / React Query)

Request deduplication

4. What fails gracefully if WordPress is down?
UI renders fallback states

Errors are logged

No application crashes

5. What can be automated with n8n?
Post publication webhooks

Slack notifications

Preview build triggers

6. AI Usage
Used for scaffolding and documentation

All API calls and UI behavior verified manually

GraphQL and REST tested via browser, curl, and Postman

9. Automation (n8n)
When a post is published:

WordPress triggers a webhook

n8n receives payload

Data is transformed (title, author, link)

Message sent to Slack or build pipeline triggered

This improves editorial visibility and workflow automation.

10. AI Usage & Verification
AI assisted with:

Sample content

README drafting

Code structuring ideas

Manual verification included:

Running GraphQL queries

Testing REST endpoints

Executing exchange-rate.js

Visual UI validation

11. Notes & Troubleshooting
404 errors

Ensure plugins are active

Save permalinks in WP Admin

GraphQL errors

Ensure POST body includes a valid query

Exchange-rate errors

Check .env.local

Restart dev server

Local domain not resolving

Update hosts file or LocalWP configuration

Production Notes
Never expose private API keys to the browser

Add caching for external APIs

Add monitoring and tests for lib/api helpers
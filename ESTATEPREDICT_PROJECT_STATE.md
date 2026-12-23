# ESTATEPREDICT — Current Project State Document

**Document Version:** 1.0.0  
**Generated Date:** August 15, 2026  
**Purpose:** Comprehensive architectural, technical, operational, and development specification of the current ESTATEPREDICT codebase for continuing development.

---

## 1. Project Overview

- **Project Name:** ESTATEPREDICT (Hyderabad Real Estate Price Prediction & Valuation Platform)
- **Problem Statement:**  
  *"A real estate startup wants a model that estimates house prices based on property features, to help set fair listing prices automatically."*
- **What the Application Does:**  
  ESTATEPREDICT is a full-stack real estate property valuation web application tailored specifically for the Hyderabad market. It allows property buyers, sellers, brokers, and real estate professionals to input property characteristics (locality, configuration, dimensions, amenities, floor) and receive an instant, machine-learning-estimated market valuation in Indian Rupees (INR / Lakhs / Crores), along with a price per square foot calculation.
- **Target Users:**  
  - Real estate investors evaluating potential acquisitions
  - Homeowners & property sellers setting listing prices
  - Real estate brokers and property consultants requiring quick valuations
  - Property buyers validating seller asking prices
- **Core Purpose:**  
  To automate accurate real estate pricing decisions using trained machine learning models, eliminating subjective guesswork in Hyderabad housing valuations.
- **Current Product Workflow:**  
  1. User authenticates via session-based Django authentication (Register or Login).
  2. Authenticated user explores the Overview Hero landing view.
  3. User enters the **Predict Price** workflow and completes the **Property Form** with Hyderabad locality and property specifications.
  4. System combines explicit user inputs with pre-mapped locality geographic coordinates and infrastructure distance profiles.
  5. The backend validates input, runs inference on a pre-trained scikit-learn Linear Regression pipeline, and returns the estimated market value.
  6. The backend automatically logs and persists the prediction record linked to the authenticated user account in the SQLite database.
  7. The frontend renders the comprehensive **Valuation Report** in real-time with smooth scrolling.
  8. The user can navigate to the dedicated **My Valuations** page to review past assessments, toggle ⭐ bookmarks/stars, view historical reports without re-running inference, or delete unwanted valuations.

---

## 2. Current Technology Stack

### Frontend
- **Framework:** React 18+ (`react`, `react-dom`)
- **Build Tool / Bundler:** Vite 8.2.1 (`@vitejs/plugin-react`)
- **Language:** JavaScript (ESNext Modules / JSX)
- **Styling Approach:** Vanilla CSS (Single cohesive stylesheet in `src/styles.css` using custom properties, flexbox, CSS grid, and responsive media queries)
- **Routing:** State-based single-page view switcher (`home` | `predict` | `valuations`) with top navigation indicator and smooth scroll controls.
- **State Management:** Native React Hooks (`useState`, `useEffect`, `useRef`, `useMemo`)
- **Icons:** Embedded custom scalable SVG icon system (`<Icon name="..." />`)
- **Dev Server / Proxy:** Vite development server with reverse proxy for `/api` pointing to Django (`http://127.0.0.1:8000`).

### Backend
- **Framework:** Django 6.1 (with Django REST Framework integration)
- **Language:** Python 3.14
- **API Architecture:** RESTful JSON endpoints (Function-based views in Django)
- **Authentication:** Django native session authentication (`django.contrib.auth`, session cookies with `credentials: 'include'`)
- **Database:** SQLite3 (`db.sqlite3`) via Django ORM
- **CORS / Security:** `django-cors-headers` configured with `CORS_ALLOWED_ORIGIN_REGEXES = [r"^http://localhost:\d+$", r"^http://127\.0\.0\.1:\d+$"]` and `CORS_ALLOW_CREDENTIALS = True`
- **Environment Variables:** `python-dotenv` reading from `backend/.env`

### Machine Learning
- **Model Type:** Scikit-Learn Pipeline (`sklearn.pipeline.Pipeline`)
- **Regression Algorithm:** Ordinary Least Squares Linear Regression (`sklearn.linear_model.LinearRegression`)
- **Preprocessing Pipeline:**
  - **Numerical Features (13):** `SimpleImputer(strategy='median')` followed by `StandardScaler()`
  - **Categorical Features (10):** `SimpleImputer(strategy='most_frequent')` followed by `OneHotEncoder(handle_unknown='ignore')`
- **Trained Model Format:** Joblib binary archive (`ml/house_price_model.joblib`)
- **Training Dataset Location:** `ml/hyderabad_house_prices_final.csv` (3,000 rows × 24 columns)
- **Features Used (23 Total):**
  - *Numerical (13):* `Area_sqft`, `Bedrooms`, `Bathrooms`, `Balconies`, `Floor`, `Total_Floors`, `Property_Age`, `Parking`, `Distance_Metro_km`, `Distance_School_km`, `Distance_Hospital_km`, `Latitude`, `Longitude`
  - *Categorical (10):* `Locality`, `Property_Type`, `Furnished`, `Lift`, `Power_Backup`, `Security`, `Gym`, `Swimming_Pool`, `Facing`, `Water_Supply`
- **Target Variable:** `Price_Lakhs` (Float, representing total price in Lakhs INR)
- **Prediction Output:** `predicted_price_lakhs` and `predicted_price_inr` (`price_lakhs * 100,000`)

---

## 3. Project Structure

```
estatepredict_final_ui_project/
└── estate_final/
    ├── README.md                          # Project orientation & run instructions
    ├── ESTATEPREDICT_PROJECT_STATE.md      # Complete project state document
    ├── backend/
    │   ├── .env                           # Backend environment variables
    │   ├── .env.example                   # Example environment variables
    │   ├── db.sqlite3                     # SQLite database file
    │   ├── manage.py                      # Django CLI runner
    │   ├── requirements.txt               # Backend Python package requirements
    │   ├── config/
    │   │   ├── __init__.py
    │   │   ├── asgi.py
    │   │   ├── settings.py                # Django project settings (CORS, CSRF, apps)
    │   │   ├── urls.py                    # Root URL router (mounts /admin/ & /api/)
    │   │   └── wsgi.py
    │   └── predictor/
    │       ├── __init__.py
    │       ├── admin.py                   # Django admin registrations
    │       ├── apps.py                    # Predictor app configuration
    │       ├── models.py                  # Prediction & SavedProperty database models
    │       ├── urls.py                    # Predictor API route patterns
    │       ├── views.py                   # Prediction, Auth, & History API logic
    │       └── migrations/
    │           ├── 0001_initial.py
    │           └── 0002_prediction_is_starred.py
    ├── frontend/
    │   ├── index.html
    │   ├── package.json
    │   ├── vite.config.js
    │   └── src/
    │       ├── main.jsx                       # Application entry point (10 lines)
    │       ├── App.jsx                        # Root authenticated layout & page view router
    │       ├── styles.css                     # Unified stylesheet with design tokens & responsive styles
    │       ├── utils/
    │       │   ├── constants.js               # API base URL, defaults, localities, types, locationProfiles
    │       │   └── formatters.js              # Currency (Lakh/Cr/INR), difference, and date formatters
    │       ├── services/
    │       │   └── api.js                     # Modular API services (authService, predictionService, valuationService, marketService)
    │       ├── components/
    │       │   ├── Icon.jsx                   # Vector icon component
    │       │   ├── Logo.jsx                   # Brand logo & typography component
    │       │   ├── FormControls.jsx           # Reusable form controls (Stepper, Field, Select)
    │       │   ├── Navbar.jsx                 # Streamlined authenticated top navigation (Core product tabs & logout)
    │       │   ├── ValuationReportView.jsx    # Valuation report presentation card & what-if action
    │       │   ├── LocalityPriceChart.jsx     # SVG historical quarterly price trend chart
    │       │   ├── PropertyBaseline.jsx       # Fixed property baseline details card for What-If
    │       │   ├── ScenarioControls.jsx       # Styled furnishing options and amenity toggle pills
    │       │   ├── ScenarioResult.jsx         # What-If estimate comparison card and difference badge
    │       │   ├── LocalityCard.jsx           # Locality directory card for Explore Localities
    │       │   ├── ConnectivitySection.jsx    # Metro, Road, Airport connectivity component
    │       │   ├── NearbyEssentials.jsx       # Verified nearby hospitals & schools list
    │       │   ├── MajorHubs.jsx              # Employment & business hubs chips
    │       │   ├── PropertyContext.jsx        # Property pricing & segment context card
    │       │   ├── ComparisonSelector.jsx     # Selection workspace for 2 saved valuations
    │       │   ├── ComparisonTable.jsx        # Side-by-side feature comparison table
    │       │   └── ComparisonSummary.jsx      # Transparent value and rate difference breakdown
    │       └── pages/
    │           ├── Login.jsx                  # Split-screen Login & Registration page
    │           ├── Home.jsx                   # Marketing landing hero, value proposition, and benefits
    │           ├── Predict.jsx                # Property detail inputs, amenities checklist, and prediction result
    │           ├── MyValuations.jsx           # Valuations history list, starred filter tabs, deletion modal
    │           ├── WhatIfValuation.jsx        # Interactive scenario workspace & sensitivity analysis
    │           ├── PriceInsights.jsx          # Hyderabad macro market overview & 11-locality pricing table
    │           ├── LocalityDetail.jsx         # Locality detail page with snapshot cards, trend chart, and EstatePredict Connection
    │           ├── ExploreLocalities.jsx      # Explore Localities directory with 11 locality cards
    │           ├── LocalityExplorerDetail.jsx # Reusable dynamic locality factual explorer page
    │           └── CompareProperties.jsx      # Compare Properties V1 side-by-side comparison page


    └── ml/
        ├── README.txt                     # Model placement notes
        ├── house_price_model.joblib       # Trained Scikit-Learn Pipeline artifact
        └── hyderabad_house_prices_final.csv # Dataset (3000 property rows)
```

### Key File Breakdown

| File | Purpose | Critical Notes / Modification Cautions |
|---|---|---|
| `backend/predictor/views.py` | Core prediction handler, auth views, and valuation history management | Loads `ml/house_price_model.joblib` into memory on startup. Modify with care to keep model inference contract intact. |
| `backend/predictor/models.py` | Defines `Prediction` and `SavedProperty` models | Holds all 23 property fields, prices, timestamp, and `is_starred`. Any changes require migrations. |
| `backend/predictor/urls.py` | Routes API requests to views | Maps `/predict/`, `/auth/*`, `/predictions/`, `/predictions/<id>/`, `/predictions/<id>/star/`. |
| `frontend/src/main.jsx` | Full React application | Contains `App`, `Home`, `Login`, `MyValuations`, `ValuationReportView`, `LocationProfiles`, and SVG icon suite. |
| `frontend/src/styles.css` | Comprehensive CSS stylesheet | Implements EstatePredict luxury visual identity. Preserves color tokens and responsive grid rules. |
| `ml/house_price_model.joblib` | Production Scikit-Learn model binary | Loaded by Django at startup. Must match feature column list in `views.py`. |
| `ml/hyderabad_house_prices_final.csv`| 3,000-row Hyderabad property dataset | Ground truth training dataset with 24 columns. |

---

## 4. Authentication

- **Mechanism:** Native Django Session Authentication with HTTP-only cookies (`sessionid`).
- **User Model:** Django standard `django.contrib.auth.models.User`.
- **Frontend Auth Handling:**
  - On app load, `App` calls `GET ${API}/auth/user/` with `credentials: 'include'`.
  - If `d.authenticated === true`, sets `user` state and renders `Home`; otherwise renders `Login`.
  - All subsequent API fetch calls pass `credentials: 'include'` to send session cookies.
- **Endpoints:**
  - `POST /api/auth/register/`: Accepts `{ "username", "email", "password" }`. Creates user, calls `login(request, user)`, and returns HTTP 201 with `{ "authenticated": true, "user": { "id", "username", "email" } }`.
  - `POST /api/auth/login/`: Accepts `{ "username", "password" }`. Authenticates credentials, sets session cookie, and returns `{ "authenticated": true, "user": ... }`.
  - `POST /api/auth/logout/`: Clears Django session and returns `{ "authenticated": false }`.
  - `GET /api/auth/user/`: Checks `request.user.is_authenticated`. Returns `{ "authenticated": true, "user": ... }` or `{ "authenticated": false }`.
- **Route Protection:** Handled conditionally in React. Unauthenticated users only see the Login/Register screen. Backend endpoints return `401 Unauthorized` if accessed without an authenticated session.

---

## 5. Current User Flow

```
[ Unauthenticated User ]
       ↓
 Opens Website → /api/auth/user/ check returns authenticated: false
       ↓
 Renders Login / Register Screen
       ↓
 User logs in or creates account → /api/auth/login/ or /api/auth/register/
       ↓
 [ Authenticated User ]
       ↓
 Renders Authenticated Navbar + Overview / Hero View
       ↓
 User clicks "Predict Price" or "START VALUATION" CTA
       ↓
 Navigates to Property Details Form
       ↓
 User fills property details (Locality, Type, Area, BHK, Furnishing, Amenities, etc.)
       ↓
 User clicks "PREDICT PROPERTY PRICE"
       ↓
 Frontend combines form fields with LocationProfiles (Lat, Lon, Metro km, School km, Hospital km)
       ↓
 POST /api/predict/ (JSON payload sent to Django)
       ↓
 Django backend:
   1. Validates numerical & categorical fields
   2. Feeds DataFrame into Scikit-Learn Pipeline (house_price_model.joblib)
   3. Obtains predicted price in Lakhs and INR
   4. Automatically creates persistent Prediction record in SQLite linked to request.user
   5. Returns HTTP 200 with prediction_id, predicted_price_lakhs, predicted_price_inr
       ↓
 Frontend displays Valuation Result Card with estimated price and per-sq.ft. value, auto-scrolled smoothly into view
       ↓
 User clicks "My Valuations" in Top Navigation
       ↓
 Frontend requests GET /api/predictions/
       ↓
 Renders "My Valuations" page:
   - Filter by "All Valuations" or "⭐ Starred"
   - Click ⭐ to star/unstar valuation (PATCH /api/predictions/<id>/star/)
   - Click "View Report →" to review complete saved assessment without re-running ML inference
   - Click "Delete" to remove valuation record (DELETE /api/predictions/<id>/)
```

---

## 6. Property Form Specification

The property form is rendered in `main.jsx` and captures all attributes required for valuation:

| Field Name | UI Label | Input Type | Options / Constraints | Required | Model Direct Feature? | Notes / Frontend Defaults |
|---|---|---|---|---|---|---|
| `Locality` | Locality | Select Dropdown | 10 Localities: Banjara Hills, Jubilee Hills, Gachibowli, Hitech City, Kondapur, Madhapur, Kukatpally, Miyapur, Manikonda, Nallagandla | Yes | Yes (Categorical) | Drives `LocationProfiles` lookup |
| `Property_Type` | Property Type | Select Dropdown | Apartment, Villa, Independent House, Penthouse | Yes | Yes (Categorical) | Default: `Apartment` |
| `Area_sqft` | Area (sq.ft) | Number Input | Min: 100 sq.ft | Yes | Yes (Numerical) | Converted to Float |
| `Bedrooms` | Bedrooms | Stepper (`- / +`) | Min: 1 | Yes | Yes (Numerical) | Default: 3 |
| `Bathrooms` | Bathrooms | Stepper (`- / +`) | Min: 1 | Yes | Yes (Numerical) | Default: 2 |
| `Balconies` | Balconies | Stepper (`- / +`) | Min: 0 | Yes | Yes (Numerical) | Default: 1 |
| `Floor` | Floor Number | Stepper (`- / +`) | Min: 0 | Yes | Yes (Numerical) | Default: 8 |
| `Total_Floors` | Total Floors | Stepper (`- / +`) | Min: 1 | Yes | Yes (Numerical) | Default: 12 |
| `Furnished` | Furnishing Status | Select Dropdown | Furnished, Semi-Furnished, Unfurnished | Yes | Yes (Categorical) | Default: empty (required selection) |
| `Property_Age` | Property Age (Years) | Number Input | Min: 0 | Yes | Yes (Numerical) | Converted to Integer |
| `Parking` | Parking | Checkbox | Checked / Unchecked | Yes | Yes (Numerical: 1 or 0) | Default: `1` |
| `Lift` | Lift | Checkbox | Checked / Unchecked | Yes | Yes (Categorical: 'Yes'/'No') | Default: `Yes` |
| `Power_Backup` | Power Backup | Checkbox | Checked / Unchecked | Yes | Yes (Categorical: 'Yes'/'No') | Default: `Yes` |
| `Security` | Security | Checkbox | Checked / Unchecked | Yes | Yes (Categorical: 'Yes'/'No') | Default: `Yes` |
| `Gym` | Gym | Checkbox | Checked / Unchecked | Yes | Yes (Categorical: 'Yes'/'No') | Default: `No` |
| `Swimming_Pool`| Swimming Pool | Checkbox | Checked / Unchecked | Yes | Yes (Categorical: 'Yes'/'No') | Default: `No` |
| `Facing` | *(Hidden/Default)* | Hardcoded String | `"East"` | Yes | Yes (Categorical) | Standard Hyderabad market baseline |
| `Water_Supply` | *(Hidden/Default)* | Hardcoded String | `"24x7"` | Yes | Yes (Categorical) | Standard Hyderabad market baseline |
| `Latitude` | *(Derived)* | Float | Derived from `LocationProfiles[locality]` | Yes | Yes (Numerical) | Pre-mapped geographic coordinate |
| `Longitude` | *(Derived)* | Float | Derived from `LocationProfiles[locality]` | Yes | Yes (Numerical) | Pre-mapped geographic coordinate |
| `Distance_Metro_km` | *(Derived)* | Float | Derived from `LocationProfiles[locality]` | Yes | Yes (Numerical) | Distance to nearest metro station |
| `Distance_School_km`| *(Derived)* | Float | Derived from `LocationProfiles[locality]` | Yes | Yes (Numerical) | Distance to nearest school |
| `Distance_Hospital_km`| *(Derived)* | Float | Derived from `LocationProfiles[locality]` | Yes | Yes (Numerical) | Distance to nearest hospital |

---

## 7. Prediction Payload

The frontend compiles and submits the following JSON payload to `POST /api/predict/`:

```json
{
  "Locality": "Banjara Hills",
  "Property_Type": "Apartment",
  "Area_sqft": 1650,
  "Bedrooms": 3,
  "Bathrooms": 2,
  "Balconies": 1,
  "Floor": 8,
  "Total_Floors": 12,
  "Property_Age": 5,
  "Furnished": "Semi-Furnished",
  "Parking": 1,
  "Facing": "East",
  "Water_Supply": "24x7",
  "Lift": "Yes",
  "Power_Backup": "Yes",
  "Security": "Yes",
  "Gym": "No",
  "Swimming_Pool": "No",
  "Latitude": 17.3684,
  "Longitude": 78.4903,
  "Distance_Metro_km": 8.1107,
  "Distance_School_km": 4.3257,
  "Distance_Hospital_km": 5.4197
}
```

---

## 8. Backend Prediction API

- **Endpoint:** `/api/predict/`
- **HTTP Method:** `POST`
- **Decorator:** `@csrf_exempt` (Session auth supported via `request.user`)
- **Process Pipeline:**
  1. Accepts JSON body or Form data.
  2. Converts payload into single-row `pandas.DataFrame`.
  3. Coerces all 13 numerical columns with `pd.to_numeric(errors="raise")`.
  4. Calls `prediction_val = float(model.predict(input_data)[0])`.
  5. Computes:
     - `price_lakhs = round(prediction_val, 2)`
     - `price_inr = round(prediction_val * 100000, 2)`
  6. Automatically creates `Prediction` record in database attached to `request.user` (or `None` if unauthenticated).
  7. Returns JSON response:
     ```json
     {
       "prediction_id": 19,
       "predicted_price_lakhs": 169.94,
       "predicted_price_inr": 16994000.00
     }
     ```
- **Error Responses:**
  - `405 Method Not Allowed`: If HTTP method is not `POST`.
  - `400 Bad Request`: If JSON decoding fails or missing/invalid numerical data.

---

## 9. Machine Learning Model Specification

- **File Path:** `ml/house_price_model.joblib`
- **Pipeline Architecture:**
  ```python
  Pipeline([
      ('preprocessor', ColumnTransformer([
          ('num', Pipeline([
              ('imputer', SimpleImputer(strategy='median')),
              ('scaler', StandardScaler())
          ]), [
              'Area_sqft', 'Bedrooms', 'Bathrooms', 'Balconies',
              'Floor', 'Total_Floors', 'Property_Age', 'Parking',
              'Distance_Metro_km', 'Distance_School_km', 'Distance_Hospital_km',
              'Latitude', 'Longitude'
          ]),
          ('cat', Pipeline([
              ('imputer', SimpleImputer(strategy='most_frequent')),
              ('onehot', OneHotEncoder(handle_unknown='ignore'))
          ]), [
              'Locality', 'Property_Type', 'Furnished', 'Lift',
              'Power_Backup', 'Security', 'Gym', 'Swimming_Pool',
              'Facing', 'Water_Supply'
          ])
      ])),
      ('regressor', LinearRegression())
  ])
  ```
- **Target Variable:** `Price_Lakhs`
- **Training Data:** `ml/hyderabad_house_prices_final.csv` (3000 rows × 24 columns)
- **Model Evaluation Metrics:** *Not explicitly logged inside the joblib file or codebase.*

---

## 10. Location System & Hyderabad LocationProfiles

To avoid requiring users to manually lookup latitude, longitude, and municipal infrastructure metrics, the system implements a curated `locationProfiles` dictionary in `main.jsx`:

```javascript
const locationProfiles = {
  "Banjara Hills": { Latitude: 17.3684, Longitude: 78.4903, Distance_Metro_km: 8.1107, Distance_School_km: 4.3257, Distance_Hospital_km: 5.4197 },
  "Gachibowli":    { Latitude: 17.3765, Longitude: 78.4905, Distance_Metro_km: 6.4175, Distance_School_km: 3.9407, Distance_Hospital_km: 5.7621 },
  "Hitech City":   { Latitude: 17.3996, Longitude: 78.4825, Distance_Metro_km: 6.5811, Distance_School_km: 4.4059, Distance_Hospital_km: 5.4496 },
  "Jubilee Hills": { Latitude: 17.3776, Longitude: 78.4961, Distance_Metro_km: 6.8247, Distance_School_km: 4.3321, Distance_Hospital_km: 5.2647 },
  "Kondapur":      { Latitude: 17.3816, Longitude: 78.4935, Distance_Metro_km: 7.5034, Distance_School_km: 3.8244, Distance_Hospital_km: 5.5081 },
  "Madhapur":      { Latitude: 17.3927, Longitude: 78.4841, Distance_Metro_km: 9.0104, Distance_School_km: 4.1946, Distance_Hospital_km: 5.0821 },
  "Manikonda":     { Latitude: 17.3758, Longitude: 78.4712, Distance_Metro_km: 7.9045, Distance_School_km: 4.4142, Distance_Hospital_km: 5.7582 },
  "Miyapur":       { Latitude: 17.3817, Longitude: 78.4900, Distance_Metro_km: 7.6346, Distance_School_km: 4.4023, Distance_Hospital_km: 4.8843 },
  "Nallagandla":   { Latitude: 17.3782, Longitude: 78.4939, Distance_Metro_km: 7.3590, Distance_School_km: 3.8493, Distance_Hospital_km: 5.8966 },
  "Kukatpally":    { Latitude: 17.4875, Longitude: 78.3958, Distance_Metro_km: 1.5000, Distance_School_km: 1.0000, Distance_Hospital_km: 1.2000 }
};
```

When a user selects a locality, the corresponding coordinates and distance metrics are automatically attached to the prediction payload and parsed by the ML model.

---

## 11. Current UI & Design System

### Design Palette
- **Background:** `#F7F5F0` (Editorial warm ivory/cream) / `#050505` (Hero dark background)
- **Primary:** `#183A37` (Deep emerald forest)
- **Secondary:** `#2F5D50` (Muted emerald)
- **Accent / Gold:** `#C89B5D` / `#E9AA24` (Refined warm gold)
- **Text Primary:** `#18201E` (Dark charcoal ink)
- **Text Muted:** `#737873` (Neutral slate gray)
- **Card Background:** `#FFFFFF` (Crisp white)

### Typography
- **Primary Font:** Inter, Arial, sans-serif
- **Headings / Large Numbers:** Georgia, serif / Playfair Display
- **Price Labels:** Uppercase bold with tracking `0.8px`

### UI Components
- **Navbar:** Sticky authenticated header with brand badge, active view pill indicators, social links, WhatsApp contact CTA, and Logout button.
- **Cinema Hero:** Luxury dark hero with headline, value proposition badges, and prominent `START VALUATION` CTA.
- **Predict Card:** Centered glass/card container with structured two-column grid, increment steppers, custom styled dropdowns, and amenity toggle pills.
- **Valuation Result Panel:** Primary estimate box with formatted Crore/Lakh display, exact INR value, price-per-sq.ft calculation, and configuration grid.
- **My Valuations View:** Clean editorial layout with active filter tabs (`⭐ Starred` / `All Valuations`), valuation cards with ⭐ bookmark controls, Delete confirmation modal, and saved report viewer.

---

## 12. Prediction Result & Valuation Report

When inference completes (or when viewing a saved valuation report via "View Report →"), the system presents:
1. **Estimated Market Value:**
   - Formatted in **Crores** if $\ge 100\text{ Lakhs}$ (e.g., `₹1.72 Cr`)
   - Formatted in **Lakhs** if $< 100\text{ Lakhs}$ (e.g., `₹95.50 Lakh`)
2. **Exact Raw INR Valuation:** Formatted with Indian locale numbering (e.g., `₹1,72,00,000.00`).
3. **Price per Sq.Ft:** Automatically computed (`Math.round(price_inr / area_sqft)` $\rightarrow$ `₹11,467 / sq.ft.`).
4. **Property Summary Cards:**
   - Locality & Hyderabad badge
   - Property Type
   - Area in sq.ft.
   - Configuration (`3 BHK · 2 Bath`)
   - Furnishing Status
   - Property Age
5. **Disclaimer:** Clear notice that values represent statistical estimates based on machine learning.

---

## 13. Current Feature Status Matrix

| Feature | Status | Implementation Details |
|---|---|---|
| **User Authentication** | **IMPLEMENTED** | Django session login, registration, logout, and session check (`/api/auth/*`). |
| **Overview Landing** | **IMPLEMENTED** | Cinema Hero, value proposition pillars, Why EstatePredict section. |
| **Property Valuation Form** | **IMPLEMENTED** | 10 Localities, BHK/Bath steppers, area input, amenities, LocationProfiles injection. |
| **ML Inference API** | **IMPLEMENTED** | `POST /api/predict/` running Scikit-Learn pipeline on 23 features. |
| **Valuation Report View** | **IMPLEMENTED** | Dual-mode report (post-prediction + saved history viewer). |
| **Automatic History Persistence** | **IMPLEMENTED** | Every successful prediction saved to `Prediction` model linked to user account. |
| **My Valuations Page** | **IMPLEMENTED** | Dedicated `/valuations` view accessible via authenticated navigation. |
| **Starred / Bookmark Filter** | **IMPLEMENTED** | `is_starred` toggle with immediate optimistic update and backend sync. |
| **Valuation Deletion** | **IMPLEMENTED** | Delete button with modal confirmation and backend deletion. |
| **Cross-User Security Enforcement**| **IMPLEMENTED** | Strict ownership checking on all read/write/delete history actions. |
| **What-If Valuation Scenarios** | **IMPLEMENTED** | Sensitivity analysis adjusting Furnishing and 6 model amenities without database mutation. |
| **Price Insights & Market Data (V1 & V2)** | **IMPLEMENTED** | Dedicated authenticated `/price-insights` view with 3 summary cards, 11 Hyderabad locality benchmarks, and interactive **Locality Details (V2)** including historical price trend chart, market position, and authenticated user's **EstatePredict Connection** comparison. |

| **Property Comparison** | **NOT IMPLEMENTED** | Not yet created. |
| **Locality Explorer** | **NOT IMPLEMENTED** | Not yet created. |
| **Market Analytics / Charts** | **NOT IMPLEMENTED** | Not yet created. |
| **EMI Calculator** | **NOT IMPLEMENTED** | Not yet created. |
| **Model Explainability (SHAP/LIME)**| **NOT IMPLEMENTED** | Not yet created. |


---

## 14. Current Backend & Model Health

- **Backend Connection:** Fully functional on `http://127.0.0.1:8000`.
- **Frontend Reverse Proxy:** Configured in `vite.config.js` forwarding `/api` requests seamlessly.
- **Model In-Memory Loading:** `house_price_model.joblib` loads cleanly at Django server boot without warnings.
- **Database & Migrations:** SQLite database synchronized; migrations up to `0002_prediction_is_starred` applied.
- **CORS / Cookies:** Working across all local development ports (`5173`, `5174`, `5175`).

---

## 15. Known Issues & Operational Considerations

1. **Google Sign-In Placeholder:** The "Sign in with Google" button on the Login page is a frontend placeholder; backend Google OAuth is not configured.
2. **Hardcoded Facing & Water Supply:** `Facing` is currently fixed to `"East"` and `Water_Supply` to `"24x7"` in the frontend payload.

---

## 16. Git / Version Control State

- **Git Repository:** Not initialized in the current workspace directory (directory is managed as an application project package).

---

## 17. Future Development Roadmap

All future additions must align with our primary problem statement:

> *"A real estate startup wants a model that estimates house prices based on property features, to help set fair listing prices automatically."*

### Planned Features by Priority

1. **What-If Feature Impact Analysis (High Priority):**
   - *Purpose:* Allows sellers/buyers to adjust specific property variables (e.g., adding Power Backup, modifying floor, upgrading furnishing) to evaluate the marginal value change on estimated listing price.
2. **Property Valuation Comparison (Medium-High Priority):**
   - *Purpose:* Side-by-side comparison of 2–3 saved valuations to evaluate relative price differences and price/sq.ft. across Hyderabad localities.
3. **Locality Market Explorer (Medium Priority):**
   - *Purpose:* Inform listing decisions with locality-level pricing baselines and amenity availability trends.
4. **Valuation Report PDF Export (Medium Priority):**
   - *Purpose:* Export valuation estimates into professional PDF summaries for client presentations.

---

## 18. Core Development Principle

```
      Property Features & Specifications
                     ↓
         ML Price Prediction Model
                     ↓
       Data-Backed Property Valuation
                     ↓
       Optimal Listing Price Decision
```

*Development Rule:* The machine learning pricing engine is the nucleus of EstatePredict. All new features must directly assist the user in discovering, evaluating, explaining, or applying property listing valuations.

---

## 19. Development Constraints & Guardrails

1. **Model Integrity:** Do not alter the feature column ordering or delete input features in `views.py` without updating and re-exporting `house_price_model.joblib`.
2. **API Contract Preservation:** `POST /api/predict/` must continue accepting the 23 standard property fields and returning `predicted_price_lakhs` and `predicted_price_inr`.
3. **Strict User Ownership:** Any history or valuation query must filter by `request.user` and reject unauthorized access.
4. **Design Consistency:** Maintain the established EstatePredict palette (`#F7F5F0`, `#183A37`, `#C89B5D`, `#18201E`) and avoid cluttered SaaS dashboard widgets.
5. **Incremental Delivery:** Implement one feature at a time and validate end-to-end before proceeding.

---

## 20. Final Executive Summary

- **Current Product:** ESTATEPREDICT — Hyderabad Real Estate Automated Valuation Platform
- **Current Stack:** React 18 + Vite | Django 6.1 REST API | Scikit-Learn Linear Regression Pipeline | SQLite3
- **Core Prediction Flow:** 23 Property Features $\rightarrow$ Scikit-Learn Pipeline $\rightarrow$ Price (Lakhs & INR) $\rightarrow$ Auto-saved to History $\rightarrow$ Detailed Valuation Report
- **Authentication:** Native Django session cookies with user registration, login, and protected history
- **Current Active Features:** Overview Hero, Property Details Form, ML Inference, Valuation Report, Dedicated My Valuations Page, ⭐ Starred Filtering, Historical Report View, Delete Valuation
- **Current ML Model:** Scikit-learn Pipeline (Median/StandardScaler + Mode/OneHotEncoder + LinearRegression) trained on 3,000 Hyderabad property records
- **Next Recommended Development Step:** Implement **What-If Valuation Sensitivity Analysis** to simulate price changes when upgrading amenities, floor, or furnishing status.

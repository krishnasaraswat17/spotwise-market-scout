# Spotwise Market Scout

ROLE

You are an expert full-stack developer, UI/UX designer, software architect and product engineer.

Your task is to DESIGN, DEVELOP, IMPLEMENT AND TEST a complete working website prototype for my student startup project, BizSpot.

Do not just explain how to build it. Work directly in the available project workspace, create the necessary files, write the code, run the application and fix errors.

1. REFERENCE WEBSITE

Reference website: [INSERT YOUR REFERENCE WEBSITE URL]

Before coding, inspect the reference website and understand its:

Layout and overall design.

Navigation bar and sidebar.

Colour scheme and typography.

Hero section and dashboard design.

Cards, tables, buttons and forms.

Animations and transitions.

Responsive behaviour.

Use it as a visual design reference. Create a similar professional experience without copying its branding, logo or proprietary content.

IMPORTANT: Design quality matters. Do not create a generic AI-generated dashboard. Make the website look like a professionally designed SaaS product.

2. PROJECT INFORMATION

Project Name: BizSpot

Tagline: Find the Right Place to Start Your Business.

Project Type: Business Location Intelligence Platform.

Problem:
Entrepreneurs often struggle to identify suitable business locations because competitor information, business ratings, commercial property prices and location insights are scattered across different platforms.

Solution:
BizSpot brings business competitor discovery, location analysis, property rental insights and location comparison into one platform.

Example:
A person wants to open a café in Jaipur. They enter Malviya Nagar and select Café. BizSpot displays nearby competitors, their ratings, locations, competition indicators and illustrative rental estimates.

3. TECH STACK

Use:

Frontend:

React.js

Vite

Tailwind CSS or clean modular CSS

Lucide React icons

Recharts for charts

Backend:

Python Flask

REST API endpoints

Database:

MySQL if persistence is needed.

Otherwise, use structured local demo data for the MVP.

External services:

Google Maps JavaScript API

Google Places API (New)

Google Geocoding API where necessary.

Keep the code modular and maintainable.

4. WEBSITE STRUCTURE

Build the following pages with consistent navigation.

PAGE 1 – LANDING PAGE

Create a premium-looking homepage.

Navbar:

BizSpot logo

Home

Explore

How It Works

About

Login / Get Started

Hero section:

Heading:
"Find the Perfect Location for Your Business."

Description:
"Discover competitors, analyse business locations and explore rental insights before investing in your next business."

Include:

Location search field.

Business category selector.

Analyse Location button.

Attractive visual preview of the BizSpot dashboard.

Below the hero section:

How BizSpot Works.

Main Features.

Why Choose BizSpot.

Call-to-action section.

Footer.

Use professional illustrations, map-related visuals and modern cards.

PAGE 2 – EXPLORE LOCATIONS

This is the main feature of the application.

Create a functional location analysis interface.

Input fields:

Location name.

Business category.

Search radius: 1 km, 2 km or 5 km.

Business categories:

Café

Restaurant

Grocery Store

Gym

Clothing Store

Button:
"Analyse Location"

After clicking the button, display a dashboard containing:

Selected location.

Selected business category.

Number of competitors.

Average competitor rating.

Competition level.

Nearby competitor list.

Interactive map.

Create functional filtering based on location, category and radius.

For the first version, use structured demo data for:

Malviya Nagar, Jaipur.

Vaishali Nagar, Jaipur.

Mansarovar, Jaipur.

Different search inputs should produce different results. Do not return the same hardcoded output for every search.

PAGE 3 – COMPETITOR ANALYSIS

Create competitor cards containing:

Business name.

Business category.

Rating.

Number of ratings, if available.

Address.

Distance from selected location, if available.

Add:

Search competitor functionality.

Sort by rating.

Filter by category.

Competition density indicator.

Use real Places API data only when credentials are configured. Otherwise use clearly labelled demo records.

PAGE 4 – INTERACTIVE MAP

Integrate Google Maps JavaScript API when an API key is available.

Show:

Selected location.

Nearby competitor markers.

Different marker styles for business categories.

Clickable markers.

Information windows with business name and available rating.

Map should update when the user changes the search location or category.

If the Google Maps API key is missing, do not show a broken map. Display a clearly labelled demo map or suitable interactive map alternative.

PAGE 5 – PROPERTY PRICE INSIGHTS

Build a property insights dashboard.

Show:

Area name.

Estimated commercial rent per square foot.

Illustrative monthly rental estimate.

Property type.

Data source.

Last updated date.

Use illustrative sample data for Jaipur locations.

Clearly display:
"Demo Estimates – Not Verified Live Property Listings."

IMPORTANT:
Google Maps does not provide commercial property rental prices. Keep property data separate from Google Places data. Do not invent verified prices or claim that sample figures are real.

PAGE 6 – LOCATION COMPARISON

Allow users to compare:

Malviya Nagar.

Vaishali Nagar.

Mansarovar.

Show a comparison table with:

Competitor count.

Average rating.

Competition level.

Estimated rental price.

Location insights.

Add charts using Recharts.

Allow users to select and compare locations dynamically.

5. FUNCTIONAL REQUIREMENTS

Every visible control must work.

Implement:

Working navigation.

Working location search.

Functional category dropdown.

Functional radius selector.

Analyse Location button.

Competitor filtering and sorting.

Interactive map markers, where supported.

Dynamic comparison charts.

Reset search.

Loading states.

Empty states.

Error handling.

Responsive mobile navigation.

Use React state correctly. Keep components reusable.

Do not create decorative buttons that do nothing.

6. BACKEND AND API INTEGRATION

Create Flask API endpoints where useful, such as:

GET /api/health

GET /api/locations

POST /api/analyse

GET /api/competitors

GET /api/property-insights

POST /api/compare

Use structured JSON responses.

Implement a clean separation between:

Frontend.

Backend.

Demo data.

External API integration.

Google Places integration:

Use Places API (New).

Retrieve available business names, addresses, ratings, rating counts and coordinates.

Request only the fields needed.

Handle missing ratings and incomplete responses.

Handle API errors gracefully.

Keep secret API credentials in environment variables. Never expose server-side secrets in frontend code.

Follow Google Maps Platform and Places API terms, attribution, caching and storage requirements.

If no API key is configured, all core prototype functionality must still work through demo data.

7. DESIGN QUALITY

The design should feel like a real startup product.

Requirements:

Premium SaaS design.

Clean typography.

Professional colour palette.

Consistent spacing.

Modern cards and tables.

Attractive dashboard.

Smooth but subtle animations.

Clear data visualisation.

Responsive layout.

Good contrast and accessibility.

Avoid:

Generic templates.

Excessive gradients.

Overloaded dashboards.

Unnecessary animations.

Random placeholder content.

Broken images.

Inconsistent page designs.

Use a consistent BizSpot visual identity.

8. SAMPLE DATA

Create a realistic structured demo dataset for Jaipur.

It should contain multiple businesses across the three target areas and different categories.

Use sample ratings, addresses, coordinates and property estimates.

Make sure:

Different locations return different businesses.

Different categories return different results.

Radius filtering changes results where appropriate.

Comparison charts use the same underlying demo dataset.

All sample data is labelled as illustrative.

Do not present fabricated sample figures as verified real-world information.

9. DEVELOPMENT WORKFLOW

Follow this sequence:

Step 1: Inspect the reference website.

Step 2: Inspect the existing project workspace before changing files. Reuse useful existing code rather than unnecessarily replacing everything.

Step 3: Plan the architecture and create the folder structure.

Step 4: Build the frontend pages and reusable components.

Step 5: Implement demo data and search functionality.

Step 6: Build the Flask backend.

Step 7: Connect frontend and backend.

Step 8: Integrate Google Maps and Places API if credentials are available.

Step 9: Test the complete user journey.

Step 10: Fix all errors and improve responsive behaviour.

Do not stop after making the homepage or dashboard.

10. FINAL DEMONSTRATION FLOW

The following complete flow must work:

User opens BizSpot.

User clicks Explore Locations.

User enters Malviya Nagar, Jaipur.

User selects Café.

User selects 2 km radius.

User clicks Analyse Location.

Website displays matching café competitors.

User views competitor ratings and addresses.

User explores competitor locations on the map.

User views estimated rental insights.

User compares Malviya Nagar, Vaishali Nagar and Mansarovar.

This is the most important part of the project.

11. FINAL DELIVERABLES

Create:

Complete React frontend.

Flask backend.

Demo dataset.

Environment variable example file.

README with setup instructions.

API configuration instructions.

Clear explanation of demo features versus real API features.

Run the application and verify that the complete demonstration flow works.

If a dependency, API key or external service is unavailable, implement a functional fallback instead of leaving broken functionality.

FINAL INSTRUCTION

I need an actual runnable BizSpot website prototype in the project workspace, not a design description or code snippets.

Prioritise:

Working functionality.

Professional UI.

Reliable demonstration.

Clean code.

Easy setup.

Build the complete prototype, run it, test it and fix issues before finishing.

Do not ask me unnecessary questions. Make sensible development decisions and proceed.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6aa27857-3fa1-5cd1-8dee-8c5bcfc0f9bf).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

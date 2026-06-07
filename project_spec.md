# 🏏 Cricket Live Score Platform – Frontend Spec (MVP)

## 🎯 Goal

Build a modern, clean, mobile-friendly cricket live score UI inspired by Cricbuzz/Crex, but more minimal and visually appealing.

---

## 🧩 Pages Required

### 1. Home Page (Match List)

* Tabs:

  * Live Matches
  * Upcoming Matches
  * Finished Matches

* Each match should be shown as a **card**:

  * Team 1 vs Team 2
  * Score (if live)
  * Status (Live / Upcoming / Finished)
  * Small highlight text (e.g., "Tight Match", "High Scoring")

* UI Style:

  * Rounded cards
  * Shadow
  * Clean spacing
  * Mobile-first design

---

### 2. Match Detail Page

Sections:

#### 🟢 Match Header

* Team names
* Score
* Overs
* Match status

#### 🟢 Tabs:

* Scorecard
* Commentary
* Stats (placeholder)

---

### 3. Scorecard Section

* Batting table:

  * Player name
  * Runs
  * Balls
  * Strike rate

* Bowling table:

  * Bowler
  * Overs
  * Runs
  * Wickets

---

### 4. Commentary Section

* List of commentary items:

  * Over number
  * Text description

---

## 🎨 Design Requirements

* Use modern UI (similar to Cricbuzz but cleaner)
* Use card-based layout
* Use good typography
* Add spacing and alignment properly

---

## ⚡ Behavior

* Clicking a match → opens match detail page
* Tabs should switch content without reload

---

## 🚫 Avoid

* Do NOT add login/signup
* Do NOT add backend logic
* Use dummy/static data

---

## 💡 Bonus (if possible)

* Add a small "AI Insight" badge on match cards
* Add loading skeletons


---

## 🔮 Live Match Prediction Feature (NEW)

### 🎯 Goal

Enhance live matches by showing a simple prediction of which team is likely to win.

---

## 🧩 Where to Show

### 1. On Match Cards (Home Page)

* Show a small prediction bar or text:

  * Example:

    * "IND 65% 🔵 | AUS 35%"
    * "India slightly ahead"

* Style:

  * Small horizontal progress bar OR text badge
  * Should not clutter UI

---

### 2. On Match Detail Page

Add a new section:

#### 🔮 Win Prediction

Display:

* Team 1 win probability %
* Team 2 win probability %
* Visual bar (split between two teams)

Example:
[ IND 🔵 65% | 35% AUS 🟡 ]

Below it:

* Short AI insight:

  * "India is ahead due to higher run rate and fewer wickets lost"

---

## ⚙️ Logic (Frontend Only – Dummy for Now)

Use simple logic with dummy/static data:

* If match is live:

  * Assign random or semi-random percentages
  * Ensure total = 100%

Example:

* Team1: 60%
* Team2: 40%

---

## 🎨 UI Requirements

* Use a progress bar or segmented bar
* Use team colors if possible
* Smooth animation when loading
* Keep it clean and minimal

---

## ⚡ Behavior

* Only show prediction for LIVE matches
* Hide for upcoming/finished matches

---

## 🚀 Future Upgrade (DO NOT IMPLEMENT NOW)

* Real prediction using:

  * Run rate
  * Required rate
  * Wickets
* AI-based insights

---

## 🏏 Teams & Players Page (NEW)

### 🎯 Goal

Allow users to explore cricket teams by league and view players inside each team.

---

## 🧩 Page Structure

### 1. Teams Page

#### 🔝 League Selector (Top Section)

* Display selectable league tabs or dropdown:

  * IPL
  * ICC
  * BBL
  * Other leagues (optional)

* UI:

  * Horizontal scroll tabs OR dropdown
  * Highlight selected league

---

### 2. Teams List (Based on Selected League)

When a league is selected, show list of teams.

#### Example (IPL):

* RCB (Royal Challengers Bangalore)
* CSK (Chennai Super Kings)
* MI (Mumbai Indians)
* KKR (Kolkata Knight Riders)
* RR, SRH, DC, PBKS, GT, LSG

#### UI:

* Use card/grid layout
* Each team card should include:

  * Team name
  * Short name (RCB, CSK)
  * Logo placeholder
  * Optional: team color theme

---

### 3. Team Detail Page

When user clicks a team → open team detail page.

#### 🟢 Team Header

* Team name
* Logo placeholder
* League name

---

### 4. Players List

Display list of players in that team.

#### Player Card:

* Player name
* Role (Batsman / Bowler / All-rounder / Wicketkeeper)
* Optional:

  * Batting style
  * Bowling style

#### Example Players (IPL Dummy Data):

* Virat Kohli (Batsman)
* Faf du Plessis (Batsman)
* Glenn Maxwell (All-rounder)
* Mohammed Siraj (Bowler)

---

## 🎨 UI Requirements

* Clean modern design
* Card-based layout
* Smooth transitions between pages
* Highlight selected league clearly
* Mobile responsive

---

## ⚡ Behavior

* Default league: IPL
* Switching league → updates teams list dynamically
* Clicking team → navigates to team detail page
* No page reload for tab switching (if possible)

---

## ⚙️ Data (Dummy for Now)

Use static/mock data:

* Predefine leagues
* Predefine teams per league
* Predefine players per team

---

## 🚫 Avoid

* No backend integration
* No real API calls
* No login system

---

## 🚀 Future Upgrade (DO NOT IMPLEMENT NOW)

* Fetch real teams from API
* Player statistics
* Team performance analytics
* Search teams/players



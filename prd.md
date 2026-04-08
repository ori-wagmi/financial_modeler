# Financial Projection Web App – PRD

## 🧠 Overview

This web application allows users to model and project monthly revenue for a community space based on configurable revenue streams.

The primary goal is to:
- Estimate total monthly revenue
- Understand revenue breakdown across streams
- Compare against a target goal (default: $8,000/month)

This tool is designed for quick iteration and scenario testing.

---

## 🎯 Goals

- Provide a simple interface to input pricing and quantities
- Automatically calculate projected monthly revenue
- Visualize revenue distribution across streams
- Show how far above/below the target the projection is


---

## 💰 Revenue Streams

The app supports 5 revenue streams:

1. Coworking (Monthly)
   - Price per month
   - Number of members

2. Coworking (Daily)
   - Price per day
   - Number of day-pass visits per month

3. Membership (Monthly)
   - Price per month
   - Number of members

4. Member Events
   - Price per hour
   - Hours booked per month

5. Major Events
   - Price per hour
   - Hours booked per month

---

## 🧮 Revenue Calculation

Coworking Monthly Revenue = price_monthly * quantity  
Coworking Daily Revenue = price_daily * visits_per_month  
Membership Revenue = price_membership * quantity  
Member Events Revenue = hourly_rate * hours_per_month  
Major Events Revenue = hourly_rate * hours_per_month  

Total Revenue = sum(all streams)  

Delta = Total Revenue - Target  

- If Delta > 0 → above target  
- If Delta < 0 → below target  

---

## 🎛 Inputs

### Global
- targetRevenue (number, default: 8000)

### Per Revenue Stream
Each stream has:
- price (number)
- quantity OR hours (number)

### Data Model

type RevenueStream = {
  id: string
  name: string
  price: number
  unit: "monthly" | "daily" | "hourly"
  quantity?: number
  hours?: number
}

---

## 📊 Outputs

### Summary Metrics
- Total Monthly Revenue
- Target Revenue
- Difference (absolute + %)

### Revenue Breakdown
- Revenue per stream (absolute)
- % contribution per stream

### Visualizations

Bar Chart:
- X-axis: Revenue Streams
- Y-axis: Revenue ($)

Pie Chart:
- Distribution of total revenue by stream

### Target Indicator
- Progress toward target

---

## 🖥 UI / UX

### Layout

Top Section:
- Target revenue input
- Total revenue display
- Delta (above/below target)

Middle Section:
- 5 revenue stream cards

Each card includes:
- Name of stream
- Input: Price
- Input: Quantity OR Hours
- Computed monthly revenue (read-only)

Bottom Section:
- Bar chart
- Pie chart

---

## 🧱 Component Structure

App  
 ├── Header (Target + Summary)  
 ├── RevenueStreams  
 │    ├── StreamCard (x5)  
 ├── Charts  
 │    ├── BarChart  
 │    ├── PieChart  

---

## 💾 Persistence

- Use localStorage to persist:
  - All input values
  - Target revenue

---

## ⚙️ State Management

type AppState = {
  targetRevenue: number
  streams: RevenueStream[]
}

Derived values:
- totalRevenue
- revenuePerStream
- percentages
- delta

---

## 🧪 Edge Cases

- Empty inputs → treat as 0
- Negative values → disallowed
- All streams = 0 → show empty state

---

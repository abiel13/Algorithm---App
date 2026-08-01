# 🚕 Dispatch Engine

I was thinking about how apps like Uber always seem to know which driver to send.

Finding the closest driver sounds easy until you imagine doing it with millions of drivers spread across a city.

So I decided to build a tiny dispatch engine to understand how the problem works before jumping into fancy algorithms.

## What it does

- Move the passenger by clicking anywhere on the map.
- Simulate multiple available drivers.
- Find and highlight the closest driver in real time.
- Display basic dispatch information like distance and ETA.
- Show how many comparisons the current algorithm performs.

It's a simple project, but it answers a question I've had for a while:

> *How would I build this myself?*

---

## How it works

Right now the dispatch engine uses the most straightforward solution possible.

Every time the passenger moves, it loops through every driver, calculates the distance, and keeps track of whichever one is closest.

```ts
let closest = null;
let shortest = Infinity;

for (const driver of drivers) {
    const d = distance(driver, passenger);

    if (d < shortest) {
        shortest = d;
        closest = driver;
    }
}
```

It's simple, easy to understand, and works perfectly...

...until you imagine doing it with a few million drivers.

---

## The interesting part

Building the brute-force version first made me realize why companies don't stop here.

With 10 drivers...

10 distance calculations.

With 100,000 drivers...

100,000 distance calculations.

With millions of drivers, that approach quickly becomes impractical.

That's where spatial data structures start becoming interesting.

This project intentionally stops before that optimization because I wanted to understand the problem first.

---

## Tech

- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Vite

---

## Why I built this

This is part of my **Algorithm → App** series.

Instead of solving algorithms in isolation, I'm trying to understand why they exist by building software that actually needs them.

My goal isn't interview prep.

It's becoming a better engineer.

---

## Next

The next version of this project will replace the brute-force search with a proper spatial search structure and compare the performance between the two approaches.

I'm curious to see just how much faster it can get.
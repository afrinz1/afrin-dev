"use strict";
/* Centralised API configuration for the portfolio.
   The LeetCode dashboard reads every endpoint from here, so the base URL and
   the paths live in exactly one place. Nothing secret: this API is public and
   read-only, and it is the same URL used in production. */
window.PORTFOLIO_API = {
  base: "https://afrin-dev-leetcode-backend-production.up.railway.app/api/v1",
  timeout: 30000,
  endpoints: {
    profile: "/leetcode/profile/",
    activity: "/leetcode/activity/",
    submissions: "/leetcode/submissions/",
    health: "/health/"
  }
};

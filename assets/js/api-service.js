"use strict";
/* Reusable JSON fetch service for the portfolio.
   One request helper with an AbortController and a timeout, wrapped in small
   named calls. No framework, no dependencies, no frontend caching (the Django
   backend owns caching). Aborts propagate as AbortError so callers can ignore
   them when a view is torn down. */
(function () {
  var cfg = window.PORTFOLIO_API || { base: "", timeout: 30000, endpoints: {} };

  function request(path, options) {
    options = options || {};
    var url = /^https?:/i.test(path) ? path : cfg.base + path;
    var controller = new AbortController();
    var external = options.signal;

    function abort() { controller.abort(); }
    if (external) {
      if (external.aborted) controller.abort();
      else external.addEventListener("abort", abort, { once: true });
    }
    var timer = setTimeout(abort, options.timeout || cfg.timeout);

    return fetch(url, {
      method: "GET",
      headers: { "Accept": "application/json" },
      signal: controller.signal
    }).then(function (response) {
      if (!response.ok) {
        var error = new Error("Request failed: " + response.status);
        error.status = response.status;
        throw error;
      }
      return response.json();
    }).finally(function () {
      clearTimeout(timer);
      if (external) external.removeEventListener("abort", abort);
    });
  }

  window.LeetCodeAPI = {
    request: request,
    getHealth: function (options) { return request(cfg.endpoints.health, options); },
    getProfile: function (options) { return request(cfg.endpoints.profile, options); },
    getActivity: function (options) { return request(cfg.endpoints.activity, options); },
    getSubmissions: function (options) { return request(cfg.endpoints.submissions, options); }
  };
})();

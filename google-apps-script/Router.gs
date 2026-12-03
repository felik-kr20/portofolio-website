/**
 * Router.gs — Routing berdasarkan action parameter
 * Mendispatch GET dan POST ke handler yang sesuai
 */

var Router = (function () {

  // ─── GET Routes ─────────────────────────────────────────────────────────────

  function handleGet(action, params) {
    switch (action) {
      // Analytics
      case 'getViews':
        return PageViewHandler.getViews(params);
      case 'getLast7DaysViews':
        return PageViewHandler.getLast7DaysViews(params);
      case 'getClicks':
        return ContactClickHandler.getClicks(params);

      // Settings
      case 'getSetting':
        return SettingsHandler.getSetting(params);

      // CV Requests
      case 'getCVRequests':
        return CVRequestHandler.getCVRequests(params);

      // Setup
      case 'initSheets':
        return Setup.initializeSheets();

      default:
        return jsonResponse({ success: false, error: 'Unknown GET action: ' + action }, 400);
    }
  }

  // ─── POST Routes ────────────────────────────────────────────────────────────

  function handlePost(action, body) {
    switch (action) {
      // Analytics
      case 'recordView':
        return PageViewHandler.recordView(body);
      case 'recordClick':
        return ContactClickHandler.recordClick(body);

      // Settings
      case 'setSetting':
        return SettingsHandler.setSetting(body);

      // CV Requests
      case 'recordCVRequest':
        return CVRequestHandler.recordCVRequest(body);

      default:
        return jsonResponse({ success: false, error: 'Unknown POST action: ' + action }, 400);
    }
  }

  return { handleGet: handleGet, handlePost: handlePost };
})();

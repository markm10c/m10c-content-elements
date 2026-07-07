import {
  usePreviewSender
} from "../chunk-VQWMD2FO.js";

// src/pods/website-pages/hooks/use-website-page-data.ts
import { useEffect, useState } from "react";
function useWebsitePageData(config) {
  const [apiData, setApiData] = useState(
    config.initialData ?? {}
  );
  const [previewData, setPreviewData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPreview] = useState(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).has("preview") || window.self !== window.top;
  });
  useEffect(() => {
    if (!isPreview) return;
    function handleMessage(event) {
      const message = event.data;
      if (message?.type !== "m10c-cms-preview") return;
      if (message.pagePath === config.path) {
        setPreviewData(message.content);
      }
    }
    window.addEventListener("message", handleMessage);
    window.parent.postMessage({ type: "m10c-cms-preview-ready" }, "*");
    return () => window.removeEventListener("message", handleMessage);
  }, [isPreview, config.path]);
  useEffect(() => {
    if (isPreview || config.initialData || !config.fetchData) return;
    setIsLoading(true);
    config.fetchData().then((result) => {
      setApiData(result);
      setIsLoading(false);
    });
  }, [isPreview, config.initialData, config.fetchData, config.path]);
  return {
    // Fall back to published data until this page's own edits arrive.
    data: isPreview ? previewData ?? apiData : apiData,
    isPreview,
    isLoading
  };
}

// src/pods/website-pages/hooks/use-website-global-data.ts
import { useEffect as useEffect2, useState as useState2 } from "react";
function useWebsiteGlobalData(config) {
  const [previewData, setPreviewData] = useState2(null);
  const [isPreview] = useState2(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).has("preview") || window.self !== window.top;
  });
  useEffect2(() => {
    if (!isPreview) return;
    function handleMessage(event) {
      const message = event.data;
      if (message?.type !== "m10c-cms-preview") return;
      const globalData = message.globals?.[config.path];
      if (globalData !== void 0) {
        setPreviewData(globalData);
      }
    }
    window.addEventListener("message", handleMessage);
    window.parent.postMessage({ type: "m10c-cms-preview-ready" }, "*");
    return () => window.removeEventListener("message", handleMessage);
  }, [isPreview, config.path]);
  return {
    data: isPreview && previewData !== null ? previewData : config.initialData ?? {},
    isPreview,
    isLoading: false
  };
}
export {
  usePreviewSender,
  useWebsiteGlobalData,
  useWebsitePageData
};
//# sourceMappingURL=hooks.js.map
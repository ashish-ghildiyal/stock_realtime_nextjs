import React, {useEffect, useRef} from 'react'

const useTradingViewWidget = (scriptUrl: string, 
    config: 
    Record<string, unknown>, height=600) => {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (container.dataset.loaded) return;

    // Create widget container
    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container";
    widgetDiv.style.height = `${height}px`;
    widgetDiv.style.width = "100%";
    container.appendChild(widgetDiv);

    // Create config script
    const configScript = document.createElement("script");
    configScript.type = "text/javascript";
    configScript.innerHTML = `
      new window.TradingView.widget(${JSON.stringify(config)});
    `;
    // widgetDiv.appendChild(configScript);

    // Load TradingView script
    const script = document.createElement("script");
    script.src = scriptUrl;
    script.type = "text/javascript";
    script.async = true;
    widgetDiv.appendChild(script);

    container.dataset.loaded = "true";

    return () => {
      container.innerHTML = "";
      delete container.dataset.loaded;
    };
  }, [scriptUrl, config, height]);

  return containerRef;
};

export default useTradingViewWidget
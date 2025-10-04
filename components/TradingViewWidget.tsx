"use client";
import useTradingViewWidget from '@/hooks/useTradingViewWidget';
import React, { useEffect, useRef, memo } from 'react';

interface TradingViewWidgetProps {
    title?: string;
    scriptUrl?: string;
    config?: Record<string, unknown>;
    height?: number;
    className?: string;
}

function TradingViewWidget({
    title,
    scriptUrl,
    config,
    height = 600,
    className,
}: TradingViewWidgetProps) {
  const container = useTradingViewWidget(scriptUrl ?? '', config ?? {}, height);
  console.log(container)
  return (
    <div className='w-full'>
        {title && <h3 className='font-semibold text-2xl text-gray-100'>{title}</h3>}
    <div className="tradingview-widget-container" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright"><a href="https://www.tradingview.com/markets/" rel="noopener nofollow" target="_blank"><span className="blue-text">Market summary</span></a><span className="trademark"> by TradingView</span></div>
    </div>
    </div>
  );
}

export default memo(TradingViewWidget);

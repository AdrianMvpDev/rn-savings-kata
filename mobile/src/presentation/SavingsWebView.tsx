import React, { useCallback, useEffect, useRef } from 'react';
import { StyleSheet } from 'react-native';
import WebView, {
  type WebViewMessageEvent,
  type WebViewProps,
} from 'react-native-webview';

import { useSavings } from './hooks/useSavings';

import { confirmSaving } from '../infrastructure/native/savingsConfirmation';

import {
  createSavingUpdatedMessage,
  handleSavingsWebMessage,
} from '../infrastructure/webview/savingsWebViewBridge';

type WebViewWithRef = React.ForwardRefExoticComponent<
  WebViewProps & React.RefAttributes<WebView>
>;

const WebViewComponent = WebView as unknown as WebViewWithRef;
const SAVINGS_WEB_URL = 'http://10.0.2.2:3000';

export function SavingsWebView() {
  const webViewRef = useRef<WebView>(null);
  const isWebViewLoaded = useRef(false);

  const { saved, addSaving } = useSavings();

  const sendSavedValue = useCallback(() => {
    if (!isWebViewLoaded.current) {
      return;
    }

    webViewRef.current?.postMessage(createSavingUpdatedMessage(saved));
  }, [saved]);

  const handleAddSaving = useCallback(
    async (amount: number) => {
      const confirmed = await confirmSaving(amount);

      if (!confirmed) {
        return;
      }

      addSaving(amount);
    },
    [addSaving],
  );

  const handleMessage = useCallback(
    async (event: WebViewMessageEvent) => {
      await handleSavingsWebMessage(event.nativeEvent.data, handleAddSaving);
    },
    [handleAddSaving],
  );

  useEffect(() => {
    sendSavedValue();
  }, [sendSavedValue]);

  const handleLoadEnd = () => {
    isWebViewLoaded.current = true;
    sendSavedValue();
  };

  return (
    <WebViewComponent
      ref={webViewRef}
      source={{ uri: SAVINGS_WEB_URL }}
      onMessage={handleMessage}
      onLoadEnd={handleLoadEnd}
      style={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

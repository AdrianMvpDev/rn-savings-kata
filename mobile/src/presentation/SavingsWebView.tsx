import { useEffect, useRef } from 'react';
import { StyleSheet } from 'react-native';
import WebView, {
  type WebViewMessageEvent,
  type WebViewProps,
} from 'react-native-webview';
import { useDispatch, useSelector } from 'react-redux';

import { addSaving } from '../application/savingsSlice';
import type { RootState } from '../application/store';

type AddSavingMessage = {
  type: 'ADD_SAVING';
  payload: {
    amount: number;
  };
};

type SavingUpdatedMessage = {
  type: 'SAVING_UPDATED';
  payload: {
    saved: number;
  };
};

type WebMessage = AddSavingMessage;

type WebViewWithRef = React.ForwardRefExoticComponent<
  WebViewProps & React.RefAttributes<WebView>
>;

const WebViewComponent = WebView as unknown as WebViewWithRef;
const WEB_APP_URL = 'http://10.0.2.2:3000';

function createSavingUpdatedMessage(saved: number): string {
  const message: SavingUpdatedMessage = {
    type: 'SAVING_UPDATED',
    payload: {
      saved,
    },
  };

  return JSON.stringify(message);
}

function isAddSavingMessage(message: unknown): message is AddSavingMessage {
  if (!message || typeof message !== 'object') {
    return false;
  }

  const candidate = message as Record<string, unknown>;

  if (candidate.type !== 'ADD_SAVING') {
    return false;
  }

  if (!candidate.payload || typeof candidate.payload !== 'object') {
    return false;
  }

  const payload = candidate.payload as Record<string, unknown>;

  return (
    typeof payload.amount === 'number' &&
    Number.isFinite(payload.amount) &&
    payload.amount > 0
  );
}

function parseWebMessage(data: string): WebMessage | null {
  try {
    const message: unknown = JSON.parse(data);

    return isAddSavingMessage(message) ? message : null;
  } catch {
    return null;
  }
}

export function SavingsWebView() {
  const webViewRef = useRef<WebView>(null);
  const isWebViewLoaded = useRef(false);

  const dispatch = useDispatch();
  const saved = useSelector((state: RootState) => state.savings.saved);

  const handleMessage = (event: WebViewMessageEvent) => {
    const message = parseWebMessage(event.nativeEvent.data);

    if (!message) {
      return;
    }

    dispatch(addSaving(message.payload.amount));
  };

  useEffect(() => {
    if (!isWebViewLoaded.current) {
      return;
    }

    webViewRef.current?.postMessage(createSavingUpdatedMessage(saved));
  }, [saved]);

  const handleLoadEnd = () => {
    isWebViewLoaded.current = true;

    webViewRef.current?.postMessage(createSavingUpdatedMessage(saved));
  };

  return (
    <WebViewComponent
      ref={webViewRef}
      source={{ uri: WEB_APP_URL }}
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

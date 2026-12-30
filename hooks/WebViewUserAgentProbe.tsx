import { WebView } from "react-native-webview";

const USER_AGENT_TIMEOUT_MS = 3000;
const PROBE_SOURCE = {
  html: '<script>window.ReactNativeWebView.postMessage(navigator.userAgent)</script>',
};

let noteWebViewUserAgent: (userAgent: string) => void = () => {};
const webViewUserAgent = new Promise<string | null>((resolve) => {
  noteWebViewUserAgent = resolve;
});

export const readWebViewUserAgent = (): Promise<string | null> =>
  Promise.race([
    webViewUserAgent,
    new Promise<null>((resolve) => setTimeout(() => resolve(null), USER_AGENT_TIMEOUT_MS)),
  ]);

export const WebViewUserAgentProbe = () => (
  <WebView
    source={PROBE_SOURCE}
    onMessage={(event) => noteWebViewUserAgent(event.nativeEvent.data)}
    style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
  />
);

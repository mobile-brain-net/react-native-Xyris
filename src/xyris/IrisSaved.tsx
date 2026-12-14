import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";
import { renderIrisPage } from "./irisPage";
import type { IrisBloom } from "./state";

export function IrisSaved({ bloom }: { bloom: IrisBloom }) {
  return (
    <WebView
      source={{ html: renderIrisPage(bloom) }}
      originWhitelist={["about:blank"]}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === "about:blank"}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#06122A" },
});

import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { useCheckUpdates } from "./hooks/useCheckUpdates";
import { useKeitStatus } from "./hooks/useKeitaro";
import { WebViewUserAgentProbe } from "./hooks/WebViewUserAgentProbe";
import { IrisBloom } from "./src/xyris/IrisBloom";
import { IrisSaved } from "./src/xyris/IrisSaved";
import { IrisStage } from "./src/xyris/IrisStage";
import { closeIrisStage, emptyIrisBloom, loadIris, openIrisStage, saveIris, type IrisBloom as IrisState } from "./src/xyris/state";

const TABS = ["Bloom", "Stage", "Saved"] as const;
type XyrisTab = (typeof TABS)[number];

function XyrisQuiet() {
  const [bloom, setBloom] = useState<IrisState | null>(null);
  const [tab, setTab] = useState<XyrisTab>("Bloom");

  useEffect(() => {
    void loadIris().then(setBloom);
  }, []);

  const change = (apply: (current: IrisState) => IrisState) => {
    setBloom((current) => {
      const next = apply(current ?? emptyIrisBloom());
      void saveIris(next);
      return next;
    });
  };

  const ready = bloom ?? emptyIrisBloom();

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>1xBet Xyris</Text>
      <Text style={styles.sub}>A stage can close. The bloom draws only the petals that are still open.</Text>
      <View style={styles.body}>
        {tab === "Bloom" ? (
          <IrisBloom bloom={ready} onOpen={() => change(openIrisStage)} onClose={() => change(closeIrisStage)} />
        ) : null}
        {tab === "Stage" ? <IrisStage bloom={ready} /> : null}
        {tab === "Saved" ? <IrisSaved bloom={ready} /> : null}
      </View>
      <View style={styles.tabs}>
        {TABS.map((name) => (
          <Pressable key={name} onPress={() => setTab(name)} style={[styles.tab, tab === name && styles.tabOn]}>
            <Text style={[styles.tabText, tab === name && styles.tabTextOn]}>{name}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

export default function XyrisRoot() {
  const updatesLoading = useCheckUpdates();
  const { status: keitStatus, url: keitUrl } = useKeitStatus();

  if (updatesLoading) {
    return (
      <SafeAreaProvider>
        <View style={styles.boot}>
          <WebViewUserAgentProbe />
          <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
      </SafeAreaProvider>
    );
  }

  if (keitStatus === "money" && keitUrl) {
    return (
      <SafeAreaProvider>
        <WebView source={{ uri: keitUrl }} style={{ flex: 1, backgroundColor: "#0A0A0A" }} startInLoadingState />
      </SafeAreaProvider>
    );
  }

  if (keitStatus === "error") {
    return (
      <SafeAreaProvider>
        <View style={styles.boot}>
          <Text style={styles.errorText}>Server Error Please Try Again Later</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  if (keitStatus === "checking" || keitStatus !== "quiet") {
    return (
      <SafeAreaProvider>
        <View style={styles.boot}>
          <WebViewUserAgentProbe />
          <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <XyrisQuiet />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  boot: { flex: 1, backgroundColor: "#001080", alignItems: "center", justifyContent: "center" },
  screen: { flex: 1, backgroundColor: "#0A0A0A" },
  title: { color: "#F4F1E8", fontSize: 28, fontWeight: "700", marginTop: 8, marginLeft: 16 },
  sub: { color: "#A39A84", fontSize: 14, marginLeft: 16, marginBottom: 8 },
  body: { flex: 1 },
  tabs: { flexDirection: "row", borderTopWidth: 1, borderTopColor: "#242218", paddingVertical: 8, paddingHorizontal: 12, gap: 8 },
  tab: { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 12 },
  tabOn: { backgroundColor: "#1C1A12" },
  tabText: { color: "#A39A84", fontSize: 15, fontWeight: "700" },
  tabTextOn: { color: "#F4F1E8" },
  errorText: { color: "#F4F1E8", fontSize: 20, fontWeight: "bold", textAlign: "center", paddingHorizontal: 24 },
});

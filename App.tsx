import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { loadXyris, saveXyris, xyrisAction, type XyrisState } from "./src/xyris/state";

export default function XyrisRoot() {
  const [state, setState] = useState<XyrisState | null>(null);
  const [logOpen, setLogOpen] = useState(false);

  useEffect(() => {
    void loadXyris().then(setState);
  }, []);

  const act = () => {
    if (!state) return;
    const next = xyrisAction(state);
    setState(next);
    void saveXyris(next);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={chrome.screen}>
        <Text style={chrome.title}>Xyris</Text>
        <Text style={chrome.sub}>Petals on the iris</Text>
        {!state ? null : logOpen ? (
          <View style={chrome.log}>
            {state.lines.length === 0 ? (
              <Text style={chrome.sub}>Nothing saved yet</Text>
            ) : (
              state.lines.map((line) => (
                <Text key={line} style={chrome.row}>{line}</Text>
              ))
            )}
          </View>
        ) : (
          <View style={picture.bed}>
            {Array.from({ length: state.petals }, (_, i) => (
              <View key={i} style={[picture.petal, { transform: [{ rotate: `${i * 60}deg` }, { translateY: -70 }] }]} />
            ))}
            <View style={picture.heart} />
          </View>
        )}
        <Pressable style={chrome.logBtn} onPress={() => setLogOpen((open) => !open)}>
          <Text style={chrome.btnOff}>{logOpen ? "Back" : "Log"}</Text>
        </Pressable>
        <Pressable style={chrome.actBtn} onPress={act}>
          <Text style={chrome.btnOn}>Open petal</Text>
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}


const chrome = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#001080" },
  title: { color: "#E8F7FF", fontSize: 28, fontWeight: "700", marginTop: 8 },
  sub: { color: "#9FD6F2", fontSize: 15, marginBottom: 12 },
  log: { flex: 1, gap: 8 },
  row: { color: "#E8F7FF", fontSize: 16 },
  logBtn: { position: "absolute", left: "6%", bottom: 28, width: "32%", height: 52, borderRadius: 14, backgroundColor: "#00286A", alignItems: "center", justifyContent: "center" },
  actBtn: { position: "absolute", left: "33%", top: "58%", width: "34%", height: 52, borderRadius: 14, backgroundColor: "#0BBBEF", alignItems: "center", justifyContent: "center" },
  btnOn: { color: "#063050", fontSize: 16, fontWeight: "700" },
  btnOff: { color: "#E8F7FF", fontSize: 16, fontWeight: "700" },
});

const picture = StyleSheet.create({
  bed: { flex: 1, alignItems: "center", justifyContent: "center", marginBottom: 80 },
  petal: { position: "absolute", width: 36, height: 90, borderRadius: 18, backgroundColor: "#0BBBEF" },
  heart: { width: 46, height: 46, borderRadius: 23, backgroundColor: "#F6E27A" },
});

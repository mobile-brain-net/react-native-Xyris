import { StyleSheet, Text, View } from "react-native";
import { IrisBloom as IrisPicture } from "./IrisBloom";
import { irisStageWords, type IrisBloom } from "./state";

export function IrisStage({ bloom }: { bloom: IrisBloom }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.kicker}>The flower is {irisStageWords(bloom.stage)}.</Text>
      <View style={styles.picture}>
        <IrisPicture bloom={bloom} onOpen={() => undefined} onClose={() => undefined} showActions={false} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingTop: 8 },
  kicker: { color: "#0BBBEF", fontSize: 15, fontWeight: "700", marginHorizontal: 16 },
  picture: { flex: 1, marginTop: 8 },
});
import { Canvas, Circle, LinearGradient, Path, Rect, vec } from "@shopify/react-native-skia";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from "react-native";
import { drawIrisBloom } from "./drawBloom";
import { XYRIS_STAGES, type IrisBloom as IrisState } from "./state";

type Props = { bloom: IrisState; onOpen: () => void; onClose: () => void; showActions?: boolean };

const PETAL = ["#8ED8F2", "#0BBBEF", "#E8F7FF"];

export function IrisBloom({ bloom, onOpen, onClose, showActions = true }: Props) {
  const [box, setBox] = useState({ width: 0, height: 0 });
  const onLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (width !== box.width || height !== box.height) setBox({ width, height });
  };
  const canvasH = Math.max(box.height - (showActions ? 64 : 0), 0);
  const art = useMemo(
    () => (box.width > 0 && canvasH > 0 ? drawIrisBloom(box.width, canvasH, bloom.stage) : null),
    [box.width, canvasH, bloom.stage],
  );
  const full = bloom.stage >= XYRIS_STAGES;
  const shut = bloom.stage <= 1;

  return (
    <View style={styles.wrap} onLayout={onLayout}>
      {art ? (
        <Canvas style={{ width: box.width, height: canvasH }}>
          <Rect x={0} y={0} width={box.width} height={canvasH}>
            <LinearGradient start={vec(0, 0)} end={vec(0, canvasH)} colors={["#061433", "#000814"]} />
          </Rect>
          {art.ring ? (
            <Path path={art.ring} style="stroke" strokeWidth={3} color="#0BBBEF" />
          ) : null}
          {art.petals.map((petal, index) => (
            <Path key={index} path={petal.path} color={PETAL[(petal.ring - 1) % PETAL.length]} />
          ))}
          <Circle cx={art.cx} cy={art.cy} r={16} color="#F2E27A" />
          <Path path={art.leaves} color="#1E6B48" />
          <Path path={art.beard} color="#F2E27A" />
          <Path path={art.stem} style="stroke" strokeWidth={5} color="#1E6B48" strokeCap="round" />
        </Canvas>
      ) : null}
      {showActions ? (
        <View style={styles.row}>
          <Pressable style={[styles.act, shut && styles.actOff]} onPress={onClose} disabled={shut}>
            <Text style={styles.actText}>{shut ? "Shut" : "Fold a ring"}</Text>
          </Pressable>
          <Pressable style={[styles.act, styles.actWide, full && styles.actOff]} onPress={onOpen} disabled={full}>
            <Text style={styles.actText}>{full ? "Open" : "Open a ring"}</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  row: { flexDirection: "row", gap: 8, marginHorizontal: 16, marginBottom: 8 },
  act: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#0BBBEF",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  actWide: { flex: 1.4 },
  actOff: { borderColor: "#245868" },
  actText: { color: "#0BBBEF", fontSize: 16, fontWeight: "700" },
});

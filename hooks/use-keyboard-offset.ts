import { useEffect, useRef } from "react";
import { Animated, Dimensions, Easing, Keyboard, Platform } from "react-native";

export function useKeyboardOffset() {
  const bottomOffset = useRef(new Animated.Value(0)).current;
  const lastValidHeight = useRef(0);

  useEffect(() => {
    const animateTo = (value: number, duration = 250) => {
      Animated.timing(bottomOffset, {
        toValue: value,
        duration,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
    };

    const getValidHeight = (e: any) => {
      const raw = e?.endCoordinates?.height ?? 0;
      if (raw > 50) return raw; // good height

      // Fallback: derive from screenY
      const winHeight = Dimensions.get("window").height;
      const derived = winHeight - (e?.endCoordinates?.screenY ?? winHeight);
      if (derived > 50) return derived;

      // Fallback: reuse last valid or default to 300
      return lastValidHeight.current || 300;
    };

    const onShow = (e: any) => {
      const height = getValidHeight(e);
      lastValidHeight.current = height;
      animateTo(height);
    };

    const onHide = () => animateTo(0);

    const willShow = Keyboard.addListener("keyboardWillShow", (e) => {
      if (Platform.OS === "ios") onShow(e);
    });
    const willHide = Keyboard.addListener("keyboardWillHide", () => {
      if (Platform.OS === "ios") onHide();
    });
    const didShow = Keyboard.addListener("keyboardDidShow", (e) => {
      if (Platform.OS === "android") onShow(e);
    });
    const didHide = Keyboard.addListener("keyboardDidHide", onHide);

    return () => {
      willShow.remove();
      willHide.remove();
      didShow.remove();
      didHide.remove();
    };
  }, [bottomOffset]);

  return bottomOffset;
}

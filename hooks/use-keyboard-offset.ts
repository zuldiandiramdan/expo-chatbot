import { useEffect, useRef } from "react";
import { Animated, Easing, Keyboard, Platform } from "react-native";

export function useKeyboardOffset() {
  const bottomOffset = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const willShow = Keyboard.addListener("keyboardWillShow", (e) => {
      Animated.timing(bottomOffset, {
        toValue: e.endCoordinates.height,
        duration: e.duration || 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
    });

    const willHide = Keyboard.addListener("keyboardWillHide", (e) => {
      Animated.timing(bottomOffset, {
        toValue: 0,
        duration: e.duration || 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
    });

    const didShow = Keyboard.addListener("keyboardDidShow", (e) => {
      if (Platform.OS === "android") {
        Animated.timing(bottomOffset, {
          toValue: e.endCoordinates.height,
          duration: 250,
          easing: Easing.out(Easing.ease),
          useNativeDriver: false,
        }).start();
      }
    });

    const didHide = Keyboard.addListener("keyboardDidHide", () => {
      if (Platform.OS === "android") {
        Animated.timing(bottomOffset, {
          toValue: 0,
          duration: 250,
          easing: Easing.out(Easing.ease),
          useNativeDriver: false,
        }).start();
      }
    });

    return () => {
      willShow.remove();
      willHide.remove();
      didShow.remove();
      didHide.remove();
    };
  }, [bottomOffset]);

  return bottomOffset;
}

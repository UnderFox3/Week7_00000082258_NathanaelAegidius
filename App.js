import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
import Animated, { SlideInDown, SlideInLeft, SlideInRight } from 'react-native-reanimated';

export default function App() {
  const screenWidth = Dimensions.get("window").width;
  const screenHeight = Dimensions.get("window").height;

  const[orientation, setOrientation] = useState("portrait");
  useEffect(() => {
    const updateOrientation = () => {
      const {width, height} = Dimensions.get("window");

      if(width < height) {
        setOrientation("portrait");
      } else {
        setOrientation("landscape");
      }
    };

    Dimensions.addEventListener("change", updateOrientation);
  });

  return (
    <View style={styles.container}>
      <Animated.View entering={SlideInLeft}>
        <Text>Screen Width: {screenWidth}</Text>
      </Animated.View>
      <Animated.View entering={SlideInRight}>
        <Text>Screen Height: {screenHeight}</Text>
      </Animated.View>
      <Animated.View entering={SlideInDown}>
        <Text>Orientation: {orientation}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    height: "100%",
  },
  box: {
    height: 120,
    width: 120,
    backgroundColor: "#a629c9",
    borderRadius: 20,
  }
});

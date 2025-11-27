import React, { useState } from "react";
import { Animated, Button, StyleSheet, View } from "react-native";

const quotes = [
  "Cuộc sống là 10% những gì xảy ra với bạn và 90% cách bạn phản ứng với nó.",
  "Đừng sợ thất bại. Hãy sợ việc không cố gắng.",
  "Thành công không phải là đích đến, mà là hành trình.",
  "Mọi thứ khó khăn đều bắt đầu từ những điều dễ dàng.",
  "Hôm nay là ngày mai mà bạn đã lo lắng về hôm qua.",
  "Ước mơ không có ngày hết hạn.",
  "Hãy làm những gì bạn có thể, với những gì bạn có, ở nơi bạn đang đứng.",
  "Thay đổi là kết quả của tất cả những nỗ lực thực sự.",
  "Điều duy nhất đứng giữa bạn và ước mơ là ý chí thử và niềm tin rằng nó thực sự có thể.",
  "Thành công đến từ việc biết rằng bạn đã cố gắng hết sức.",
];

const Bai3 = () => {
  const [quote, setQuote] = useState("");
  const [fadeAnim] = useState(new Animated.Value(0));

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);

    // Animation fade
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.quote, { opacity: fadeAnim }]}>{quote}</Animated.Text>
      <Button title="Câu quote ngẫu nhiên" onPress={getRandomQuote} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  quote: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
    fontStyle: "italic",
  },
});

export default Bai3;
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const Bai2 = () => {
    const [text, setText] = useState("");
    const maxLength = 50;

    return (
        <View style={styles.container}>
            <TextInput
                style={[styles.input, { color: text.length > maxLength ? "red" : "black" }]}
                multiline
                onChangeText={setText}
                value={text}
                placeholder="Nhập văn bản..."
            />
            <Text style={[styles.counter, { color: text.length > maxLength ? "red" : "black" }]}>
                {text.length} / {maxLength}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
    },
    input: {
        height: 100,
        borderColor: "gray",
        borderWidth: 1,
        padding: 10,
        fontSize: 16,
    },
    counter: {
        fontSize: 18,
        textAlign: "right",
        marginTop: 10,
    },
});

export default Bai2;
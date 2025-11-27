import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";

const Bai6 = () => {
    const [note, setNote] = useState("");
    const [notes, setNotes] = useState<string[]>([]);

    useEffect(() => {
        loadNotes();
    }, []);

    const loadNotes = async () => {
        try {
            const storedNotes = await AsyncStorage.getItem("notes");
            if (storedNotes) {
                setNotes(JSON.parse(storedNotes));
            }
        } catch (error) {
            console.error(error);
        }
    };

    const saveNote = async () => {
        if (note.trim() === "") {
            Alert.alert("Lỗi", "Ghi chú không được để trống");
            return;
        }

        const newNotes = [...notes, note];
        setNotes(newNotes);
        setNote("");

        try {
            await AsyncStorage.setItem("notes", JSON.stringify(newNotes));
        } catch (error) {
            console.error(error);
        }
    };

    const clearNotes = async () => {
        Alert.alert("Xóa ghi chú", "Bạn có chắc chắn muốn xóa tất cả ghi chú?", [
            { text: "Hủy", style: "cancel" },
            {
                text: "OK",
                onPress: async () => {
                    setNotes([]);
                    await AsyncStorage.removeItem("notes");
                },
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <TextInput style={styles.input} value={note} onChangeText={setNote} placeholder="Nhập ghi chú..." />
            <Button title="Lưu ghi chú" onPress={saveNote} />
            <Button title="Xóa tất cả" onPress={clearNotes} color="red" />
            <FlatList
                data={notes}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => <Text style={styles.note}>- {item}</Text>}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    input: {
        height: 40,
        borderColor: "gray",
        borderWidth: 1,
        marginBottom: 10,
        padding: 10,
    },
    note: {
        fontSize: 16,
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#ccc",
    },
});

export default Bai6;
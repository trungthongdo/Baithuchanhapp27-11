import React, { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const Bai4 = () => {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (isRunning) {
            interval = setInterval(() => {
                setTime((prevTime) => prevTime + 10);
            }, 10);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60000);
        const seconds = Math.floor((time % 60000) / 1000);
        const milliseconds = Math.floor((time % 1000) / 10);

        return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}:${milliseconds
            .toString()
            .padStart(2, "0")}`;
    };

    return (
        <View style={styles.container}>
            <Text style={styles.timeText}>{formatTime(time)}</Text>
            <View style={styles.buttons}>
                <Button title={isRunning ? "Tạm dừng" : "Bắt đầu"} onPress={() => setIsRunning(!isRunning)} />
                <Button
                    title="Đặt lại"
                    onPress={() => {
                        setIsRunning(false);
                        setTime(0);
                    }}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    timeText: {
        fontSize: 40,
        marginBottom: 20,
    },
    buttons: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "60%",
    },
});

export default Bai4;

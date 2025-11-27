import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

interface FormData {
    name: string;
    email: string;
    address: string;
    city: string;
    zipCode: string;
}

const Bai5 = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        address: "",
        city: "",
        zipCode: "",
    });

    const handleNext = () => {
        if (step === 1 && (!formData.name || !formData.email)) {
            Alert.alert("Lỗi", "Vui lòng điền đầy đủ thông tin");
            return;
        }
        if (step === 2 && (!formData.address || !formData.city || !formData.zipCode)) {
            Alert.alert("Lỗi", "Vui lòng điền đầy đủ địa chỉ");
            return;
        }
        setStep(step + 1);
    };

    const handlePrev = () => {
        setStep(step - 1);
    };

    const handleSubmit = () => {
        Alert.alert("Thành công", "Form đã được gửi thành công!");
        // Reset form
        setStep(1);
        setFormData({
            name: "",
            email: "",
            address: "",
            city: "",
            zipCode: "",
        });
    };

    const updateFormData = (field: keyof FormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <View style={styles.container}>
            <Text style={styles.stepIndicator}>Bước {step}/3</Text>

            {step === 1 && (
                <View>
                    <Text>Thông tin cá nhân</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Họ và tên"
                        value={formData.name}
                        onChangeText={(text) => updateFormData("name", text)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        value={formData.email}
                        onChangeText={(text) => updateFormData("email", text)}
                        keyboardType="email-address"
                    />
                </View>
            )}

            {step === 2 && (
                <View>
                    <Text>Địa chỉ</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Địa chỉ"
                        value={formData.address}
                        onChangeText={(text) => updateFormData("address", text)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Thành phố"
                        value={formData.city}
                        onChangeText={(text) => updateFormData("city", text)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Mã bưu điện"
                        value={formData.zipCode}
                        onChangeText={(text) => updateFormData("zipCode", text)}
                        keyboardType="numeric"
                    />
                </View>
            )}

            {step === 3 && (
                <View>
                    <Text>Xác nhận thông tin</Text>
                    <Text>Họ tên: {formData.name}</Text>
                    <Text>Email: {formData.email}</Text>
                    <Text>Địa chỉ: {formData.address}</Text>
                    <Text>Thành phố: {formData.city}</Text>
                    <Text>Mã bưu điện: {formData.zipCode}</Text>
                </View>
            )}

            <View style={styles.buttons}>
                {step > 1 && <Button title="Quay lại" onPress={handlePrev} />}
                {step < 3 ? <Button title="Tiếp theo" onPress={handleNext} /> : <Button title="Gửi" onPress={handleSubmit} />}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
    },
    stepIndicator: {
        fontSize: 20,
        marginBottom: 20,
        textAlign: "center",
    },
    input: {
        height: 40,
        borderColor: "gray",
        borderWidth: 1,
        marginBottom: 10,
        padding: 10,
    },
    buttons: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20,
    },
});

export default Bai5;
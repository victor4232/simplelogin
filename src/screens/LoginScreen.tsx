import React, { useState } from "react";
import { Alert } from "react-native";
import styled from "styled-components/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation";

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }) => theme.SPACING.LG}px;
`;

const Input = styled.TextInput`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.COLORS.INPUT};
  color: ${({ theme }) => theme.COLORS.TEXT};
  font-size: 16px;
  margin-bottom: ${({ theme }) => theme.SPACING.MD}px;
`;

const Button = styled.TouchableOpacity`
  width: 100%;
  background-color: ${({ theme }) => theme.COLORS.PRIMARY};
  padding: 14px;
  border-radius: 8px;
  align-items: center;
`;

const ButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

type NavProp = NativeStackNavigationProp<RootStackParamList, "Login">;

export function LoginScreen() {
  const navigation = useNavigation<NavProp>();
  const [name, setName] = useState("");

  async function handleLogin() {
    if (!name.trim()) {
      return Alert.alert("Atenção", "Por favor, digite seu nome.");
    }

    try {
      await AsyncStorage.setItem("@user_name", name);
      navigation.navigate("Dashboard");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar seu nome.");
    }
  }

  return (
    <Container>
      <Input
        placeholder="Digite seu nome"
        placeholderTextColor="#999"
        value={name}
        onChangeText={setName}
      />
      <Button onPress={handleLogin}>
        <ButtonText>Entrar</ButtonText>
      </Button>
    </Container>
  );
}

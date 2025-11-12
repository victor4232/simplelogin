import React, { useEffect, useState } from "react";
import styled from "styled-components/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.COLORS.BACKGROUND };
  padding: ${({ theme }) => theme.SPACING.LG || 24}px;
`;

const Welcome = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: ${({ theme }) => theme.COLORS.TEXT };
  margin-bottom: 10px;
`;

const Username = styled.Text`
  font-size: 20px;
  color: ${({ theme }) => theme.COLORS.PRIMARY};
`;

export function DashboardScreen() {
  const [username, setUsername] = useState<string>("");

  useEffect(() => {
    async function loadUsername() {
      const storedName = await AsyncStorage.getItem("@user_name");
      if (storedName) setUsername(storedName);
    }
    loadUsername();
  }, []);

  return (
    <Container>
      <Welcome>Bem-vindo 👋</Welcome>
      <Username>{username || "Usuário"}</Username>
    </Container>
  );
}

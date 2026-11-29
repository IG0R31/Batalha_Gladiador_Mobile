//Tela de Pesquiosa com o nome dos outros Gladiadores com: campo de busca + FlatList dos resultados.

import { Pressable, StyleSheet, Text, View } from "react-native";


export default function TelaPesquisa({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>PESQUISA</Text>
      <Text style={styles.aviso}>
        TextInput + FlatList de resultados ("Ver") entram aqui.
      </Text>
      <Pressable
        style={styles.btn}
        onPress={() => navigation.navigate("Principal")}
      >
        <Text style={styles.btnTexto}>Voltar à Arena</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: "#cdedb3",
  },
  titulo: { fontSize: 22, fontWeight: "700", marginBottom: 4 },
  aviso: { color: "#6B7280", marginBottom: 16, textAlign: "center" },
  btn: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
});

//Perfil do mestre(Usuário) com os seus gladiadores - placeholder recebe créditos + FlatList.
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function TelaUsuario({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>SEUS GLADIADORES</Text>
      <Text style={styles.aviso}>
        cartão do usuário, créditos e lista de Gladiadores entram aqui.
      </Text>
      <Pressable
        style={styles.btn}
        onPress={() => navigation.navigate("GladiadorNovo")}
      >
        <Text style={styles.btnTexto}>
          Montar personagem (MIN - 250 CRÉDITOS)
        </Text>
      </Pressable>
      <Pressable
        style={styles.link}
        onPress={() => navigation.navigate("Principal")}
      >
        <Text>Voltar à Area</Text>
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
  link: { marginTop: 12 },
});

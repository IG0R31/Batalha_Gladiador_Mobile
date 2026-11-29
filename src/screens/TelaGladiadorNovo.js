//Criação de um Gladiador, recebe: Nome, Tieer, e grade de aparência

import { Pressable, StyleSheet, Text, View } from "react-native";


export default function TelaGladiadorNovo({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MONTE O SEU GLADIADOR</Text>
      <Text style={styles.aviso}>
        nome, descrição, Seletor de Tier aparencia da grade entram aqui.
      </Text>
      <Pressable
        style={styles.btn}
        onPress={() => navigation.navigate("Usuario")}
      >
        <Text style={styles.btnTexto}>Criar</Text>
      </Pressable>
      <Pressable style={styles.link} onPress={() => navigation.canGoBack()}>
        <Text>Cancelar</Text>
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
    backgroundColor: "#cdbde3",
  },
  titulo: { fontSize: 22, fontWeight: "700", marginBottom: 4 },
  aviso: { color: "#6B7280", marginBottom: 16, textAlign: "center" },
  btn: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
  link: { marginTop: 12 },
});

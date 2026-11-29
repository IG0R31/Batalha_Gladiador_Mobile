//Detalhe de OUTROS gladiadores (outros players/usuários) - apenas para visualização.

import { Pressable, Text, View } from "react-native";

export default function TelaGladiadorOutros({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>OUTROS GLADIADORES</Text>
      <Text style={styles.aviso}>
        imagem, badges, atributos e dono entram aqui (sem ações)
      </Text>
      <Pressable
        style={styles.link}
        onPress={() => navigation.navigate("Principal")}
      >
        <Text> Voltar á Arena</Text>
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
  link: { marginTop: 12 },
});

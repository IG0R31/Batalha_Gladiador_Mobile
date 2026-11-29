// Arena de Btatalha: seleção dos gladiadores e resultado da luta.
import { Pressable, Text, View } from "react-native";


export default function TelaBatalha({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ARENA DE BATALHA</Text>
      <Text style={styles.aviso}>
        Local de escolher o seu Gladiador para batalar contra outros
        Gladiadores.
      </Text>
      <Pressable
        style={styles.btnAcao}
        on
        Press={() => navigation.navigate("Principal")}
      >
        <Text style={styles.btnTexto}>Voltar a Arena</Text>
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
  btnAcao: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
});

//Tela de Ranking dos players e Usuário: pódio + FlatList com ordenação.
import { StyleSheet, Text, View } from "react-native";

const [crescente, setCrescente] = useState(true);

apiGet(`/api/gladiadores/ranking?atributo=batalhasVencidas&ordem=${crescente ? "asc" : "desc"}`).then(setGladiadores);
export default function TelaRanking({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>RANKING DOS GLADIADORES</Text>
      <Text style={styles.aviso}>
        pódio(3 primeiros), FlatList completa e em ordenação asc/desc entram
        aqui
      </Text>
      <Pressable
        style={styles.btn}
        onPess={() => navigation.navigate("Principal")}
      >
        <Text style={styles.btnTexto}>VOLTAR A ARENA,</Text>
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

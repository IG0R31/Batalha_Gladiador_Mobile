//Pesquisa de gladiadores por nome (campo-chave) + FlatList de resultados.
import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { apiGet } from "../service/api";

export default function TelaPesquisa({ navigation }) {
  const [nome, setNome] = useState("");
  const [resultados, setResultados] = useState([]);
  const [erro, setErro] = useState(null);

  function pesquisar() {
    setErro(null);
    apiGet(`/api/gladiadores/pesquisar?nome=${encodeURIComponent(nome)}`)
      .then(setResultados)
      .catch((e) => setErro(e.message));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>PESQUISA</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome do gladiador"
        value={nome}
        onChangeText={setNome}
        onSubmitEditing={pesquisar}
      />
      <Pressable style={styles.btn} onPress={pesquisar}>
        <Text style={styles.btnTexto}>BUSCAR</Text>
      </Pressable>
      {erro && <Text style={styles.erro}>{erro}</Text>}

      <FlatList
        style={{ width: "90%" }}
        data={resultados}
        keyExtractor={(g) => String(g.id)}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTexto}>
              {item.nome} — {item.tier}
            </Text>
            <Pressable
              onPress={() => navigation.navigate("GladiadorOutros", { gladiadorId: item.id })}
            >
              <Text style={styles.ver}>Ver</Text>
            </Pressable>
          </View>
        )}
      />

      <Pressable style={styles.btn} onPress={() => navigation.navigate("Principal")}>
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
  input: {
    width: "70%",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
  },
  erro: { color: "#b91c1c", textAlign: "center" },
  item: {
    backgroundColor: "#ffffffff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemTexto: { color: "#134e4a", fontWeight: "600" },
  ver: { color: "#0D9488", fontWeight: "700" },
  btn: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
});

//Arena de Batalha: escolhe SEU gladiador (A) e um ADVERSÁRIO (B) e luta via API.
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { apiGet, apiPost, pegarSessao } from "../service/api";

export default function TelaBatalha({ navigation, route }) {
  const [meus, setMeus] = useState([]);
  const [adversarios, setAdversarios] = useState([]);
  const [idA, setIdA] = useState(null); // seu gladiador selecionado
  const [idB, setIdB] = useState(null); // adversário selecionado
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState(null);

  function carregar() {
    pegarSessao().then((id) => {
      if (!id) return;
      apiGet(`/api/usuarios/${id}/gladiadores`)
        .then((lista) => setMeus(lista.filter((g) => g.status === "VIVO")))
        .catch((e) => setErro(e.message));
      apiGet(`/api/usuarios/${id}/adversarios`)
        .then(setAdversarios)
        .catch(() => {});
    });
  }

  useEffect(() => {
    carregar();
  }, [route.params?.atualizada]);

  function lutar() {
    setErro(null);
    setResultado(null);
    if (!idA || !idB) {
      setErro("Escolha o seu gladiador e um adversário");
      return;
    }
    pegarSessao().then((usuarioId) => {
      apiPost(`/api/batalhas?usuarioId=${usuarioId}&idA=${idA}&idB=${idB}`)
        .then((r) => {
          setResultado(`🏆 VENCEU: ${r.vencedor}`);
          carregar(); // status/vitórias mudaram no backend
        })
        .catch((e) => Alert.alert("Erro", e.message));
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ARENA DE BATALHA</Text>
      {erro && <Text style={styles.erro}>{erro}</Text>}
      {resultado && <Text style={styles.resultado}>{resultado}</Text>}

      <Text style={styles.subtitulo}>Seu gladiador:</Text>
      <FlatList
        style={{ width: "90%", maxHeight: 130 }}
        data={meus}
        keyExtractor={(g) => String(g.id)}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.item, idA === item.id && styles.selecionado]}
            onPress={() => setIdA(item.id)}
          >
            <Text style={styles.itemTexto}>{item.nome}</Text>
          </Pressable>
        )}
      />

      <Text style={styles.subtitulo}>Adversário:</Text>
      <FlatList
        style={{ width: "90%", maxHeight: 130 }}
        data={adversarios}
        keyExtractor={(g) => String(g.id)}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.item, idB === item.id && styles.selecionado]}
            onPress={() => setIdB(item.id)}
          >
            <Text style={styles.itemTexto}>
              {item.nome} (de {item.usuario?.nome})
            </Text>
          </Pressable>
        )}
      />

      <Pressable style={styles.btnAcao} onPress={lutar}>
        <Text style={styles.btnTexto}>LUTAR</Text>
      </Pressable>
      <Pressable style={styles.link} onPress={() => navigation.navigate("Principal")}>
        <Text>Voltar à Arena</Text>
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
  subtitulo: { fontWeight: "700" },
  erro: { color: "#b91c1c", textAlign: "center" },
  resultado: { color: "#166534", fontWeight: "700" },
  item: {
    backgroundColor: "#ffffffff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
  },
  selecionado: { borderWidth: 2, borderColor: "#22C55E" },
  itemTexto: { color: "#134e4a", fontWeight: "600" },
  btnAcao: {
    backgroundColor: "#16A34A",
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
  link: { marginTop: 12 },
});

//Perfil do mestre(Usuário) com os seus gladiadores - créditos + FlatList da API.
import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { apiGet, pegarSessao } from "../service/api";

export default function TelaUsuario({ navigation, route }) {
  const [usuario, setUsuario] = useState(null);
  const [gladiadores, setGladiadores] = useState([]);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    pegarSessao().then((id) => {
      if (!id) return;
      apiGet(`/api/usuarios/usuario/${id}`)
        .then((dados) => {
          setUsuario(dados.usuario);
          setGladiadores(dados.gladiadores);
        })
        .catch((e) => setErro(e.message));
    });
  }, [route.params?.atualizada]);   // recarrega ao voltar do "novo gladiador"

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>SEUS GLADIADORES</Text>
      {erro && <Text style={styles.erro}>{erro}</Text>}
      <Text style={styles.aviso}>
        Mestre {usuario?.nome} — {usuario?.creditos} créditos
      </Text>

      <FlatList
        style={{ width: "90%" }}
        data={gladiadores}
        keyExtractor={(g) => String(g.id)}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() => navigation.navigate("GladiadorDetalhe", { gladiadorId: item.id })}
          >
            <Text style={styles.itemTexto}>
              {item.nome} — {item.status} ({item.batalhasVencidas} vitórias)
            </Text>
          </Pressable>
        )}
      />

      <Pressable style={styles.btn} onPress={() => navigation.navigate("GladiadorNovo")}>
        <Text style={styles.btnTexto}>
          Montar personagem (MIN - 250 CRÉDITOS)
        </Text>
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
  aviso: { color: "#6B7280", marginBottom: 16, textAlign: "center" },
  item: {
    backgroundColor: "#ffffffff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  itemTexto: { color: "#134e4a", fontWeight: "600" },
  erro: { color: "#b91c1c", textAlign: "center" },
  btn: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
  link: { marginTop: 12 },
});

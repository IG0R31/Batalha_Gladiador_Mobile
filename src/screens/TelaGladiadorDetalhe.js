//Detalhe do Gladiador do próprio Mestre: atributos, editar descrição e excluir.
import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { apiDelete, apiGet, apiPatch } from "../service/api";

export default function TelaGladiadorDetalhe({ navigation, route }) {
  const gladiadorId = route.params?.gladiadorId;
  const [g, setG] = useState(null);
  const [descricao, setDescricao] = useState("");

  function carregar() {
    apiGet(`/api/usuarios/gladiador/${gladiadorId}`)
      .then((d) => {
        setG(d);
        setDescricao(d.descricao ?? "");
      })
      .catch((e) => Alert.alert("Erro", e.message)); // registro não encontrado
  }

  useEffect(() => {
    carregar();
  }, [gladiadorId]);

  function salvar() {
    apiPatch(`/api/usuarios/gladiador/${gladiadorId}/descricao`, { descricao })
      .then(() => Alert.alert("Sucesso", "Descrição atualizada!"))
      .catch((e) => Alert.alert("Erro", e.message));
  }

  //Exclusão só acontece após confirmação do mestre
  function excluir() {
    Alert.alert("Excluir gladiador", "Esta ação não pode ser desfeita.", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () =>
          apiDelete(`/api/usuarios/gladiador/${gladiadorId}`)
            .then(() => navigation.goBack())
            .catch((e) => Alert.alert("Erro", e.message)),
      },
    ]);
  }

  if (!g) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{g.nome}</Text>
      <Text style={styles.aviso}>
        Tier {g.tier} — {g.status} — {g.batalhasVencidas} vitórias — dono:{" "}
        {g.usuario?.nome}
      </Text>
      <Text style={styles.atributos}>
        Força: {g.atributos?.forca?.toFixed(1)} · Agilidade{" "}
        {g.atributos?.agilidade?.toFixed(1)} · Stamina{" "}
        {g.atributos?.stamina?.toFixed(1)}
      </Text>

      <TextInput
        style={styles.input}
        multiline
        value={descricao}
        onChangeText={setDescricao}
      />
      <Pressable style={styles.btn} onPress={salvar}>
        <Text style={styles.btnTexto}>Salvar descrição</Text>
      </Pressable>
      <Pressable style={[styles.btn, styles.btnExcluir]} onPress={excluir}>
        <Text style={styles.btnTexto}>EXCLUIR</Text>
      </Pressable>
      <Pressable style={styles.link} onPress={() => navigation.navigate("Usuario")}>
        <Text>Voltar aos gladiadores</Text>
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
    paddingHorizontal: 16,
  },
  titulo: { fontSize: 22, fontWeight: "700", marginBottom: 4 },
  aviso: { color: "#6B7280", marginBottom: 4, textAlign: "center" },
  atributos: { fontWeight: "600", marginBottom: 8, textAlign: "center" },
  input: {
    width: "80%",
    minHeight: 60,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
  },
  erro: { color: "#b91c1c", textAlign: "center" },
  btn: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  btnExcluir: { backgroundColor: "#b91c1c" },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
  link: { marginTop: 12 },
});

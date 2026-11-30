//Criação de um Gladiador: nome, descrição, Tier e aparência - POST na API.
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { apiPost, pegarSessao } from "../service/api";

//Ajustar se os valores do enum Tier no backend mudarem
const TIERS = ["BRONZE", "PRATA", "OURO"];

export default function TelaGladiadorNovo({ navigation }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [tier, setTier] = useState("BRONZE");
  const [aparencia, setAparencia] = useState(0);
  const [erro, setErro] = useState(null);

  function criar() {
    setErro(null);
    pegarSessao().then((usuarioId) => {
      apiPost(`/api/usuarios/usuario/${usuarioId}/gladiador/salvar`, { nome, descricao, tier, aparencia })
        .then(() => navigation.navigate("Usuario", { atualizada: true }))
        .catch((e) => setErro(e.message));   // créditos insuficientes / validação
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MONTE O SEU GLADIADOR</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Descrição (opcional)"
        value={descricao}
        onChangeText={setDescricao}
      />

      {/* Seletor de Tier */}
      <View style={styles.linha}>
        {TIERS.map((t) => (
          <Pressable
            key={t}
            style={[styles.tier, tier === t && styles.selecionado]}
            onPress={() => setTier(t)}
          >
            <Text style={tier === t ? styles.selecionadoTexto : styles.tierTexto}>{t}</Text>
          </Pressable>
        ))}
      </View>

      {/* Grade de aparência (índice → imagem no backend) */}
      <View style={styles.linha}>
        {[0, 1, 2, 3].map((i) => (
          <Pressable
            key={i}
            style={[styles.tier, aparencia === i && styles.selecionado]}
            onPress={() => setAparencia(i)}
          >
            <Text>{i}</Text>
          </Pressable>
        ))}
      </View>

      {erro && <Text style={styles.erro}>{erro}</Text>}
      <Pressable style={styles.btn} onPress={criar}>
        <Text style={styles.btnTexto}>Criar</Text>
      </Pressable>
      <Pressable style={styles.link} onPress={() => navigation.goBack()}>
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
  input: {
    width: "70%",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
  },
  linha: { flexDirection: "row", gap: 8 },
  tier: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  tierTexto: { color: "#374151" },
  selecionado: { backgroundColor: "#0D9488" },
  selecionadoTexto: { color: "#fff", fontWeight: "700" },
  erro: { color: "#b91c1c", textAlign: "center" },
  btn: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
  link: { marginTop: 12 },
});

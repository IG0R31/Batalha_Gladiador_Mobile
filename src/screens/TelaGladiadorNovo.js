//Criação de um Gladiador: nome, descrição, Tier e aparência - POST na API.
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiPost, pegarSessao } from "../service/api";
import { ESTILOS } from "../styles/tema";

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
    <SafeAreaView style={ESTILOS.celula}>
      <View style={ESTILOS.cabecalho}>
        <Text style={ESTILOS.titulo}>MONTE O SEU GLADIADOR</Text>
        <Text style={ESTILOS.subtitulo}>250 créditos por personagem</Text>
      </View>

      <ScrollView style={ESTILOS.celulaExpandida} contentContainerStyle={ESTILOS.conteudo}>
        <Text style={ESTILOS.tituloSecao}>IDENTIDADE</Text>
        <TextInput style={ESTILOS.entrada} placeholder="Nome" value={nome} onChangeText={setNome} />
        <TextInput
          style={[ESTILOS.entrada, styles.descricao]}
          placeholder="Descrição (opcional)"
          value={descricao}
          onChangeText={setDescricao}
          multiline
        />

        <Text style={ESTILOS.tituloSecao}>TIER</Text>
        <View style={ESTILOS.linha}>
          {TIERS.map((t) => (
            <Pressable
              key={t}
              style={[ESTILOS.botao, styles.tier, tier === t && ESTILOS.botaoDestaque]}
              onPress={() => setTier(t)}
            >
              <Text style={ESTILOS.botaoTexto}>{t}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={ESTILOS.tituloSecao}>APARÊNCIA</Text>
        <View style={ESTILOS.linha}>
          {[0, 1, 2, 3].map((i) => (
            <Pressable
              key={i}
              style={[ESTILOS.botao, styles.tier, styles.gradeAparencia, aparencia === i && ESTILOS.botaoDestaque]}
              onPress={() => setAparencia(i)}
            >
              <Text style={ESTILOS.botaoTexto}>{i}</Text>
            </Pressable>
          ))}
        </View>

        {erro && <Text style={ESTILOS.erro}>{erro}</Text>}
      </ScrollView>

      <View style={ESTILOS.rodape}>
        <Pressable style={ESTILOS.botao} onPress={criar}>
          <Text style={ESTILOS.botaoTexto}>CRIAR</Text>
        </Pressable>
        <Pressable style={ESTILOS.link} onPress={() => navigation.goBack()}>
          <Text style={ESTILOS.linkTexto}>Cancelar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  descricao: { minHeight: 80, textAlignVertical: "top" },
  tier: { flex: 1, paddingVertical: 12 },
  gradeAparencia: { paddingVertical: 18 },
});

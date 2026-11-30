//Criação de um Gladiador: nome, descrição, Tier e aparência - POST na API.
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiPost, pegarSessao } from "../service/api";
import { ESTILOS, CORES } from "../styles/tema";

//Ajustar se os valores do enum Tier no backend mudarem
const TIERS = ["BRONZE", "PRATA", "OURO"];

//4 telas players disponíveis na criação (o backend sorteia/usa 1 a 34)
const APARENCIAS = [
    { n: 1, img: require("../../assets/imagens/GladiadoresSprites/1.png") },
    { n: 2, img: require("../../assets/imagens/GladiadoresSprites/2.png") },
    { n: 3, img: require("../../assets/imagens/GladiadoresSprites/3.png") },
    { n: 4, img: require("../../assets/imagens/GladiadoresSprites/4.png") },
];

export default function TelaGladiadorNovo({ navigation }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [tier, setTier] = useState("BRONZE");
  const [aparencia, setAparencia] = useState(1);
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
        {/* 4 telas players selecionáveis */}
        <View style={ESTILOS.linha}>
          {APARENCIAS.map((a) => (
            <Pressable
              key={a.n}
              style={[ESTILOS.item, styles.celulaAparencia, aparencia === a.n && styles.selecionada]}
              onPress={() => setAparencia(a.n)}
            >
              <Image style={styles.sprite} resizeMode="contain" source={a.img} />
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
  celulaAparencia: { flex: 1, alignItems: "center", paddingVertical: 10 },
  sprite: { width: 76, height: 84, alignSelf: "center" },
  selecionada: { borderWidth: 3, borderColor: CORES.destaque },
});

//Pesquisa de gladiadores por nome (campo-chave) + FlatList de resultados.
import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiGet } from "../service/api";
import { ESTILOS, CORES } from "../styles/tema";
import { personagemDoGladiador } from "../imagens/personagens";

export default function TelaPesquisa({ navigation }) {
  const [nome, setNome] = useState("");
  const [resultados, setResultados] = useState([]);
  const [buscou, setBuscou] = useState(false);
  const [erro, setErro] = useState(null);

  function pesquisar() {
    setErro(null);
    setBuscou(true);
    apiGet(`/api/usuarios/pesquisar?q=${encodeURIComponent(nome)}`)
      .then(setResultados)
      .catch((e) => setErro(e.message));
  }

  return (
    <SafeAreaView style={ESTILOS.celula}>
      <View style={ESTILOS.cabecalho}>
        <Text style={ESTILOS.titulo}>PESQUISA</Text>
        <Text style={ESTILOS.subtitulo}>Encontre gladiadores pelo nome</Text>
      </View>

      <View style={ESTILOS.conteudo}>
        <View style={ESTILOS.linha}>
          <TextInput
            style={[ESTILOS.entrada, ESTILOS.celulaExpandida]}
            placeholder="Nome do gladiador"
            value={nome}
            onChangeText={setNome}
            onSubmitEditing={pesquisar}
          />
          <Pressable style={[ESTILOS.botao, styles.alvo]} onPress={pesquisar}>
            <Text style={ESTILOS.botaoTexto}>BUSCAR</Text>
          </Pressable>
        </View>

        {erro && <Text style={ESTILOS.erro}>{erro}</Text>}
        {buscou && resultados.length === 0 && !erro && (
          <Text style={ESTILOS.itemTexto}>Nenhum gladiador encontrado.</Text>
        )}

        <FlatList
          data={resultados}
          keyExtractor={(g) => String(g.id)}
          renderItem={({ item }) => (
            <View style={[ESTILOS.item, styles.linhaItem]}>
              <Image style={styles.avatar} resizeMode="contain" source={personagemDoGladiador(item)} />
              <Text style={ESTILOS.itemTexto}>
                {item.nome} — {item.tier}
              </Text>
              <Pressable onPress={() => navigation.navigate("GladiadorOutros", { gladiadorId: item.id })}>
                <Text style={styles.ver}>VER</Text>
              </Pressable>
            </View>
          )}
        />
      </View>

      <View style={ESTILOS.rodape}>
        <Pressable style={[ESTILOS.botao, ESTILOS.botaoContorno]} onPress={() => navigation.navigate("Principal")}>
          <Text style={ESTILOS.botaoContornoTexto}>VOLTAR</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  alvo: { paddingVertical: 12, paddingHorizontal: 20 },
  linhaItem: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  avatar: { width: 40, height: 44 },
  ver: { color: CORES.primario, fontWeight: "800", letterSpacing: 1 },
});

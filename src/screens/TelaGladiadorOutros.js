//Detalhe apenas de VISUALIZAÇÃO de gladiadores de outros mestres.
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiGet } from "../service/api";
import { ESTILOS, CORES } from "../styles/tema";
import { personagemDoGladiador } from "../imagens/personagens";

export default function TelaGladiadorOutros({ route, navigation }) {
  const gladiadorId = route.params?.gladiadorId;
  const [g, setG] = useState(null);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    apiGet(`/api/usuarios/gladiador/${gladiadorId}`)
      .then(setG)
      .catch((e) => setErro(e.message)); // registro não encontrado
  }, [gladiadorId]);

  return (
    <SafeAreaView style={ESTILOS.celula}>
      <View style={ESTILOS.cabecalho}>
        <Text style={ESTILOS.titulo}>OUTROS GLADIADORES</Text>
      </View>

      <View style={ESTILOS.conteudo}>
        {erro && <Text style={ESTILOS.erro}>{erro}</Text>}
        {g && (
          <View style={ESTILOS.item}>
            <Image style={styles.avatar} resizeMode="contain" source={personagemDoGladiador(g)} />
            <Text style={[ESTILOS.tituloSecao, styles.nome]}>{g.nome}</Text>
            <Text style={styles.detalhe}>Tier {g.tier} — Status: {g.status}</Text>
            <Text style={styles.detalhe}>Mestre: {g.usuario?.nome}</Text>
            <Text style={[ESTILOS.tituloSecao, styles.tituloAtributos]}>ATRIBUTOS</Text>
            <Text style={styles.detalhe}>FORÇA: {g.atributos?.forca?.toFixed(1)}</Text>
            <Text style={styles.detalhe}>AGILIDADE: {g.atributos?.agilidade?.toFixed(1)}</Text>
            <Text style={styles.detalhe}>STAMINA: {g.atributos?.stamina?.toFixed(1)}</Text>
          </View>
        )}
      </View>

      <View style={ESTILOS.rodape}>
        <Pressable style={[ESTILOS.botao, ESTILOS.botaoContorno]} onPress={() => navigation.goBack()}>
          <Text style={ESTILOS.botaoContornoTexto}>VOLTAR</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 84, height: 88, alignSelf: "center" },
  nome: { alignSelf: "center", marginTop: 8 },
  detalhe: { color: CORES.textoSuave, marginTop: 6 },
  tituloAtributos: { marginTop: 14 },
});

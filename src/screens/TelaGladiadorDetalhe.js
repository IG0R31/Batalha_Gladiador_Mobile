//Detalhe do Gladiador do próprio Mestre: atributos, editar descrição e excluir.
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiDelete, apiGet, apiPatch } from "../service/api";
import { ESTILOS, CORES } from "../styles/tema";
import { personagemDoGladiador } from "../imagens/personagens";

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
    <SafeAreaView style={ESTILOS.celula}>
      <View style={[ESTILOS.cabecalho, styles.topo]}>
        <Image style={styles.avatar} resizeMode="contain" source={personagemDoGladiador(g)} />
        <View style={ESTILOS.celulaExpandida}>
          <Text style={ESTILOS.titulo}>{g.nome}</Text>
          <Text style={ESTILOS.subtitulo}>Tier {g.tier} — {g.status} — {g.batalhasVencidas} vitórias — dono: {g.usuario?.nome}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={ESTILOS.conteudo}>
        {/* Ficha de atributos */}
        <View style={ESTILOS.item}>
          <Text style={ESTILOS.tituloSecao}>ATRIBUTOS</Text>
          <Text style={styles.atributo}>FORÇA: {g.atributos?.forca?.toFixed(1)}</Text>
          <Text style={styles.atributo}>AGILIDADE: {g.atributos?.agilidade?.toFixed(1)}</Text>
          <Text style={styles.atributo}>STAMINA: {g.atributos?.stamina?.toFixed(1)}</Text>
        </View>

        <Text style={ESTILOS.tituloSecao}>DESCRIÇÃO</Text>
        <TextInput
          style={[ESTILOS.entrada, styles.descricao]}
          multiline
          value={descricao}
          onChangeText={setDescricao}
        />
        <Pressable style={ESTILOS.botao} onPress={salvar}>
          <Text style={ESTILOS.botaoTexto}>SALVAR DESCRIÇÃO</Text>
        </Pressable>
      </ScrollView>

      <View style={ESTILOS.rodape}>
        <Pressable style={[ESTILOS.botao, ESTILOS.botaoPerigo]} onPress={excluir}>
          <Text style={ESTILOS.botaoTexto}>EXCLUIR</Text>
        </Pressable>
        <Pressable style={ESTILOS.link} onPress={() => navigation.navigate("Usuario")}>
          <Text style={ESTILOS.linkTexto}>Voltar aos gladiadores</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topo: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: { width: 64, height: 70 },
  atributo: { color: CORES.texto, marginTop: 6 },
  descricao: { minHeight: 90, textAlignVertical: "top" },
});

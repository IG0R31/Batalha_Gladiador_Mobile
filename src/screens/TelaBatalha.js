//Arena de Batalha: escolhe SEU gladiador (A) e um ADVERSÁRIO (B) e luta via API.
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiGet, apiPost, pegarSessao } from "../service/api";
import { ESTILOS, CORES } from "../styles/tema";
import { personagemDoGladiador } from "../imagens/personagens";

export default function TelaBatalha({ navigation, route }) {
  const [meus, setMeus] = useState([]);
  const [adversarios, setAdversarios] = useState([]);
  const [idA, setIdA] = useState(null); // seu gladiador selecionado
  const [idB, setIdB] = useState(null); // adversário selecionado
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState(null);
  const { width } = useWindowDimensions();
  //Telas largas: duas colunas; telas estreitas (celular/dobrável dobrado): empilhado
  const emDuasColunas = width >= 700;

  function carregar() {
    pegarSessao().then((id) => {
      if (!id) return;
      apiGet(`/api/usuarios/batalha`)
        .then((dados) => {
          setMeus(dados.meusGladiadores);
          setAdversarios(dados.adversarios);
        })
        .catch((e) => setErro(e.message));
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
    apiPost(`/api/usuarios/batalha?gladiadorA=${idA}&gladiadorB=${idB}`, {})
      .then((r) => {
        setResultado(`VENCEU: ${r.vencedor.nome}`);
        carregar(); // status/vitórias mudaram no backend
      })
      .catch((e) => Alert.alert("Erro", e.message));
  }

  return (
    <SafeAreaView style={ESTILOS.celula}>
      <View style={ESTILOS.cabecalho}>
        <Text style={ESTILOS.titulo}>ARENA DE BATALHA</Text>
        {resultado && <Text style={styles.resultado}>{resultado}</Text>}
        {erro && <Text style={ESTILOS.erro}>{erro}</Text>}
      </View>

      {/* Duas colunas em telas largas; empilhado em telas estreitas */}
      <View style={[ESTILOS.conteudo, styles.corpo, emDuasColunas && styles.largura]}>
        <View style={ESTILOS.celulaExpandida}>
          <Text style={ESTILOS.tituloSecao}>SEU GLADIADOR</Text>
          <FlatList
            data={meus}
            keyExtractor={(g) => String(g.id)}
            ListEmptyComponent={<Text style={ESTILOS.itemTexto}>Nenhum gladiador.</Text>}
            renderItem={({ item }) => (
              <Pressable
                style={[ESTILOS.item, styles.linhaItem, idA === item.id && styles.selecionado]}
                onPress={() => setIdA(item.id)}
              >
                <Image style={styles.avatar} resizeMode="contain" source={personagemDoGladiador(item)} />
                <Text style={ESTILOS.itemTexto}>{item.nome}</Text>
              </Pressable>
            )}
          />
        </View>

        <View style={ESTILOS.celulaExpandida}>
          <Text style={ESTILOS.tituloSecao}>ADVERSÁRIO</Text>
          <FlatList
            data={adversarios}
            keyExtractor={(g) => String(g.id)}
            ListEmptyComponent={<Text style={ESTILOS.itemTexto}>Nenhum adversário.</Text>}
            renderItem={({ item }) => (
              <Pressable
                style={[ESTILOS.item, styles.linhaItem, idB === item.id && styles.selecionado]}
                onPress={() => setIdB(item.id)}
              >
                <Image style={styles.avatar} resizeMode="contain" source={personagemDoGladiador(item)} />
                <Text style={ESTILOS.itemTexto}>
                  {item.nome} (de {item.usuario?.nome})
                </Text>
              </Pressable>
            )}
          />
        </View>
      </View>

      <View style={ESTILOS.rodape}>
        <Pressable style={[ESTILOS.botao, ESTILOS.botaoDestaque]} onPress={lutar}>
          <Text style={ESTILOS.botaoTexto}>LUTAR</Text>
        </Pressable>
        <Pressable style={ESTILOS.link} onPress={() => navigation.navigate("Principal")}>
          <Text style={ESTILOS.linkTexto}>Voltar à Arena</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  corpo: { paddingHorizontal: 12 },
  largura: { flexDirection: "row", paddingHorizontal: 12 },
  linhaItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  avatar: { width: 36, height: 40 },
  selecionado: { borderWidth: 2, borderColor: CORES.destaque },
  resultado: { color: "#166534", fontWeight: "800", marginTop: 4 },
});

//Tela principal da Arena/Mestre
import {ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import {apiGet, limparSessao, pegarSessao} from "../service/api";
import { ESTILOS } from "../styles/tema";
import { personagemDoGladiador } from "../imagens/personagens";

export default function TelaPrincipal({ navigation }) {
    const[gladiadores, setGladiadores] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro ] = useState(null);

    async function carregar(){
        try{
            const id = await pegarSessao();
            const dados = await apiGet(`/api/usuarios/usuario/${id}`);
            setGladiadores(dados.gladiadores);
        } catch(e) {
            setErro(e.message); //caso o registro não seja encontrado
        } finally {
            setCarregando(false);
        }
    }
    useEffect(() => {carregar();}, []);

    //Logout: limpa a sessão do mestre e volta para a tela de login
    function sair(){
        limparSessao().then(() => navigation.replace("Login"));
    }

    if (carregando) return <ActivityIndicator style={styles.celula} size="large"/>;
    if (erro) return <Text style={styles.erro}>{erro}</Text>

    return (
      <SafeAreaView style={[ESTILOS.celula, styles.fundo]}>
        <View style={ESTILOS.cabecalho}>
          <Text style={ESTILOS.titulo}>ARENA</Text>
          <Text style={ESTILOS.subtitulo}>O que faremos hoje?</Text>
        </View>

        <View style={ESTILOS.conteudo}>
          <Text style={ESTILOS.tituloSecao}>MEUS GLADIADORES</Text>
          <FlatList
            data={gladiadores}
            keyExtractor={(g) => String(g.id)}
            ListEmptyComponent={
              <Text style={ESTILOS.itemTexto}>Você ainda não tem gladiadores.</Text>
            }
            renderItem={({ item }) => (
              <Pressable
                style={[ESTILOS.item, styles.linhaItem]}
                onPress={() => navigation.navigate("GladiadorDetalhe", { gladiadorId: item.id })}
              >
                <Image style={styles.avatar} resizeMode="contain" source={personagemDoGladiador(item)} />
                <Text style={ESTILOS.itemTexto}>
                  {item.nome} — Tier {item.tier} ({item.batalhasVencidas} vitórias)
                </Text>
              </Pressable>
            )}
          />
        </View>

        <View style={ESTILOS.rodape}>
          <View style={[ESTILOS.linha, styles.alinhado]}>
            <Pressable style={[ESTILOS.botao, ESTILOS.celulaExpandida, styles.alvo]} onPress={() => navigation.navigate("Usuario")}>
              <Text style={ESTILOS.botaoTexto}>GLADIADORES</Text>
            </Pressable>
            <Pressable style={[ESTILOS.botao, ESTILOS.botaoDestaque, ESTILOS.celulaExpandida]} onPress={() => navigation.navigate("Batalha")}>
              <Text style={ESTILOS.botaoTexto}>BATALHAR</Text>
            </Pressable>
          </View>
          <View style={[ESTILOS.linha, styles.alinhado]}>
            <Pressable style={[ESTILOS.botao, ESTILOS.celulaExpandida, styles.escuro]} onPress={() => navigation.navigate("Ranking")}>
              <Text style={ESTILOS.botaoTexto}>RANKING</Text>
            </Pressable>
            <Pressable style={[ESTILOS.botao, ESTILOS.botaoContorno, ESTILOS.celulaExpandida]} onPress={() => navigation.navigate("Pesquisa")}>
              <Text style={ESTILOS.botaoContornoTexto}>PESQUISAR</Text>
            </Pressable>
          </View>
          <Pressable style={ESTILOS.link} onPress={sair}>
            <Text style={styles.sair}>TROCAR DE MESTRE / SAIR</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    fundo: { backgroundColor: "#cdedb3" },
    celula: { flex: 1 },
    alinhado: { alignItems: "stretch" },
    alvo: { backgroundColor: "#134e4a" },
    escuro: { backgroundColor: "#374151" },
    linhaItem: { flexDirection: "row", alignItems: "center", gap: 10 },
    avatar: { width: 40, height: 44 },
    erro: { color: "#b91c1c", flex: 1, textAlign: "center" },
    sair: { color: "#b91c1c", fontWeight: "700", letterSpacing: 1 },
});

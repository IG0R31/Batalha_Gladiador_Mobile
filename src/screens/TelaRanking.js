//Tela de Ranking dos players e Usuário: pódio + FlatList com ordenação.
import { useEffect, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiGet } from "../service/api";
import { ESTILOS, CORES } from "../styles/tema";
import { personagemDoGladiador } from "../imagens/personagens";

export default function TelaRanking({ navigation }) {
    const [ranking, setRanking] = useState([]);
    const [crescente, setCrescente] = useState(true);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    //Busca na montagem e refaz a cada troca de ordem (asc/desc)
    useEffect(() => {
        apiGet(`/api/usuarios/ranking?atributo=vitorias&ordem=${crescente ? "asc" : "desc"}`)
            .then(setRanking)
            .catch((e) => setErro(e.message))
            .finally(() => setCarregando(false));
    }, [crescente]);

    //Pódio: 3 primeiros colocados
    const podio = ranking.slice(0, 3);

    return (
        <SafeAreaView style={ESTILOS.celula}>
            <View style={ESTILOS.cabecalho}>
                <Text style={ESTILOS.titulo}>RANKING DOS GLADIADORES</Text>
                <Pressable style={[ESTILOS.botao, styles.alternador]} onPress={() => setCrescente(!crescente)}>
                    <Text style={ESTILOS.botaoTexto}>
                        {crescente ? "ORDEM: CRESCENTE" : "ORDEM: DECRESCENTE"}
                    </Text>
                </Pressable>
            </View>

            <View style={ESTILOS.conteudo}>
                {erro && <Text style={ESTILOS.erro}>{erro}</Text>}

                {/* Pódio — 3 primeiros */}
                {podio.length > 0 && (
                    <View style={ESTILOS.item}>
                        <Text style={ESTILOS.tituloSecao}>PÓDIO</Text>
                        {podio.map((g, i) => (
                            <Text key={g.id} style={styles.podioLinha}>
                                {`${i + 1}º lugar: `}{g.nome} ({g.batalhasVencidas} vitórias)
                            </Text>
                        ))}
                    </View>
                )}

                {/* Listagem completa do ranking */}
                <Text style={ESTILOS.tituloSecao}>CLASSIFICAÇÃO</Text>
                <FlatList
                    data={ranking}
                    keyExtractor={(g) => String(g.id)}
                    renderItem={({ item, index }) => (
                        <View style={[ESTILOS.item, styles.linhaRanking]}>
                            <Image style={styles.avatar} resizeMode="contain" source={personagemDoGladiador(item)} />
                            <Text style={styles.posicao}>{index + 1}</Text>
                            <Text style={ESTILOS.itemTexto}>
                                {item.nome} — {item.batalhasVencidas} vitórias
                            </Text>
                        </View>
                    )}
                />
            </View>

            <View style={ESTILOS.rodape}>
                <Pressable style={[ESTILOS.botao, ESTILOS.botaoContorno]} onPress={() => navigation.navigate("Principal")}>
                    <Text style={ESTILOS.botaoContornoTexto}>VOLTAR A ARENA</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    alternador: {
        backgroundColor: CORES.destaque,
        paddingVertical: 10,
        alignSelf: "flex-start",
        marginTop: 10,
    },
    podioLinha: { fontSize: 15, fontWeight: "600", color: CORES.texto, marginTop: 4 },
    linhaRanking: { flexDirection: "row", alignItems: "center", gap: 12 },
    avatar: { width: 40, height: 44 },
    posicao: { fontWeight: "800", color: CORES.destaque },
});

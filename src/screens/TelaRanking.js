//Tela de Ranking dos players e Usuário: pódio + FlatList com ordenação.
import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { apiGet } from "../service/api";

export default function TelaRanking({ navigation }) {
    const [ranking, setRanking] = useState([]);
    const [crescente, setCrescente] = useState(true);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    //Busca na montagem e refaz a cada troca de ordem (asc/desc)
    useEffect(() => {
        apiGet(`/api/gladiadores/ranking?atributo=batalhasVencidas&ordem=${crescente ? "asc" : "desc"}`)
            .then(setRanking)
            .catch((e) => setErro(e.message))
            .finally(() => setCarregando(false));
    }, [crescente]);

    //Pódio: 3 primeiros colocados
    const podio = ranking.slice(0, 3);

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>RANKING DOS GLADIADORES</Text>

            {erro && <Text style={styles.erro}>{erro}</Text>}

            <Pressable style={styles.btnOrdem} onPress={() => setCrescente(!crescente)}>
                <Text style={styles.btnTexto}>
                    {crescente ? "ORDEM: CRESCENTE ▲" : "ORDEM: DECRESCENTE ▼"}
                </Text>
            </Pressable>

            {/* Pódio — 3 primeiros */}
            {podio.length > 0 && (
                <View style={styles.podio}>
                    {podio.map((g, i) => (
                        <Text key={g.id} style={styles.podioTexto}>
                            {["🥇", "🥈", "🥉"][i]} {g.nome} ({g.batalhasVencidas} vitórias)
                        </Text>
                    ))}
                </View>
            )}

            {/* Listagem completa do ranking */}
            <FlatList
                style={{width: "90%"}}
                data={ranking}
                keyExtractor={(g) => String(g.id)}
                renderItem={({ item }) => (
                    <Text style={styles.itemTexto}>
                        {item.nome} — {item.batalhasVencidas} vitórias
                    </Text>
                )}
            />

            <Pressable style={styles.btn} onPress={() => navigation.navigate("Principal")}>
                <Text style={styles.btnTexto}>VOLTAR A ARENA</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        gap: 12,
        backgroundColor: "#cdedb3",
        paddingTop: 48,
        paddingHorizontal: 16,
    },
    titulo: { fontSize: 22, fontWeight: "700", marginBottom: 4 },
    erro: { color: "#b91c1c", textAlign: "center" },
    podio: { alignItems: "center", marginBottom: 8 },
    podioTexto: { fontSize: 16, fontWeight: "600" },
    btnOrdem: {
        backgroundColor: "#7C3AED",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 12,
    },
    itemTexto: { color: "#1F2937", paddingVertical: 6 },
    btn: {
        backgroundColor: "#0D9488",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 24,
    },
    btnTexto: { color: "#FFFFFF", fontWeight: "700" },
});

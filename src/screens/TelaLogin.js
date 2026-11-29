//Tela de Loggin do applicativo.
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { apiPost, salvarSessao } from "../service/api.js";

//Controlador de Login integrado à API do backend
export default function TelaLogin({ navigation }) {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState(null);

    function entrar() {
        setErro(null);
        apiPost("/api/usuarios/login", { email, senha })
            .then((usuario) => {
                salvarSessao(usuario.id);          // guarda o mestre logado
                navigation.replace("Principal");
            })
            .catch((e) => setErro(e.message));   // credencial errada / validação
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>BATALHA DE GLADIADORES</Text>
            <Text style={styles.subtitulo}>Acesse a Arena</Text>

            <TextInput
                style={styles.input}
                placeholder="E-mail"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Senha"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
            />

            {erro && <Text style={styles.erro}>{erro}</Text>}

            <Pressable style={styles.btn} onPress={entrar}>
                <Text style={styles.btnTexto}>ENTRAR</Text>
            </Pressable>
            <Pressable style={styles.btn} onPress={() => navigation.replace("Cadastro")}>
                <Text style={styles.btnTexto}>Cadastrar novo Mestre</Text>
            </Pressable>
        </View>
    );
}

//Estilo do titulo, btn, subtítulo etc...
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#cdedb3",
    },
    titulo: { fontSize: 26, fontWeight: "700" },
    subtitulo: { fontSize: 14, color: "#4b5563", marginBottom: 24 },
    input: {
        width: "70%",
        backgroundColor: "#fff",
        padding: 10,
        borderRadius: 8,
        marginBottom: 12,
    },
    btn: {
        backgroundColor: "#0D9488",
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 12,
        marginBottom: 12,
    },
    btnTexto: { color: "#fff", fontWeight: "700" },
    erro: { color: "#b91c1c", marginBottom: 12, textAlign: "center" },
});


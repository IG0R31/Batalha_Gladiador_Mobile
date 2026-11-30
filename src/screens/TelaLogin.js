//Tela de Loggin do applicativo.
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiPost, salvarSessao } from "../service/api";
import { ESTILOS, CORES } from "../styles/tema";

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
        <SafeAreaView style={ESTILOS.celula}>
            {/* Topo fixo */}
            <View style={ESTILOS.cabecalho}>
                <Text style={ESTILOS.titulo}>BATALHA DE GLADIADORES</Text>
                <Text style={ESTILOS.subtitulo}>Acesse a Arena</Text>
            </View>

            {/* Meio: credenciais */}
            <View style={styles.corpo}>
                <TextInput
                    style={ESTILOS.entrada}
                    placeholder="E-mail"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />
                <TextInput
                    style={ESTILOS.entrada}
                    placeholder="Senha"
                    secureTextEntry
                    value={senha}
                    onChangeText={setSenha}
                />
                {erro && <Text style={ESTILOS.erro}>{erro}</Text>}
            </View>

            {/* Baixo fixo: ações */}
            <View style={ESTILOS.rodape}>
                <Pressable style={[ESTILOS.botao, styles.alvo]} onPress={entrar}>
                    <Text style={ESTILOS.botaoTexto}>ENTRAR</Text>
                </Pressable>
                <Pressable style={[ESTILOS.botao, ESTILOS.botaoContorno]} onPress={() => navigation.replace("Cadastro")}>
                    <Text style={ESTILOS.botaoContornoTexto}>CADASTRAR NOVO MESTRE</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    corpo: { flex: 1, justifyContent: "center", paddingHorizontal: 24, gap: 12 },
    alvo: { backgroundColor: CORES.primario },
});

//Tela de cadastro para um novo mestre(usuário) - integração com a API.
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiPost } from "../service/api";
import { ESTILOS } from "../styles/tema";

export default function TelaCadastro({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(null);

  function cadastrar() {
    setErro(null);
    apiPost("/api/usuarios/cadastro", { nome, email, senha })
      .then(() => {
        Alert.alert("Sucesso", "Mestre cadastrado!");
        navigation.navigate("Login");        // sucesso → volta ao login
      })
      .catch((e) => setErro(e.message));     // 400: email já existe / validação
  }

  return (
    <SafeAreaView style={[ESTILOS.celula, styles.fundo]}>
      <View style={ESTILOS.cabecalho}>
        <Text style={ESTILOS.titulo}>CADASTRE-SE</Text>
        <Text style={ESTILOS.subtitulo}>Crie o seu Mestre</Text>
      </View>

      <View style={styles.corpo}>
        <TextInput style={ESTILOS.entrada} placeholder="Nome" value={nome} onChangeText={setNome} />
        <TextInput style={ESTILOS.entrada} placeholder="E-mail" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <TextInput style={ESTILOS.entrada} placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} />
        {erro && <Text style={ESTILOS.erro}>{erro}</Text>}
      </View>

      <View style={ESTILOS.rodape}>
        <Pressable style={ESTILOS.botao} onPress={cadastrar}>
          <Text style={ESTILOS.botaoTexto}>CADASTRAR</Text>
        </Pressable>
        <Pressable style={ESTILOS.link} onPress={() => navigation.navigate("Login")}>
          <Text style={ESTILOS.linkTexto}>Já sou mestre - entrar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fundo: { backgroundColor: "#cdbde3" },
  corpo: { flex: 1, justifyContent: "center", paddingHorizontal: 24, gap: 12 },
});

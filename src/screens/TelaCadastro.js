//Tela de cadastro para um novo mestre(usuário) - integração com a API.
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { apiPost } from "../service/api";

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
    <View style={styles.container}>
      <Text style={styles.titulo}>CADASTRE-SE</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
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
      <Pressable style={styles.btn} onPress={cadastrar}>
        <Text style={styles.btnTexto}>Cadastrar</Text>
      </Pressable>
      <Pressable style={styles.link} onPress={() => navigation.navigate("Login")}>
        <Text>Já sou mestre - acessar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#cdedb3",
  },
  titulo: { fontSize: 24, fontWeight: "700", marginBottom: 8 },
  aviso: { color: "#6B7280", marginBottom: 24 },
  input: {
    width: "70%",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  erro: { color: "#b91c1c", marginBottom: 12, textAlign: "center" },
  btn: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
  link: { marginTop: 16 },
});

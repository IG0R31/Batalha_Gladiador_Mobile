//Tela de cadastro para um novo mestre(usuário) - recebe o cadastroService
import { Pressable, StyleSheet, Text, View } from "react-native";


export default function TelaCadastro({ navigation }) {
  return (
    <View style={style.container}>
      <Text style={styles.titulo}>CADASTRE-SE</Text>
      <Text style={styles.aviso}>
        campo de nome, email e senha entram aqui.
      </Text>
      <Pressable
        style={styles.btn}
        onPress={() => navigation.replace("Principal")}
      >
        <Text style={styles.btnTexto}>Cadastrar</Text>
      </Pressable>
      <Pressable
        style={style.link}
        onPress={() => navigation.navigate("Login")}
      >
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
  btn: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
  link: { marginTop: 16 },
});

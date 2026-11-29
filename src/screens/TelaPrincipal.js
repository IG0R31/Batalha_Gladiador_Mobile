//Tela principal da Arena/Mestre

import {ActivityIndicator, FlatList, Pressable, Text, View} from "react-native";
import { useEffect, useState } from "react";
import {apiGet, getSessao} from "../service/api";

/// APLICAÇÃO BACK-END
//import de gladiadores e telas de carregamento

export default function TelaPrincipal({ navigation }) {
    const[gladiadores, setGladiadores] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro ] = useState(null);

    //tela de carregamento
    async function carregar(){
        try{
            const id = await getSessao();
            setGladiadores(await apiGet(`/api/usuarios/${id}/gladiadores`));
        } catch(e) {
            setErro(e.message); //caso o registro não seja encontrado
        } finally {
            setCarregando(false);
        }
    }
    useEffect(() => {carregar();}, []);

    if (carregando) return <ActivityIndicator style={styles.container}/>;
    if (erro) return <Text style={styles.erro}>{erro}</Text>

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ARENA</Text>
      <Pressable
        style={styles.btn}
        onPress={() => navigation.navigate("Usuario")}
      >
        <Text style={styles.btnTexto}>SEUS GLADIADORES</Text>
      </Pressable>

      <Pressable
        style={styles.btnAcao}
        onPress={() => navigation.navigate("Batalha")}
      >
        <Text style={styles.btnTexto}>BATALHAR</Text>
      </Pressable>
      <Pressable style={styles.btn} onPress={() => navigation.navigate("Ranking")}>
          <Text style={styles.btnTexto}>RANKING</Text>
      </Pressable>
      <Pressable
        style={styles.btn}
        onPress={() => navigation.navigate("Pesquisa")}
      >
        <Text style={styles.btnTexto}>PESQUISAR</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: "#cdbde3",
  },
  titulo: { fontSize: 22, fontWeight: "700", marginBottom: 16 },
  btn: {
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  btnAcao: {
    backgroundColor: "#16A34A",
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 12,
  },
  btnTexto: { color: "#FFFFFF", fontWeight: "700" },
});

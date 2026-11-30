//Perfil do mestre(Usuário) com os seus gladiadores - créditos + FlatList da API.
import { useEffect, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { apiGet, pegarSessao } from "../service/api";
import { ESTILOS, CORES } from "../styles/tema";
import { personagemDoGladiador } from "../imagens/personagens";

export default function TelaUsuario({ navigation, route }) {
  const [usuario, setUsuario] = useState(null);
  const [gladiadores, setGladiadores] = useState([]);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    pegarSessao().then((id) => {
      if (!id) return;
      apiGet(`/api/usuarios/usuario/${id}`)
        .then((dados) => {
          setUsuario(dados.usuario);
          setGladiadores(dados.gladiadores);
        })
        .catch((e) => setErro(e.message));
    });
  }, [route.params?.atualizada]);   // recarrega ao voltar do "novo gladiador"

  return (
    <SafeAreaView style={ESTILOS.celula}>
      <View style={ESTILOS.cabecalho}>
        <Text style={ESTILOS.titulo}>SEUS GLADIADORES</Text>
        {/* Cartão do mestre com o saldo */}
        <View style={[ESTILOS.item, styles.cartaoMestre]}>
          <Text style={ESTILOS.itemTexto}>Mestre: {usuario?.nome}</Text>
          <Text style={styles.creditos}>{usuario?.creditos} CRÉDITOS</Text>
        </View>
      </View>

      <View style={ESTILOS.conteudo}>
        {erro && <Text style={ESTILOS.erro}>{erro}</Text>}
        <FlatList
          data={gladiadores}
          keyExtractor={(g) => String(g.id)}
          ListEmptyComponent={
            <Text style={ESTILOS.itemTexto}>Nenhum gladiador recrutado ainda.</Text>
          }
          renderItem={({ item }) => (
            <Pressable
              style={[ESTILOS.item, styles.linhaItem]}
              onPress={() => navigation.navigate("GladiadorDetalhe", { gladiadorId: item.id })}
            >
              <Image style={styles.avatar} resizeMode="contain" source={personagemDoGladiador(item)} />
              <Text style={ESTILOS.itemTexto}>{item.nome}</Text>
              <Text style={styles.status}>
                {item.status} ({item.batalhasVencidas} vitórias)
              </Text>
            </Pressable>
          )}
        />
      </View>

      <View style={ESTILOS.rodape}>
        <Pressable style={ESTILOS.botao} onPress={() => navigation.navigate("GladiadorNovo")}>
          <Text style={ESTILOS.botaoTexto}>MONTAR PERSONAGEM (MÍN. 250 CRÉDITOS)</Text>
        </Pressable>
        <Pressable style={ESTILOS.link} onPress={() => navigation.navigate("Principal")}>
          <Text style={ESTILOS.linkTexto}>Voltar à Arena</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cartaoMestre: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  creditos: { color: CORES.destaque, fontWeight: "800" },
  linhaItem: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: { width: 40, height: 44 },
  status: { color: CORES.textoSuave },
});

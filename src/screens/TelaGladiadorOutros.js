//Detalhe apenas de VISUALIZAÇÃO de gladiadores de outros mestres.
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { apiGet } from "../service/api";

export default function TelaGladiadorOutros({ route, navigation }) {
  const gladiadorId = route.params?.gladiadorId;
  const [g, setG] = useState(null);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    apiGet(`/api/usuarios/gladiador/${gladiadorId}`)
      .then(setG)
      .catch((e) => setErro(e.message)); // registro não encontrado
  }, [gladiadorId]);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>OUTROS GLADIADORES</Text>

      {erro && <Text style={styles.erro}>{erro}</Text>}

      <Text style={styles.aviso}>
        {g ? `${g.nome} — Tier ${g.tier} — ${g.status}` : ""}
      </Text>
      {g && (
        <>
          <Text>
            Força: {g.atributos?.forca?.toFixed(1)} · Agilidade{" "}
            {g.atributos?.agilidade?.toFixed(1)} · Stamina{" "}
            {g.atributos?.stamina?.toFixed(1)}
          </Text>
          <Text style={styles.itemTexto}>Mestre: {g.usuario?.nome}</Text>
        </>
      )}

      <Pressable style={styles.link} onPress={() => navigation.goBack()}>
        <Text>Voltar</Text>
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
    backgroundColor: "#cdedb3",
  },
  titulo: { fontSize: 22, fontWeight: "700", marginBottom: 4 },
  aviso: { color: "#6B7280", marginBottom: 8, textAlign: "center" },
  itemTexto: { color: "#134e4a", fontWeight: "600" },
  erro: { color: "#b91c1c", textAlign: "center" },
  link: { marginTop: 12 },
});

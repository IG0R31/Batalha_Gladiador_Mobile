//Tema visual do app: cores e estilos comuns a todas as telas.
//Mudar o visual do app inteiro comeca por este arquivo.
import { StyleSheet } from "react-native";

export const CORES = {
  fundo: "#E8DCC3",        // areia da arena
  superficie: "#FFFDF7",   // cartoes / listas
  texto: "#3F3222",
  textoSuave: "#8A7A5C",
  primario: "#0D9488",     // acoes principais
  destaque: "#B45309",     // acao de batalha
  perigo: "#B91C1C",       // exclusao / erros
  borda: "#D8C9AA",
};

export const ESTILOS = StyleSheet.create({
  celula: { flex: 1, backgroundColor: CORES.fundo },

  cabecalho: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 },
  titulo: { fontSize: 26, fontWeight: "800", color: CORES.texto, letterSpacing: 1 },
  subtitulo: { fontSize: 14, color: CORES.textoSuave, marginTop: 4 },

  conteudo: { flex: 1, paddingHorizontal: 20, paddingVertical: 8, gap: 12 },
  rodape: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16, gap: 10 },

  linha: { flexDirection: "row", gap: 10 },
  celulaExpandida: { flex: 1 },

  botao: {
    backgroundColor: CORES.primario,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  botaoDestaque: { backgroundColor: CORES.destaque },
  botaoPerigo: { backgroundColor: CORES.perigo },
  botaoContorno: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: CORES.primario,
  },
  botaoTexto: { color: "#FFFFFF", fontWeight: "700", letterSpacing: 1, textAlign: "center" },
  botaoContornoTexto: { color: CORES.primario, fontWeight: "700" },

  item: {
    backgroundColor: CORES.superficie,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 10,
    padding: 14,
  },
  itemTexto: { color: CORES.texto, fontWeight: "600" },
  tituloSecao: { fontWeight: "800", color: CORES.texto, letterSpacing: 1 },

  entrada: {
    backgroundColor: CORES.superficie,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 10,
    padding: 12,
    color: CORES.texto,
  },

  erro: { color: CORES.perigo, fontWeight: "600", textAlign: "center" },

  link: { alignItems: "center", paddingVertical: 6 },
  linkTexto: { color: CORES.textoSuave, fontWeight: "600" },
});

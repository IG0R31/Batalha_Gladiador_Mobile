//Configuração do código mobile
import { Platform } from "react-native";

//Deixe TRUE quando testar no celular físico via Expo Go,
//e FALSE quando testar no emulador Android ou no navegador
const NO_CELULAR_FISICO = true;

//IP da máquina que roda a API (comando: ipconfig getifaddr en0)
const IP_DA_MAQUINA = "10.0.0.177";

export const API_URL = NO_CELULAR_FISICO
  ? `http://${IP_DA_MAQUINA}:8080`
  : Platform.OS === "android"
    ? "http://10.0.2.2:8080" //Android: emulador alcança o host via 10.0.2.2
    : "http://localhost:8080"; //iOS simulator e web usam localhost

//Configuração do código mobile
import { Platform } from "react-native";

//Deixe TRUE somente se estiver testando no celular físico via Expo Go,
//e troque pelo IP da sua máquina na rede (comando: ifconfig | grep "inet ")
const NO_CELULAR_FISICO = false;
const IP_DA_MAQUINA = "localhost";

export const API_URL = NO_CELULAR_FISICO
  ? `http://${IP_DA_MAQUINA}:8080`
  : Platform.OS === "android"
    ? "http://10.0.2.2:8080" //Android: emulador alcança o host via 10.0.2.2
    : "http://localhost:8080"; //iOS simulator e web usam localhost

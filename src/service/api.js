// CHAMADA A APLICAÇÃO  DO BACKEND
// AQUI FICA BASICAMENTE O GET/POST/PUT/DELETE do sistema.
// e a sessão.
import AsyncStorage from "@react-native-async-storage/async-storage";
import {API_URL} from "../config";

//Tempo máximo de espera: evita erro silencioso quando a API não responde
const TEMPO_LIMITE_MS = 20000;

//Headers de toda chamada: JSON + o id do mestre logado (X-Usuario-Id),
//que o backend usa quando não há sessão/cookie
async function montarHeaders(){
    const usuarioId = await AsyncStorage.getItem("usuarioId");
    const headers = {"Content-Type": "application/json"};
    if (usuarioId) headers["X-Usuario-Id"] = usuarioId;
    return headers;
}

//Base de todas as chamadas: loga a rota e aplica limite de tempo
async function chamar(rota, opcoes){
    console.log("API ->", `${API_URL}${rota}`); //debug temporário: veja no terminal do Metro
    const controlador = new AbortController();
    const cronometro = setTimeout(() => controlador.abort(), TEMPO_LIMITE_MS);
    try{
        return await fetch(`${API_URL}${rota}`, {...opcoes, signal: controlador.signal});
    } catch(e){
        throw new Error(`Não foi possível conectar à API (${API_URL})`);
    } finally {
        clearTimeout(cronometro);
    }
}

//3 tipos de erros 4xx.
async function verificar(res){
    if(res.ok) return res.status === 204 ? null : res.json();
    const corpo = await res.json().catch(() => ({}));
    let msg;
    if(res.status === 404){
        msg = "Registro não encontrado";
    } else if (res.status === 400){
        msg = corpo.mensagem || "Erro de validação do registro";
    } else {
        msg = "Falha da API";
    }
    throw new Error(msg);
}

//GET da API
export async function apiGet(rota){
    const res = await chamar(rota, {headers: await montarHeaders()});
    return verificar(res);
}

//POST da api
export async function apiPost(rota, corpo){
    const res = await chamar(rota, {
        method: "POST",
        headers: await montarHeaders(),
        body: JSON.stringify(corpo)
    });
    return verificar(res);
}

//PATCH da api — edita parte do registro (ex.: descrição do gladiador)
export async function apiPatch(rota, corpo){
    const res = await chamar(rota, {
        method: "PATCH",
        headers: await montarHeaders(),
        body: JSON.stringify(corpo)
    });
    return verificar(res);
}

//DELETE da api
export async function apiDelete(rota){
    const res = await chamar(rota, {
        method: "DELETE",
        headers: await montarHeaders()
    });
    return verificar(res);
}

///-----SESSÃO DA API-----

//Lê a sessão do mestre que foi logado
export async function salvarSessao(usuarioId){
    await AsyncStorage.setItem("usuarioId", String(usuarioId));
}

export async function pegarSessao(){
    const id = await AsyncStorage.getItem("usuarioId");
    return id ? Number(id): null;
}

export async function limparSessao(){
    await AsyncStorage.removeItem("usuarioId");
}

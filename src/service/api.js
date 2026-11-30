// CHAMADA A APLICAÇÃO  DO BACKEND
// AQUI FICA BASICAMENTE O GET/POST/PUT/DELETE do sistema.
// e a sessão.
import AsyncStorage from "@react-native-async-storage/async-storage";
import {API_URL} from "../config";

//Headers de toda chamada: JSON + o id do mestre logado (X-Usuario-Id),
//que o backend usa quando não há sessão/cookie
async function montarHeaders(){
    const usuarioId = await AsyncStorage.getItem("usuarioId");
    const headers = {"Content-Type": "application/json"};
    if (usuarioId) headers["X-Usuario-Id"] = usuarioId;
    return headers;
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
    const res = await fetch(`${API_URL}${rota}`, {headers: await montarHeaders()});
    return verificar(res);
}

//POST da api
export async function apiPost(rota, corpo){
    const res = await fetch(`${API_URL}${rota}`, {
        method: "POST",
        headers: await montarHeaders(),
        body: JSON.stringify(corpo)
    });
    return verificar(res);
}

//PATCH da api — edita parte do registro (ex.: descrição do gladiador)
export async function apiPatch(rota, corpo){
    const res = await fetch(`${API_URL}${rota}`, {
        method: "PATCH",
        headers: await montarHeaders(),
        body: JSON.stringify(corpo)
    });
    return verificar(res);
}

//DELETE da api
export async function apiDelete(rota){
    const res = await fetch(`${API_URL}${rota}`, {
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

// CHAMADA A APLICAÇÃO  DO BACKEND
// AQUI FICA BASICAMENTE O GET/POST/PUT/DELETE do sistema.
// e a sessão.
import AsyncStorage from "@react-native-async-storage/async-storage";
import {API_URL} from "../config";

async function verificar(res){
    if(res.ok) return res.status === 204 ? null : res.json();
    const corpo = await res.json().catch(() => ({}));
    const msg = corpo.mensagem || (res.status === 404 ? "Registro não encontrado" : "Erro na operação");
    throw new Error(msg);
}

//GET da API
export async function apiGet(rota){
    const res = await fetch(`${API_URL}${rota}`);
    return verificar(res);
}

//POST da api
export async function apiPost(rota, corpo){
    const res = await fetch(`${API_URL}${rota}`, {
        method: "POST",
        headers: { "Content-Type":"application/json"},
        body: JSON.stringify(corpo)
    });
    return verificar(res);
}
//A PUT é possui os mesmos headers de methods de POST
export const apiPut = apiPost;

// DELETE da API
export async function apiDelete(rota){
    const res = await fetch(`${API_URL}${rota}`,{
        method:"DELETE"
    });
    return verificar(res);
}

///-----SESSÃO DA API-----

//Lê a sessão do mestre que foi logado
export async function salvaSessao(usuarioId){
    await AsyncStorage.setItem("usuarioId", String(usuarioId));
}

export async function getSessao(){
    const id = await AsyncStorage.getItem("usuariId");
    return id ? Number(id): null;
}

export async function limparSessao(){
    await AsyncStorage.removeItem("usuarioId");
}

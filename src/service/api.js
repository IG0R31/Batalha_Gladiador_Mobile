// CHAMADA A APLICAÇÃO  DO BACKEND
// AQUI FICA BASICAMENTE O GET/POST/PUT/DELETE do sistema.
// e a sessão.
import AsyncStorage from "@react-native-async-storage/async-storage";
import {API_URL} from "../config";

async function verificar(res){
    if(res.ok) return res.status === 204 ? null : res.json();
    const corpo = await res.json().catch(() => ({}));
    let msg;
    //3 tipos de erros 4xx.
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

// PUT da api
export async function apiPut(rota, corpo){
    const res = await fetch(`${API_URL}${rota}`, {
        method: "PUT",
        headers: { "Content-Type":"application/json"},
        body: JSON.stringify(corpo)
   });
    return verificar(res);
}
// DELETE da API
export async function apiDelete(rota){
    const res = await fetch(`${API_URL}${rota}`,{
        method:"DELETE"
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

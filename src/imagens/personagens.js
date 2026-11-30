//As 4 telas player usadas no app (assets/imagens/GladiadoresSprites).
//O require tem que ser literal (o Metro não aceita caminho dinâmico).
const PERSONAGENS = [
    require("../../assets/imagens/GladiadoresSprites/1.png"),
    require("../../assets/imagens/GladiadoresSprites/2.png"),
    require("../../assets/imagens/GladiadoresSprites/3.png"),
    require("../../assets/imagens/GladiadoresSprites/4.png"),
];

//A API devolve "/img/Gladiadores_Rogue/N.png" (N de 1 a 34);
//distribuímos as 4 telas de forma estável: (N-1) % 4 —
//assim o mesmo gladiador aparece com a mesma imagem em todas as telas.
export function personagemDoGladiador(gladiador){
    const numero = Number(String(gladiador?.imagem ?? "").match(/(\d+)(?=\.png)/)?.[1]);
    if(!(numero >= 1)) return PERSONAGENS[0];
    return PERSONAGENS[(numero - 1) % PERSONAGENS.length];
}

export { PERSONAGENS };
export default PERSONAGENS;

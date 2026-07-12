export function criarItem(nome,peso,valor, quantidade){
    return {
        nome,
        peso:Number(peso),
        valor:Number(valor),
        quantidade:Number(quantidade),
};
}
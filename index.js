import { parseArgs } from 'node:util';

const CATEGORIAS = ["playing", "popular", "top", "upcoming"];

function encerrarComUso() {
    console.log("uso: node index.js --type <playing|popular|top|upcoming>");
    process.exit(1);
}


function main() {
    let args;
    try {
        args = parseArgs({
            options: {
                type: { type: "string" },
            }
        })
    } catch (error) {
        encerrarComUso();
    }

    if (args.values.type === undefined) {
        encerrarComUso();
    }

    if (!CATEGORIAS.includes(args.values.type)) {
        console.log(`Erro: categoria inválida: ${args.values.type}. Use playing, popular, top ou upcoming.`);
        process.exit(1);
    }

    console.log(`Categoria: ${args.values.type}`)
}


main();
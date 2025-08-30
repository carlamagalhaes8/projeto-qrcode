import chalk from "chalk";

const PromptSchemaMainPrompt = [
    {
        name: "select",
        description: chalk.yellow.bold("Escolha a ferramenta (1 - QRCODE ou 2 - PASSWORD)"),
        pattern: /^[1-2]+$/,
        message: chalk.red.italic("Opção inválida. Por favor, escolha 1 ou 2."),
        required: true,
    },
];

export default PromptSchemaMainPrompt;
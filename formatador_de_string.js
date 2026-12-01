const userInput = "   Hello World!   ";
console.log("Original input:");
console.log(userInput);

const cleanedInput = userInput.trim();
console.log("Result of trimming whitespace from both ends:");
console.log(cleanedInput);

const trimmedStart = userInput.trimStart();
console.log("After using the trimStart() method, leading spaces removed:");
console.log(trimmedStart);

const trimmedEnd = userInput.trimEnd();
console.log("After using the trimEnd() method, trailing spaces removed:");
console.log(trimmedEnd);

const upperCaseInput = cleanedInput.toUpperCase();
console.log("Result of using the toUpperCase() method:");
console.log(upperCaseInput);

const lowerCaseInput = cleanedInput.toLowerCase();
console.log("Result of using the toLowerCase() method:");
console.log(lowerCaseInput);

const lowercaseWord = "camelcase";
const camelCasedVersion = lowercaseWord.slice(0, 5) + lowercaseWord[5].toUpperCase() + lowercaseWord.slice(-3);
console.log("Camel cased version:");
console.log(camelCasedVersion);

// Este exercício em JavaScript demonstra os principais métodos nativos de manipulação e formatação de strings (textos).
// O código realiza três tarefas principais na entrada de texto:
// • Remoção de espaços em branco. Utiliza .trim(), .trimStart() e .trimEnd() para limpar espaços extras nas duas pontas, apenas no início ou apenas no final da frase " Hello World! ".
// • Alteração de capitalização. Usa .toUpperCase() e .toLowerCase() para transformar todo o texto limpo em letras maiúsculas ("HELLO WORLD!") ou minúsculas ("hello world!").
// • Fatiamento e concatenação. Usa .slice(0, 5) junto com o acesso por índice (lowercaseWord[5]) para dividir a palavra "camelcase", deixar apenas a letra "C" maiúscula e gerar a saída "camelC" (um exemplo parcial de formatação camelCase).

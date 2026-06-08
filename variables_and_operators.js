/*
1) Crear dos variables numéricas y utilizar el operador suma
para guardar el valor de la suma de ambos números en una 3er variable.
*/

let num1 = 5;
let num2 = 10;
let suma = num1 + num2;

console.log(suma); // Output: 15

/*
2) Crear dos variables de tipo String y concatenarlas guardando el resultado en una 3er variable.
*/

let str1 = "Hola, ";
let str2 = "mundo!";
let concatenacion = str1 + str2;

/*
3) Crear dos variables de tipo String y sumar el largo de
cada variable (cantidad de letras del string) guardando el resultado de la
suma en una 3er variable (utilizar length).
*/

let str3 = "JavaScript";
let str4 = "es genial";
let largoTotal = str3.length + str4.length;

/*
4) Crear una variable de tipo string con al menos 10 caracteres y convertir todo el
texto en mayúscula (utilizar toUpperCase).
*/
let str5 = "Bienvenido";
let str5Mayuscula = str5.toUpperCase();

/*
Crear una variable de tipo string con al menos 10 caracteres y
generar un nuevo string con los primeros 5 caracteres guardando el resultado
en una nueva variable (utilizar substring).
*/

let str6 = "Programación";
let primerosCinco = str6.substring(0, 5);

/*
Crear una variable de tipo string con al menos 10 caracteres
y generar un nuevo string con los últimos 3 caracteres guardando el
resultado en una nueva variable (utilizar substring).
*/
let str7 = "Desarrollo";
let ultimosTres = str7.substring(str7.length - 3);

/*
Crear una variable de tipo string con al menos 10 caracteres y generar un nuevo string
con la primera letra en mayúscula y las demás en minúscula.
Guardar el resultado en una nueva variable (utilizar substring, toUpperCase, toLowerCase y el operador +).
*/
let str8 = "eJEMPLO";
let primeraMayuscula = str8.substring(0, 1).toUpperCase() + str8.substring(1).toLowerCase();

/*
Crear una variable de tipo string con al menos 10 caracteres y algún espacio en blanco. Encontrar la posición del primer espacio en blanco y guardarla en una variable (utilizar indexOf).
*/
let str9 = "Hola Mundo";
let posicionEspacio = str9.indexOf(" ");

/*
Crear una variable de tipo string con al menos 2 palabras largas (10 caracteres y algún espacio entre medio).
Utilizar los métodos de los ejercicios anteriores para generar un nuevo string que tenga la primera
letra de ambas palabras en mayúscula y las demás letras en minúscula (utilizar indexOf, substring, toUpperCase,
toLowerCase y el operador +).
*/

let str10 = "programacion avanzada";
let espacioIndex = str10.indexOf(" ");
let palabra1 = str10.substring(0, espacioIndex);
let palabra2 = str10.substring(espacioIndex + 1);
let resultadoFinal = palabra1.substring(0, 1).toUpperCase() + palabra1.substring(1).toLowerCase() + " " +
                     palabra2.substring(0, 1).toUpperCase() + palabra2.substring(1).toLowerCase();
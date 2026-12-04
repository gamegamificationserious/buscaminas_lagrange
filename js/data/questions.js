/* Banco de preguntas.
   Formato: { q: enunciado, o: [correcta, incorrecta, incorrecta, incorrecta], e: explicación }
   La PRIMERA opción de "o" es siempre la correcta (el juego las baraja). */
var Q=[
{q:"Para hallar los extremos de f(x, y) sujeta a g(x, y) = c, el método de Lagrange plantea la condición:",o:["∇f = λ∇g junto con g(x, y) = c","∇f = 0 y g(x, y) = 0 por separado","∇g = 0 en todo punto de la curva","f(x, y) = λ·g(x, y) en cada punto"],e:"En un extremo condicionado, los gradientes de f y g son paralelos: ∇f = λ∇g, y además se cumple la restricción g = c."},

{q:"Maximiza f(x, y) = xy sujeta a x + y = 10. ¿Cuál es el valor máximo?",o:["25","10","50","20"],e:"∇f = (y, x) = λ(1, 1) implica x = y. Con x + y = 10 resulta x = y = 5, y f = 25 (con λ = 5)."},

{q:"Minimiza f(x, y) = x² + y² sujeta a x + y = 4. ¿En qué punto ocurre el mínimo?",o:["(2, 2)","(4, 0)","(1, 3)","(0, 4)"],e:"(2x, 2y) = λ(1, 1) implica x = y. Con x + y = 4 resulta (2, 2), y f = 8."},

{q:"Maximiza f(x, y) = x + y sujeta a x² + y² = 2. ¿Cuál es el valor máximo?",o:["2","√2","4","1"],e:"(1, 1) = λ(2x, 2y) implica x = y. Con 2x² = 2 resulta x = y = ±1. El máximo está en (1, 1) y vale 2."},

{q:"Se escribe la función lagrangiana L(x, y, λ) = f(x, y) − λ(g(x, y) − c). ¿Qué se obtiene al igualar a cero todas sus derivadas parciales?",o:["Las ecuaciones ∇f = λ∇g y g = c","Solo la restricción g = c","Solo la ecuación ∇f = 0","El valor del máximo directamente"],e:"∂L/∂x = 0 y ∂L/∂y = 0 reproducen ∇f = λ∇g, y ∂L/∂λ = 0 recupera la restricción g = c."},

{q:"¿Qué área máxima puede tener un rectángulo de perímetro 20?",o:["25","20","50","100"],e:"Maximizar xy con 2x + 2y = 20 lleva a x = y = 5. Es un cuadrado de área 25."},

{q:"Minimiza f(x, y, z) = x² + y² + z² sujeta a x + y + z = 3. ¿Cuál es el mínimo?",o:["3","9","1","√3"],e:"(2x, 2y, 2z) = λ(1, 1, 1) implica x = y = z. Con x + y + z = 3 resulta (1, 1, 1), y f = 3."},

{q:"Maximiza f(x, y) = xy sujeta a x² + y² = 8. ¿Cuál es el valor máximo?",o:["4","8","2","16"],e:"(y, x) = λ(2x, 2y) implica x² = y². Con 2x² = 8 resulta x = y = 2 (o ambos −2), y xy = 4."},

{q:"Maximiza f(x, y) = x + 2y sujeta a x² + y² = 5. ¿Cuál es el valor máximo?",o:["5","√5","10","3"],e:"(1, 2) = λ(2x, 2y) implica y = 2x. Con 5x² = 5 resulta x = 1, y = 2 y f = 1 + 4 = 5."},

{q:"Con x, y > 0, halla el punto crítico de f(x, y) = x²y sujeta a x + y = 3. ¿Cuánto vale f ahí?",o:["4, en el punto (2, 1)","2, en el punto (1, 2)","3, en el punto (1.5, 1.5)","0, en el punto (3, 0)"],e:"(2xy, x²) = λ(1, 1) implica 2xy = x², o sea x = 2y. Con x + y = 3 resulta y = 1, x = 2 y f = 4."},

{q:"En el método de Lagrange, el multiplicador λ del valor óptimo se interpreta como:",o:["La tasa de cambio del valor óptimo de f al variar la constante c de la restricción","El valor máximo de f","La distancia entre el punto óptimo y el origen","El número de restricciones activas"],e:"λ = df*/dc: indica cuánto cambia el valor óptimo de f si se relaja o se endurece un poco la restricción (el precio sombra)."},

{q:"Si f tiene 2 variables y hay 1 restricción, ¿cuántas ecuaciones e incógnitas tiene el sistema de Lagrange?",o:["3 ecuaciones con 3 incógnitas (x, y, λ)","2 ecuaciones con 2 incógnitas","2 ecuaciones con 3 incógnitas","4 ecuaciones con 4 incógnitas"],e:"Son fx = λgx, fy = λgy y g = c: 3 ecuaciones para las incógnitas x, y, λ."}
];

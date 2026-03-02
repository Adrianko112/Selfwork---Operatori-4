//variabili con numero di gatti totale e numero per fila
let gatti = 37;
let gatti_per_fila = 4; 

//calcolo file di gatti, uso math.floor per nuemro intero 
let file_gatti = Math.floor(gatti/gatti_per_fila); 
//calcolo quanti ne restano fuori
let gatti_fuori = gatti % gatti_per_fila
//calcolo quanti gatti mancano per un'altra fila 
let gatti_mancanti = gatti_per_fila-gatti_fuori

//stampo a schermo i risultati

console.log(`ci sono attualmente ${file_gatti} file di gatti, sono rimasti fuori ${gatti_fuori} gatti, mentre servono altri ${gatti_mancanti} gatti per completare la fila  `);



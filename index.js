/******************************************************************************
------------------------------------
!LES OPPGAVETEKSTEN NØYE!
------------------------------------

1.

Bruk en vanlig 'for-løkke' til å iterere gjennom `people`-arrayet og utfør følgende:

- Hvis objektets `name`-verdi er "Otto", skal ingen av endringene nedenfor gjøres 
  på det objektet (hint: bruk `continue`-nøkkelordet).

- Lag en ny nøkkel på hvert person-objekt i arrayet kalt "city" og sett verdien
  til en random by fra `cities`-arrayen.

- Lag en ny nøkkel på hvert person-objekt kalt "title" og sett den til "Mr." for
  menn og "Ms." for kvinner.
	
- Øk alderen med 2.

- Legg til "coding" i begynnelsen av hobby-arrayet i hvert objekt.

**PS**: Bruk kun én løkke for å gjøre alle de ovennevnte stegene.

Bruk `console.log(people)` etter løkken for å sjekke at endringene er riktige.

Bruk løkken din til å regne ut den kombinerte alderen til alle person-objektene 
og lagre det i variabelen `combinedAge`.

Deretter, etter løkken, bruk den kombinerte alderen til å regne ut gjennomsnittsalderen
for alle, og lagre det i variabelen `averageAge`.

Gjør beregningene ETTER at du legger til to år på alderen, og husk, hopp over Otto!

******************************************************************************/

const cities = ["New York", "London", "Paris", "Berlin", "Copenhagen", "Rome"];

const people = [
  {
    name: "Thomas",
    male: true,
    age: 23,
    hobbies: ["cycling", "football", "pool"],
  },
  {
    name: "Susan",
    male: false,
    age: 26,
    hobbies: ["jogging", "travelling", "dancing"],
  },
  {
    name: "Monica",
    male: false,
    age: 21,
    hobbies: ["skateboarding", "guitar", "concerts"],
  },
  {
    name: "Avery",
    male: true,
    age: 28,
    hobbies: ["writing", "games", "memes"],
  },
  {
    name: "Phillip",
    male: true,
    age: 24,
    hobbies: ["boxing", "wrestling", "mma"],
  },
  {
    name: "Otto",
    male: true,
    age: 36,
    hobbies: ["movies", "cinema", "music"],
  },
  {
    name: "Annabelle",
    male: false,
    age: 30,
    hobbies: ["makeup", "fashion", "shopping"],
  },
  {
    name: "Cathy",
    male: false,
    age: 18,
    hobbies: ["design", "drawing", "css"],
  },
];
let combinedAge = 0;

// Skriv koden for oppgave 1 her

let averageAge = 0;
//Itererer gjennom arrayet people, ser etter Otto og går forbi.
for (let i = 0; i < people.length; i++) {
  if (people[i].name === "Otto") {
    continue;
  }
  // Her legger den til en tilfeldig by, gjennom const city, og tildeler den tilfeldige byen til people arrayet.
  const randomCity = cities[Math.floor(Math.random() * cities.length)];
  people[i].city = randomCity;

  // Her legger den til Mr om personen i arrayet dersom mann er sant eller Ms dersom mann er false.
  people[i].title = people[i].male ? "Mr." : "Ms.";

  // Her øker jeg alderen til alle i people arrayet med to år.
  people[i].age += 2;

  // Her legger den til "Coding" som en ekstra hobby i alle personene i arrayet.
  people[i].hobbies.unshift("coding");

  // Her kombinerer den alderen til alle i people arrayet.
  combinedAge += people[i].age;
}
//Her finner den gjennomsnitts alderen basert på samlet alder / antall personer i arrayet, minus 1 (som er Otto).
averageAge = combinedAge / (people.length - 1);

//Her sjekker jeg at endringene faktisk er riktige.
console.log(people);
//Her sjekker jeg hva dtotal summen av alder til alle i people arrayet er.
console.log("Combined Age:", combinedAge);
//Her sjekker jeg gjennomsnittsalderen til alle i people arrayet.
console.log("Average Age:", averageAge);
/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn ett tall som parameter.

Funksjonen skal returnere et array med tilfeldige tall mellom 1 og 6.
Lengden på arrayet bestemmes av tallet som funksjonen mottar som parameter
(tenk på det som antall terninger vi kaster).

Eksempler: 
diceRoller(4) skal returnere noe som: [4, 1, 2, 6]
diceRoller(6) skal returnere noe som: [5, 5, 6, 2, 3, 4]

Legg til en andre parameter i funksjonen som bestemmer hvor mange sider terningen skal ha.
diceRoller(5, 20) skal returnere et array med 5 tilfeldige tall fra 1-20.

******************************************************************************/

// Skriv koden for oppgave 2 her

//Her skal en funskjon som tar inn antall kast som jeg skrver i consol.loggen og antall sider terninger har.
function diceRoller(rolls, sides = 6) {
  const result = [];
  //Her tar jeg inn ett tomt array for å ha noe å sette de endelige tallene fra consol loggen.
  for (let i = 0; i < rolls; i++) {
    const roll = Math.floor(Math.random() * sides) + 1;
    result.push(roll);
  }
  //for at funksjonen skal ta inn tilfeldige tall har jeg benyttet en for let til å sette opp helheten der
  //den sjekker at hvis i = 0, i mindre enn antall rolls så skal den incremente.
  //Inni for let har jeg en const roll, som skal generere tilfeldig tall ved å se på antall sides, og da push et resultat i roll.
  return result;
  //over her retunerer den resultatet i for let.
}
//Her sjekker jeg at den gir meg det funksjonen spør om (3 som er antall kast, 16 som er den rangeringen mellom 0-16 den kan velge tilfeldige tall på.)
console.log(diceRoller(3, 16));

/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn ett array av strings som parameter.

Inne i funksjonen, gjør følgende:

Skriv en løkke som itererer gjennom stringene i arrayet, og gjør følgende:
- Fjern mellomrom fra starten og slutten av hvert ord.
- Gjør alle ordene om til små bokstaver.

Bruk en "for...of"-løkke.

Etter løkken, bruk en metode for å sette sammen arrayet til en enkelt string 
med et enkelt mellomrom mellom ordene (" "), og returner den resulterende stringen.

Eksempel:
[" thIS", "teXt  ", " nEeds ", "to", "BE", "cleANED   ", " Up"]
skal returnere:
"this text needs to be cleaned up"

******************************************************************************/

// Skriv koden for oppgave 3 her
//Jeg lager en funskjon som skal rydde opp setningen tildelt.
function cleanUpText(stringArray) {
  //jeg vil at den skal starte på 0 aka første index.
  let i = 0;
  //Her looper den igjennom arrayet.
  for (let string of stringArray) {
    //Så må jeg putte inn at arrayet mitt skal timmes (ta vekk alt whitespace før og etter stringen) og gjøres om til bare små bokstaver.
    stringArray[i] = string.trim().toLowerCase();
    i++;
  }

  return stringArray.join(" ");
}
//Her sjekker jeg at funksjonen min rydder opp setningen. aka tar vekk alt unødvenige mellomrom med join. Etter consol.log for å sjekke at det virker.
console.log(
  cleanUpText([" thIS", "teXt  ", " nEeds ", "to", "BE", "cleANED   ", " Up"])
);
//Her er mitt eget eksempel på oppgaven
console.log(
  cleanUpText([
    " chRIStmas  ",
    "IS  ",
    "THe ",
    " BesT",
    "tiME ",
    "OF",
    "thE ",
    "YeAR",
  ])
);

/******************************************************************************
4.

Fullfør funksjonen nedenfor for å oppnå følgende:

Returner stringen som mottas i første parameter med følgende endringer:

Hver bokstav i stringen som matcher `charA` (andre parameteret) skal erstattes 
med `charB` (tredje parameteret), og VICE VERSA - det vil si at bokstaver som 
matcher `charA` skal byttes med `charB`, og bokstaver som matcher `charB` skal 
byttes med `charA`.

Eksempler:

doubleSwap("this is a string", "i", "s")
skal returnere "thsi si a itrsng"

doubleSwap("m#ybe #nother #ppro#ch is necess#ry", "#", "a")
skal returnere "maybe another approach is necessary"

doubleSwap("what is the point of this?", "o", "t")
skal returnere "whao is ohe ptino tf ohis?"

******************************************************************************/

function doubleSwap(string, charA, charB) {
  // Skriv koden for oppgave 4 her
  //skriver result over siden vi vil stringen skal stå tom før vi putter inn endringer
  let result = "";
  //bruker en for of for å kunne bytte ut parameterne i funksjonen.
  for (let char of string) {
    if (char === charA) {
      result += charB;
    } else if (char === charB) {
      result += charA;
    } else {
      result += char;
    }
  }
  //Må returnere result etter for of er tilegnet verdier, så vi kan console.log ut noen svar.
  return result;
}

//Her sjekker jeg at funskjonen bytter ut de parameterne jeg har satt i toppen av funksjonen.
console.log(doubleSwap("this is a string", "i", "s"));
console.log(doubleSwap("m#ybe #nother #ppro#ch is necess#ry", "#", "a"));
console.log(doubleSwap("what is the point of this?", "o", "t"));

//Her er mine egne eksempler på oppgaven.
console.log(doubleSwap("Ar# w# making s#cr#t cod#?", "#", "e"));
console.log(
  doubleSwap("This is for you if you like to confuse friends", "i", "cake")
);

/******************************************************************************
5.

EKSTRA UTFORDRING:

(Løsning av denne oppgaven er ikke obligatorisk, kun for de som vil ha en ekstra utfordring)

Lag en funksjon kalt `helloChecker` som tar inn en string som parameter.

Skriv kode som sjekker alle ordene i stringen for å finne ut om noen av dem
matcher ordet for "hei" på noen av disse språkene:

- hello (engelsk)
- ciao (italiensk)
- salut (fransk)
- hallo (tysk)
- hola (spansk)
- czesc (polsk)

Hvis noen av ordene i stringen matcher et av disse, skal funksjonen returnere:
"HELLO oppdaget på (navn på språket)."

Hvis ingen av ordene i strengen matcher, skal funksjonen returnere:
"Ingen HELLO oppdaget."

PS: Sørg for at funksjonen er case-insensitive; både "Hello" og "hello" skal oppdages.

Jeg har lagt til noen testvariabler for å sjekke funksjonen din.

******************************************************************************/

const greetings = [
  "Hello, how are you today?",
  "Diciamo ciao prima di andare!",
  "Salut, ça va bien?",
  "Kannst du mich hören? Hallo!",
  "Hva er regex?",
  "Nos saludamos con un alegre hola.",
  "Ona pomachała i powiedziała cześć z uśmiechem.",
  "Good afternoon gentlemen!",
];

// Skriv koden for oppgave 5 her
//Kan du ta opp denne i timen etter endt time, prøvde lenge med fikk den ikke til å virke.

class Person {
    constructor(name, firstname) {
        this.name = name;
        this.firstname = firstname;
    }
    sayMyName() {
        console.log('my name is: ' + this.firstname + ' ' + this.name);
    }
}



class Player extends Person {

    #container;
    #card;

    constructor(name, firstname, birthDate, biography, image, container = '#cards-raw') {
        super(name, firstname);
        this.birthDate = birthDate;
        this.biography = biography;
        this.image = image;
        this.#container = document.querySelector(container);
    }

    add() {
        const card = document.createElement('div');
        card.classList.add('card');

        const content = document.createElement('div');
        content.classList.add('content');

        const front = document.createElement('div');
        front.classList.add('front');

        const img = document.createElement('img');
        img.src = this.image;
        front.appendChild(img);

        const back = document.createElement('div');
        back.classList.add('back');

        const h2 = document.createElement('h2');
        h2.textContent = this.firstname + ' ' + this.name;

        const dateBirth = document.createElement('h3');
        dateBirth.textContent = this.birthDate;

        const p = document.createElement('p');
        p.textContent = this.biography;

        back.appendChild(h2);
        back.appendChild(dateBirth);
        back.appendChild(p);

        content.appendChild(front);
        content.appendChild(back);
        card.appendChild(content);
        // La dénomination du conteneur ciblé est faite ici. 
        this.#container.appendChild(card);
        this.#card = card;
    }

    remove() {
        this.#card.remove();
    }

}

// Charger le json
const url = 'public/joueurs.json';
async function loadJSON(url) {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

// Match le json avec la classe 
loadJSON(url)
    .then(data => {
        // Crée une nouvelle instance de la classe joueur au moment du chargemetn de la donnée async
        data.players.forEach(p => {
            const playerJson = new Player(p.name, p.firstname, p.birthDate, p.biography, p.image, '#cards-json');
            playerJson.add()
        })
    })
    .catch(error => {
        console.error('Erreur lors du chargement du JSON :', error);
    });



// Charger le xml 
const playersXML = new XMLHttpRequest();
playersXML.open("GET", "public/joueurs.xml", true);
playersXML.setRequestHeader("Content-Type", "text/xml");
playersXML.onreadystatechange = function (oEvent) {
    if (playersXML.readyState === 4) {
        if (playersXML.status === 200) {
            var xmlDoc = playersXML.responseXML;
            var players = xmlDoc.getElementsByTagName("player");

            Array.from(players).forEach(p => {
                const playerXml = new Player(
                    p.getElementsByTagName("name")[0].textContent,
                    p.getElementsByTagName("firstname")[0].textContent,
                    p.getElementsByTagName("birthDate")[0].textContent,
                    p.getElementsByTagName("biography")[0].textContent,
                    p.getElementsByTagName("image")[0].textContent,
                    '#cards-xml'
                );
                playerXml.add();
            });

        }
    }
};
playersXML.send();
console.log("DonneeXML", playersXML)



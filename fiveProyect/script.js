const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const creatureName = document.getElementById('creature-name');
const creatureId = document.getElementById('creature-id');
const weight = document.getElementById('weight');
const height = document.getElementById('height');
const types = document.getElementById('types');
const hp = document.getElementById('hp');
const attack = document.getElementById('attack');
const defense = document.getElementById('defense');
const specialAttack = document.getElementById('special-attack');
const specialDefense = document.getElementById('special-defense');
const speed = document.getElementById('speed');
const spriteContainer = document.getElementById('sprite-container');

const getCreature = async () => {
  try {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
      alert("Please enter a name or ID");
      return;
    }

    const res = await fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${query}`);
    const data = await res.json();

    creatureName.textContent = data.name.toUpperCase();
    creatureId.textContent = `#${data.id}`;
    weight.textContent = `Weight: ${data.weight}`;
    height.textContent = `Height: ${data.height}`;
    
    const imgSrc = data.image || (data.sprites && data.sprites.front_default);
    if (imgSrc) {
        spriteContainer.innerHTML = `<img id="sprite" src="${imgSrc}" alt="${data.name}">`;
    }

    types.innerHTML = data.types
      .map(item => {
        let typeName = (typeof item === 'string') ? item : item.name || item.type.name;
        return `<span class="type ${typeName.toLowerCase()}">${typeName.toUpperCase()}</span>`;
      })
      .join('');

    if (data.stats) {
        hp.textContent = getStat(data.stats, 'hp');
        attack.textContent = getStat(data.stats, 'attack');
        defense.textContent = getStat(data.stats, 'defense');
        specialAttack.textContent = getStat(data.stats, 'special-attack');
        specialDefense.textContent = getStat(data.stats, 'special-defense');
        speed.textContent = getStat(data.stats, 'speed');
    }

  } catch (err) {
    resetDisplay();
    alert('Creature not found');
    console.error(err);
  }
};

const getStat = (statsArray, statName) => {
    if (!statsArray) return 0;
    const stat = statsArray.find(s => s.name === statName);
    if (!stat) return 0;
    
    return stat.value !== undefined ? stat.value : stat.base_stat;
};

const resetDisplay = () => {
  creatureName.textContent = '';
  creatureId.textContent = '';
  weight.textContent = '';
  height.textContent = '';
  types.innerHTML = '';
  hp.textContent = '';
  attack.textContent = '';
  defense.textContent = '';
  specialAttack.textContent = '';
  specialDefense.textContent = '';
  speed.textContent = '';
  spriteContainer.innerHTML = '';
};

searchButton.addEventListener('click', getCreature);
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    getCreature();
  }
});
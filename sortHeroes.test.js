const sortHeroesByHealth = require('./sortHeroes');

describe('sortHeroesByHealth', () => {
  test('должна отсортировать героев по убыванию здоровья', () => {
    const heroes = [
      {name: 'мечник', health: 10},
      {name: 'маг', health: 100},
      {name: 'лучник', health: 80},
    ];

    const sortedHeroes = [
      {name: 'маг', health: 100},
      {name: 'лучник', health: 80},
      {name: 'мечник', health: 10},
    ];

    expect(sortHeroesByHealth(heroes)).toEqual(sortedHeroes);
  });

  test('должна оставить массив без изменений, если он уже отсортирован', () => {
    const heroes = [
      {name: 'маг', health: 100},
      {name: 'лучник', health: 80},
      {name: 'мечник', health: 10},
    ];

    expect(sortHeroesByHealth(heroes)).toEqual(heroes);
  });

  test('должна корректно отсортировать при одинаковом здоровье', () => {
    const heroes = [
      {name: 'герой1', health: 50},
      {name: 'герой2', health: 50},
      {name: 'герой3', health: 20},
    ];

    const sortedHeroes = [
      {name: 'герой1', health: 50},
      {name: 'герой2', health: 50},
      {name: 'герой3', health: 20},
    ];

    expect(sortHeroesByHealth(heroes)).toEqual(sortedHeroes);
  });

  test('при пустом массиве возвращает пустой массив', () => {
    expect(sortHeroesByHealth([])).toEqual([]);
  });
});
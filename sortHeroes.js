/**
 * Функция сортирует массив героев по уровню здоровья от самых здоровых к менее здоровым.
 * @param {Array} heroes - массив объектов {name, health}
 * @returns {Array} - отсортированный массив
 */
function sortHeroesByHealth(heroes) {
  // Используем Array.prototype.slice() для копирования массива и preserve исходный
  return heroes.slice().sort((a, b) => b.health - a.health);
}

module.exports = sortHeroesByHealth;
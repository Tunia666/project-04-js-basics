const studentName = 'Ваше имя'; 
const courseName = 'Основы веб-разработки';
let completedTasks = 8;
const totalTasks = 10;
const hoursSpent = 12; 
const remainingTasks = totalTasks - completedTasks;
const progress = Math.round((completedTasks / totalTasks) * 100);
const avgHoursPerTask = completedTasks > 0 
  ? (hoursSpent / completedTasks).toFixed(1) 
  : 0;
console.log(`Студент: ${studentName}`);
console.log(`Курс: ${courseName}`);
console.log(`Осталось заданий: ${remainingTasks}`);
console.log(`Прогресс: ${progress}%`);
console.log(`Среднее время на одно задание: ${avgHoursPerTask} ч.`);
if (completedTasks === totalTasks) {
  console.log('Спринт завершён');
} else {
  console.log('Продолжайте работу');
  
  if (progress >= 80) {
    console.log('Финиш близко');
  }
}

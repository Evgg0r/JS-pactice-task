let task = ""
let completedTaskCount = 0

const showTask = () => {
    task.trim() !== "" ? console.log(`Текущая задача ${task}`) : console.log("Задача отсутствует");
}

const setTask = function (taskDescription) {
    if (typeof taskDescription !== "string") {
        console.log("Неверный формат, должен быть текст");
        return;
    } else if (taskDescription.trim() === "") {
        console.log("Ошибка, указаны одни пробелы");
        return;
    } else {
        task = taskDescription
        console.log(`Задача ${taskDescription} успешно добавлена`)
    }
}

function completeTask() {
    if (task.trim() === "") {
        console.log("Задачи нет, ошибка завершения")
    } else {
        task = ""
        ++completedTaskCount
        console.log(`Задача выполнена, всего выполненных задач ${completedTaskCount}`)
    }
}

function deleteTask() {
    if (task.trim() === "") {
        console.log("Задачи нет, ошибка удаления")
    } else {
        task = ""
        console.log(`Задача удалена`)
    }
}
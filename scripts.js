
const button = document.querySelector('.add-task')
const input = document.querySelector('.task')
const tasklistcontainer = document.querySelector('.task-list')

let tasklist = []



function adicionarnovatarefa() {
    tasklist.push(input.value)
    mostrartarefas()
    
}



function mostrartarefas() {

    let novatarefa = ''

    tasklist.forEach((task) => {

        novatarefa = novatarefa + `
        
           <li class="task">
                <img src="./checked.png" alt="checked">
                <p>${task}</p>
                <img src="./trash.png" alt="trash">
            </li>
        
        
        
        `


    })


    tasklistcontainer.innerHTML = novatarefa

//            <li class="task">
//                <img src="./checked.png" alt="checked">
//                <p>Estudar</p>
//                <img src="./trash.png" alt="trash">
//            </li>
}


button.addEventListener('click', adicionarnovatarefa)
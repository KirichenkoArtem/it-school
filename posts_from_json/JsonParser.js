( async () => {
    const posts = JSON.parse(await (await fetch("https://jsonplaceholder.typicode.com/posts")).text())
    // userId, id, title, body 
    const users = JSON.parse(await (await fetch("https://jsonplaceholder.typicode.com/users")).text())
    // id, name, username, email, website

    var postsContainer = document.querySelector(".posts-container")

    for( const post of posts ){
        var owner = post["userId"]
        var title = post["title"].charAt(0).toUpperCase()+post["title"].slice(1)
        var body = post["body"]

        var user = users.find((user) => {return user.id === owner})
        var userName = user == undefined ? "—" : user["name"]
        var userWebsite = user == undefined ? "—" : user["website"]

        var card = document.createElement("div")
        card.className = "post"
        card.innerHTML = `
        <p class="post-title">${title}</p>
        <p class="post-body">${body}</p>
        <p class="post-owner">${userName+"\n"+userWebsite}</p>
        `
        postsContainer.appendChild(card)
    }





    // Граф взял как на примере
    graph = {
        5: [2, 6],
        2: [1, 3],
        1: [],
        3: [4],
        4: [],
        6: [7],
        7: []
    }
    // Задание на поиск в глубину 
    console.log("Поиск в глубину")
    var findNode = 7
    var startNode = 5
    var visited = []

    var finded = checkNode(startNode)
    if ( finded != null )
        console.log("Нашли! — "+finded)
    else
        console.log("Такого нет(")
    console.log(visited)

    function checkNode(nodeName){
        if (nodeName == findNode){
            visited.push(nodeName)
            return findNode
        } else {
            visited.push(nodeName)
            var node = graph[nodeName]
            for (var i = 0; i<node.length; i++){

                if (visited.includes(node.at(i))) continue
                var check = checkNode(node.at(i))
                if ( check != null ) {
                    return check
                }
            }
        }
    }


    // Задание на поиск в ширину 
    console.log("Поиск в ширину")
    var visited2 = []
    var findNode2 = 4
    var startNode2 = 5
    var ochered = [startNode2]
    
    while (true){
        if (ochered.length == 0){
            console.log("Такого нет(")
            break
        }
        var currentNode = ochered.at(0)
        ochered.shift()
        if (visited2.includes(currentNode)){
            continue
        }
        visited2.push(currentNode)
        if (currentNode == findNode2){
            console.log("Нашли! — "+currentNode)
            break
        }
        for(i in graph[currentNode]){
            ochered.push(graph[currentNode].at(i))
        }
    }
    console.log(visited2)





})()
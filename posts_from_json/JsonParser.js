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
})()
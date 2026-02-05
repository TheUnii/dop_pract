const apiUrl = 'https://api.github.com/users/'

function getUserName(){
    let title = document.querySelector('input[type="text"]').value;
    fetch(`${apiUrl}${title}`)
        .then((response) => {
            console.log(response);
            return response.json();
        })
        .then((data) => {
            renderGitInf(data);
        })
    }

function renderGitInf(git_inf){
    document.querySelector('.desc').innerHTML=`
            <img class = "ava" src="${git_inf.avatar_url}" alt="">
            <table>
                <tr>
                    <td>Имя:</td>
                    <td>${git_inf.name}</td>
                </tr>
                <tr>
                    <td>Логин:</td>
                    <td>${git_inf.login}</td>
                </tr>
                <tr>
                    <td>Био:</td>
                    <td>${git_inf.bio}</td>
                </tr>
                <tr>
                    <td>Количество репозиториев:</td>
                    <td>${git_inf.public_repos}</td>
                </tr>
                <tr>
                    <td>Количество подписчиков:</td>
                    <td>${git_inf.followers}</td>
                </tr>
                <tr>
                    <td>Ссылка на профиль GitHub: </td>
                    <td>${git_inf.html_url}</td>
                </tr>
            </table>`;
}

document.querySelector('button').onclick = getUserName;
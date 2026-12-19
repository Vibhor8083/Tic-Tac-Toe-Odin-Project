function check(id, turn) {
    let row = Number(id[0]), col = Number(id[1])
    current[row][col] = turn;
    let flag = true;
    for (let i = 0; i < 3; i++) {
        if (current[i][col] != turn) {
            flag = false;
        }
    }
    if (flag) return flag;
    flag = true;
    for (let i = 0; i < 3; i++) {
        if (current[row][i] != turn) {
            flag = false;
        }
    }
    if (flag) return flag;
    flag = true;
    if (row == col) {
        for (let i = 0; i < 3; i++) {
            if (current[i][i] != turn) {
                flag = false;
                break;
            }
        }
        if (flag) return flag;
    }
    if (row + col == 2) {
        flag = true;
        for (let i = 0; i < 3; i++) {
            if (current[i][2 - i] != turn) {
                flag = false;
                break;
            }
        }
        return flag;
    }
    return false;
}
let current = [[-1, -1, -1], [-1, -1, -1], [-1, -1, -1]];
const btn = document.querySelector("#button")
const h3 = document.querySelector("h3")
let start = 0;
let cnt = 0;
const player1 = document.querySelector("#first")
const player2 = document.querySelector("#second")
let first = ""
let second = ""
let arr = [1, 2]
const grid = document.querySelectorAll(".box")
let turn = 'X';
btn.addEventListener("click", (event) => {
    event.preventDefault();
    first = player1.value;
    second = player2.value;
    arr = [first, second]
    cnt = 0;
    turn = 'X';
    current = [[-1, -1, -1], [-1, -1, -1], [-1, -1, -1]];
    grid.forEach((cell) => {
        cell.textContent = "";
        cell.style.color = "";
    });
    start = 1;
    h3.textContent = `${first}'s turn(X)`;
    btn.textContent = "Restart"
})
for (let i = 0; i < grid.length; i++) {
    grid[i].addEventListener("click", () => {
        if (start == 1) {
            const id = grid[i].id;
            if (grid[i].textContent == "") {
                grid[i].textContent = turn
                if(turn == 'O'){
                    grid[i].style.color="Blue"
                }
                else{
                    grid[i].style.color="Red"
                }
                cnt++;
                if (check(id, turn)) {
                    h3.textContent = `${arr[(cnt - 1) % 2]} wins`
                    start = 0
                }
                else if (cnt == 9) {
                    h3.textContent = "Game Tied"
                    start = 0;
                }
                else{
                    let v = 'X';
                    if(cnt%2) v = 'O'
                    h3.textContent = `${arr[cnt%2]}'s turn(${v})`
                }
                if (turn == "X") turn = "O";
                else turn = "X";
            }
        }
    })
}


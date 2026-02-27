 const N = 10; // n is board size
let board, turn, p1Win = 0, p2Win = 0;

function init() {
  board = Array.from({ length: N }, () => Array(N).fill(0));
  turn = 1;
  updateStatus();
  const table = document.getElementById('board');
  table.innerHTML = '';
  for (let r = 0; r < N; r++) {
    const tr = table.insertRow();
    for (let c = 0; c < N; c++) {
      const td = tr.insertCell();
      td.onclick = () => play(r, c, td);
    }
  }
}

function play(r, c, td) {
  if (board[r][c]) return;
  board[r][c] = turn;
  td.textContent = turn === 1 ? '⚫' : '⚪';
  if (checkWin(r, c)) {
    if (turn === 1) { p1Win++; document.getElementById('score').textContent = p1Win; }
    else            { p2Win++; document.getElementById('p2score').textContent = p2Win; }
    alert('Player ' + turn + ' wins!');
    init();
    return;
  }
  turn = turn === 1 ? 2 : 1;
  updateStatus();
}

function updateStatus() {
  const el = document.getElementById('info');
  if (el) el.textContent = 'Player ' + turn + "'s turn (" + (turn === 1 ? '⚫' : '⚪') + ')';
}

function checkWin(r, c) {
  const p = board[r][c];
  return [[0,1],[1,0],[1,1],[1,-1]].some(([dr,dc]) => {
    let n = 1;
    for (let d=1;d<5;d++){const nr=r+dr*d,nc=c+dc*d;if(nr<0||nr>=N||nc<0||nc>=N||board[nr][nc]!==p)break;n++;}
    for (let d=1;d<5;d++){const nr=r-dr*d,nc=c-dc*d;if(nr<0||nr>=N||nc<0||nc>=N||board[nr][nc]!==p)break;n++;}
    return n >= 5;
  });
}

init();

// Show rules modal when ? is clicked
function showRules() {
  document.getElementById('rule').classList.add('show');
}

// Hide rules modal when Got it! or overlay is clicked
function hideRules() {
  document.getElementById('rule').classList.remove('show');
}
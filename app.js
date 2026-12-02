const games=[
['snake','🐍','Neon Snake','Arcade','Eat energy dots and avoid your tail.'],
['2048','🔢','2048 Merge','Puzzle','Combine matching tiles to reach 2048.'],
['memory','🧠','Memory Match','Puzzle','Flip cards and find every matching pair.'],
['pong','🏓','Pixel Pong','Arcade','Keep the ball in play and outscore the CPU.'],
['tictactoe','❎','Tic Tac Toe','Puzzle','A strategy duel against the computer.'],
['reaction','⚡','Reaction Test','Reflex','Wait for green, then tap as fast as you can.'],
['breaker','🧱','Brick Breaker','Arcade','Bounce the ball and clear every brick.'],
['runner','🏃','Neon Runner','Reflex','Jump over obstacles and chase a high score.'],
['color','🎨','Color Circuit','Reflex','Choose the matching color before time runs out.'],
['tap','👆','Tap Tempest','Reflex','Hit as many targets as possible in 20 seconds.'],
['goal','⚽','Goal Rush','Sports','Take five shots and beat the goalkeeper.'],
['stack','🗼','Stack Reactor','Arcade','Drop moving blocks and build a tower.']];
const grid=document.querySelector('#grid');
function render(){let q=document.querySelector('#search').value.toLowerCase(),cat=document.querySelector('.filters .active').dataset.cat;let a=games.filter(g=>(cat==='All'||g[3]===cat)&&(g[2]+' '+g[4]).toLowerCase().includes(q));grid.innerHTML=a.map(g=>`<article class="game"><div class="emoji">${g[1]}</div><h3>${g[2]}</h3><p>${g[4]}</p><div class="bottom"><span class="tag">${g[3]}</span><a class="play" href="games/${g[0]}.html">Play now ↗</a></div></article>`).join('');document.querySelector('#empty').hidden=!!a.length}
render();document.querySelector('#search').addEventListener('input',render);document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelector('.filters .active').classList.remove('active');b.classList.add('active');render()});document.querySelector('#year').textContent=new Date().getFullYear();

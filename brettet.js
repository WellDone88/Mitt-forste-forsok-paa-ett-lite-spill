const gridSize = 10;
const gridElement = document.getElementById('grid');
let playerPos = {x: 1, y: 1};

let grid = [];
for( y = 0; y < gridSize; y++){
    let row = [];
    for(let x = 0; x < gridSize; x++) {
    if(x === 0 || y === 0 || x === gridSize - 1 || y === gridSize - 1){
        row.push('wall');
    }
    else {
        row.push('empty');
        }
    }

    grid.push(row)


}


function drawGrid(){
    gridElement.innerHTML ='';
    for(let y = 0; y < gridSize; y++){
        for(let x = 0; x < gridSize; x++){
            const cell = document.createElement('div');
            cell.classList.add('cell'); 

            if(grid[y][x] === 'wall') 
                {cell.classList.add('wall'); }
            if(playerPos.x === x && playerPos.y ===y){
                cell.classList.add('player')
         }
          gridElement.appendChild(cell)      
        }

        
    }
    

}
drawGrid()


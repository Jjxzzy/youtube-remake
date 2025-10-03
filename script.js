function moveLeft(e){
    let d = document.getElementById('sliding-div')
    style = getComputedStyle(d);
    matrix = new DOMMatrix(style.transform)
    const newX = Math.min(0,matrix.m41+200);
    const newY = matrix.m42
    d.style.transform = `translate(${newX}px, ${newY}px)`
}

function moveRight(){
    let d = document.getElementById('sliding-div')
    style = getComputedStyle(d);
    matrix = new DOMMatrix(style.transform)
    const newX = Math.max(matrix.m41-200, -550);
    const newY = matrix.m42
    d.style.transform = `translate(${newX}px, ${newY}px)`
}
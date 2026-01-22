var arrMapTimes= []
var arrMapSize=[];


                                   
let mycanvas = document.getElementById("mycanvas");
let iwidth = 600;
let iheight = 600;
let iblockSize = 20;
let RandomDensity = 0.3;
mycanvas.style.width = iwidth + "px";
mycanvas.style.height = iheight + "px";
let bFinished = false;
var endBlock = []
var startBlock = []
var EdgePaths = []
var WeightedEdgeMatrix = []
var arrvertices = []
let StartTime = 0;
let EndTime = 0;
let r = 145;
let b = 255;
let g = 0;
let colorIndirect = "rgb(" + r + "," + g + "," + b + ")";
let colorShortPath = "rgb(" + (255 - r) + "," + (255 - g) + "," + (255 - b) + ")";
let colorStart = "blue";
let colorEnd = "red";
let colorPaths = "gray";
let ctx = mycanvas.getContext("2d");
let varView = "Show";
let myInterval = 0;
let arrVertexes = []
let icount = 0;
let LoopContinue = true;
let thisX = 0;
var arrDiscovered = [];
var arrDone = [];
var startpos =0;
var arrmaze = [];
var arrwalls = [];
var arrwallsToPickFrom = [];
let GoBack = 1;
let Reset = false;
let arradjacentTiles = [];
/*arrmaze[0] = arrVertexes[startpos];

arrwalls = SetWalls(arrmaze);*/
function CreateBackground(){
    arrmaze = [];
    arrwalls = [];
    arrwallsToPickFrom = [];
    endBlock = []
    startBlock = []
    arrDiscovered = [];
    arrDone = [];
    bFinished = false;
    icount = 0;
    EdgePaths = []
    WeightedEdgeMatrix = []
    arrvertices = []
    arrDiscovered = [];
    arrDone = [];
    arrVertexes = [];
    arrmaze=[];
    arradjacentTiles = [];
    ctx.fillStyle = "gray";
    ctx.fillRect(0, 0, iwidth + 3, iwidth + 3);

    for (let i = 3; i < iwidth; i += iblockSize) {
        for (let j = 3; j < iheight; j += iblockSize) {
            arrVertexes[icount] = [i, j]
            ctx.fillStyle = "black";
            ctx.fillRect(arrVertexes[icount][0] + 1, arrVertexes[icount][1] + 1, iblockSize - 2, iblockSize - 2);
            icount++;
        }
    }
    startpos = Math.round(Math.random() * arrVertexes.length);
    //console.log(arrVertexes)
   // arrmaze[0] = arrVertexes[startpos];
   // arrwalls = SetWalls(arrmaze);
}
//CreateBackground();
function ChangeView() {
    if (varView == "Show") {
        varView = "Hide";
    } else { varView = "Show"; }
    console.log(varView)
}
///////////main path algorythm
function RandomMazeBlock(arrayinpt) {
    return Math.floor(Math.random() * arrayinpt.length);
}

function SetWallsToPickFrom(arrwallsuse, arrmazeuse) { //slow
    //use web worker to split this up
    let WallsToPickFrom = [];
    for (let x in arrwallsuse) {
        let thiswallblock = arrwallsuse[x];
        if ((thiswallblock[0] < iblockSize) || (thiswallblock[1] < iblockSize) ||
            (thiswallblock[0] > iwidth - iblockSize - 1 || thiswallblock[1] > iheight - iblockSize - 1)) {
            continue;
        } else {
            let iAdjacentPassages = 0;
            for (let xy in arrmazeuse) {

                if ((thiswallblock != undefined) && (arrmazeuse[xy] != undefined)) {
                    if ((thiswallblock[0] == arrmazeuse[xy][0]) && (thiswallblock[1] == arrmazeuse[xy][1])) {} else {

                        if ((thiswallblock[0] - iblockSize == arrmazeuse[xy][0]) && (thiswallblock[1] == arrmazeuse[xy][1])) {
                            iAdjacentPassages++;

                        }
                        if ((thiswallblock[0] + iblockSize == arrmazeuse[xy][0]) && (thiswallblock[1] == arrmazeuse[xy][1])) {
                            iAdjacentPassages++;

                        }
                        if ((thiswallblock[0] == arrmazeuse[xy][0]) && (thiswallblock[1] - iblockSize == arrmazeuse[xy][1])) {
                            iAdjacentPassages++;

                        }
                        if ((thiswallblock[0] == arrmazeuse[xy][0]) && (thiswallblock[1] + iblockSize == arrmazeuse[xy][1])) {
                            iAdjacentPassages++;

                        }
                    }
                    if (iAdjacentPassages > 1) {
                        break;
                    }
                }



            }
            if (1 == iAdjacentPassages) {
                WallsToPickFrom.push(thiswallblock);

            }
        }
    }
    //console.log(WallsToPickFrom)
    //arrwallsPickFrom = SetWallsToPickFrom(arrwalls, arrmaze);
    /*if (WallsToPickFrom.length == 0) {
        bFinished = true;
    }*/
    return WallsToPickFrom;
}

function NewRandomMazeBlock(arrVertexesuse, arrwallsPickFrom, arrmaze) {
    let NewMazeBlock = [];

    let btrue = false;
    // let iredundantrepetitions = 0;
    if (arrwallsPickFrom.length != 0) {
        while (btrue == false) {
            //iredundantrepetitions++;
            let thiswallblock = arrwallsPickFrom[RandomMazeBlock(arrwallsPickFrom)];
            // let thiswall = arrnewchoices[RandomMazeBlock(arrnewchoices)];
            let arrMazeNextToChoseWwall = [];
            if ((thiswallblock[0] < iblockSize) || (thiswallblock[1] < iblockSize) ||
                (thiswallblock[0] > iwidth - iblockSize) || (thiswallblock[1] > iheight - iblockSize)) {
                thiswallblock = arrwallsPickFrom[RandomMazeBlock(arrwallsPickFrom)];
            } else {

                for (let xy in arrmaze) { //check the wall to see if it is a wall of more than 1 passage
                    let iAdjacentPassages = 0;

                    if ((thiswallblock[0] - iblockSize == arrmaze[xy][0]) && (thiswallblock[1] == arrmaze[xy][1])) {
                        iAdjacentPassages++;
                        arrMazeNextToChoseWwall.push(arrmaze[xy]);
                    }
                    if ((thiswallblock[0] + iblockSize == arrmaze[xy][0]) && (thiswallblock[1] == arrmaze[xy][1])) {
                        iAdjacentPassages++;
                        arrMazeNextToChoseWwall.push(arrmaze[xy]);
                    }
                    if ((thiswallblock[0] == arrmaze[xy][0]) && (thiswallblock[1] - iblockSize == arrmaze[xy][1])) {
                        iAdjacentPassages++;
                        arrMazeNextToChoseWwall.push(arrmaze[xy]);
                    }
                    if ((thiswallblock[0] == arrmaze[xy][0]) && (thiswallblock[1] + iblockSize == arrmaze[xy][1])) {
                        iAdjacentPassages++;
                        arrMazeNextToChoseWwall.push(arrmaze[xy]);
                    }
                }


            }
            if (1 == arrMazeNextToChoseWwall.length) {

                NewMazeBlock[0] = thiswallblock[0];
                NewMazeBlock[1] = thiswallblock[1];
                btrue = true;
                return NewMazeBlock;
            }
        }
    }
    //console.log("dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd");
    /*arrwallsPickFrom = SetWallsToPickFrom(arrwalls, arrmaze);
    if (arrwallsPickFrom.length == 0) {
        bFinished = true;
    }*/



}



function SetWalls(arrmazeuse) { //slow
    let arrwallsreturn = []


    for (let xy in arrmazeuse) {
        let thisblock = arrmazeuse[xy];
        if (thisblock != undefined) {
            let block1 = [thisblock[0] - iblockSize, thisblock[1]];
            let block2 = [thisblock[0] + iblockSize, thisblock[1]];
            let block3 = [thisblock[0], thisblock[1] - iblockSize];
            let block4 = [thisblock[0], thisblock[1] + iblockSize];
            let ibreak1 = false;
            let ibreak2 = false;
            let ibreak4 = false;
            let ibreak3 = false;
            for (x in arrmazeuse) {
                if (arrmazeuse[x] != undefined) {
                    if ((block1[0] == arrmazeuse[x][0]) && (block1[1] == arrmazeuse[x][1]) && (ibreak1 == false)) {
                        ibreak1 = true;
                    }
                    if ((block2[0] == arrmazeuse[x][0]) && (block2[1] == arrmazeuse[x][1]) && (ibreak2 == false)) {
                        ibreak2 = true;
                    }
                    if ((block3[0] == arrmazeuse[x][0]) && (block3[1] == arrmazeuse[x][1]) && (ibreak3 == false)) {
                        ibreak3 = true;
                    }
                    if ((block4[0] == arrmazeuse[x][0]) && (block4[1] == arrmazeuse[x][1]) && (ibreak4 == false)) {
                        ibreak4 = true;
                    }
                }
            }
            if (ibreak1 == false) {
                arrwallsreturn.push(block1);
            }
            if (ibreak2 == false) {
                arrwallsreturn.push(block2);
            }
            if (ibreak3 == false) {
                arrwallsreturn.push(block3);
            }
            if (ibreak4 == false) {
                arrwallsreturn.push(block4);
            }
        }
    }



    return arrwallsreturn;
}

function ConfirmChange(){
    let inputThis= document.getElementById("numinput");
    let newSize =  inputThis.value;
    //console.log(newSize);
    let millSecT =Math.round(147.0614 + (138594400000 - 147.0614)/(1 + Math.pow((Number(newSize)/1.464341),6.782534)))
    //console.log(millSecT)
    let SecT=0;
    let MinT=0;
    let HrsT=0;
    while(millSecT>=1000){

        if (millSecT>=1000){
            millSecT-=1000;
            SecT++;

        }
        while(SecT>=60){
            if (SecT>=60){
                SecT-=60;
                MinT++;        
            }
            while(MinT>=60){
                if (MinT>=60){
                    MinT-=60;
                    HrsT++;        
                }
            }
        }
    }
    console.log(HrsT+":"+MinT+":"+SecT+":"+millSecT);
    document.getElementById("output").innerHTML = (HrsT+":"+MinT+":"+SecT+":"+millSecT);
    iblockSize= Number(newSize);
}

function RandomMazeGeneration() {
   CreateBackground();
    let d = new Date();
    StartTime = d;
    for (let x in arrVertexes) {
        if (Math.random() > RandomDensity) {
            arrmaze.push(arrVertexes[x]);

        }
    }
    let newmaze = []
    for (let x in arrmaze) {
        let Bpush = true;
        if (arrmaze[x] != undefined) {
            for (let xy in arrmaze) {
                if (x != xy) {
                    if (arrmaze[xy] != undefined) {
                        if (JSON.stringify(arrmaze[x]) == JSON.stringify(arrmaze[xy])) {
                            Bpush = false;
                        }
                    }
                }
            }
            if (Bpush) { newmaze.push(arrmaze[x]); }
        }
    }
    arrmaze = newmaze;
    //.log(arrmaze)
    arrwalls = SetWalls(arrmaze);
    ShowPaths();
    PrepMazedata();
    TimeDiff();
}

function TimeDiff() {
    d = new Date();
    EndTime = d;
    let millSecT = EndTime.getTime() - StartTime.getTime();
    let SecT=0;
    let MinT=0;
    let HrsT=0;
    while(millSecT>=1000){

        if (millSecT>=1000){
            millSecT-=1000;
            SecT++;

        }
        while(SecT>=60){
            if (SecT>=60){
                SecT-=60;
                MinT++;        
            }
            while(MinT>=60){
                if (MinT>=60){
                    MinT-=60;
                    HrsT++;        
                }
            }
        }
    }
    console.log(HrsT+":"+MinT+":"+SecT+":"+millSecT);
    document.getElementById("output").innerHTML = (HrsT+":"+MinT+":"+SecT+":"+millSecT);

}
function allGeneration(){
    
    thisMod=(iwidth/6)+1;
    arrMapTimes=[];
    arrMapSize=[];
    while ( thisMod>=15 ){
        thisMod=thisMod-1;
        if (iwidth%thisMod==0){
            let Ad = new Date();
            let allGenTime = Ad;
            iblockSize=thisMod;
            CreateBackground();
            PrimMazeGeneration();
    
            allGend = new Date();
            let allGenEndTime =  allGend;
            let  allGenmillSecT = allGenEndTime.getTime() - allGenTime.getTime();
            arrMapTimes.push(allGenmillSecT);
            arrMapSize.push(iblockSize)
        }
   

    }
    
    console.log(arrMapTimes,arrMapSize);
    localStorage.setItem("arrMapTimes",arrMapTimes);
    localStorage.setItem("arrMapSize",arrMapSize)
}
function PrimMazeGeneration() {
    CreateBackground();
    let d = new Date();
    StartTime = d;
    console.log("Start")
        /*
    1 Start with a grid full of walls.
    2 Pick a cell, mark it as part of the maze. Add the walls of the cell to the wall list.
    3 While there are walls in the list:
        1 Pick a random wall from the list. If only one of the cells that the wall divides is visited, then:
            1 Make the wall a passage and mark the unvisited cell as part of the maze.
            2 Add the neighboring walls of the cell to the wall list.
        2 Remove the wall from the list.
*/
    arrmaze=[];
    arrmaze[0] = arrVertexes[startpos];
    arrwalls = SetWalls(arrmaze);
    arrwallsToPickFrom = SetWallsToPickFrom(arrwalls, arrmaze);
    //console.log(" :" + (iwidth / iblockSize * iheight / iblockSize))

    while (!bFinished) {
        arrwallsToPickFrom = SetWallsToPickFrom(arrwalls, arrmaze);
        let thisNewMazeBlock = NewRandomMazeBlock(arrVertexes, arrwallsToPickFrom, arrmaze);
        if (thisNewMazeBlock != undefined) {
            arrmaze.push(thisNewMazeBlock);
        }
        arrwalls = SetWalls(arrmaze);
        if (arrwallsToPickFrom.length == 0) {
            bFinished = true;
        }
    }
   // console.log(arrmaze)
    let newmaze = []
    for (let x in arrmaze) {
        let Bpush = true;
        if (arrmaze[x] != undefined) {
            for (let xy in arrmaze) {
                if (x != xy) {
                    if (arrmaze[xy] != undefined) {
                        if (JSON.stringify(arrmaze[x]) == JSON.stringify(arrmaze[xy])) {
                            Bpush = false;
                        }
                    }
                }
            }
            if (Bpush) { newmaze.push(arrmaze[x]); }
        }
    }
    arrmaze = newmaze;
    
    ShowPaths();
    console.log("generatingmaze done!");
    
    PrepMazedata();
    console.log("done!")
    console.log(EdgePaths);
    console.log(WeightedEdgeMatrix);
    TimeDiff();

}


function ShowWalls() {
    arrwalls = SetWalls(arrmaze);
    for (let x in arrwalls) {
        ctx.fillStyle = "white";
        ctx.fillRect(arrwalls[x][0], arrwalls[x][1], iblockSize, iblockSize);
    }
}

function ShowPaths() {
    for (let x in arrmaze) {
        if (arrmaze[x] != undefined) {
            ctx.fillStyle = colorPaths;

            ctx.fillRect(arrmaze[x][0], arrmaze[x][1], iblockSize, iblockSize);
            /*ctx.fillStyle = "rgba(" + 256 +
                ", " + 256 +
                "," + 256 + ", 1)";;
            ctx.font = "10px Arial";
            ctx.fillText(x, arrmaze[x][0] + 2, arrmaze[x][1] + 9);*/
        }
    }
}

function ShowWallsAvaliabe() {
    for (let x in arrwallsToPickFrom) {
        ctx.fillStyle = colorEnd;
        ctx.fillRect(arrwallsToPickFrom[x][0], arrwallsToPickFrom[x][1], iblockSize, iblockSize);
    }
}


function getvertices(arrmaze) {

    let arrboken = [];
    let arrvertices = []
    for (let x in arrmaze) {

        if (arrmaze[x] != undefined) {
            let iadjacentTiles = 0;
            for (let xy in arrmaze) {
                if (x != xy) {
                    if (arrmaze[xy] != undefined) {
                        if ((arrmaze[x][0] + iblockSize == arrmaze[xy][0]) && (arrmaze[x][1] == arrmaze[xy][1])) {
                            iadjacentTiles += 1;
                        } else
                        if ((arrmaze[x][0] - iblockSize == arrmaze[xy][0]) && (arrmaze[x][1] == arrmaze[xy][1])) {
                            iadjacentTiles += 1;
                        } else
                        if ((arrmaze[x][0] == arrmaze[xy][0]) && (arrmaze[x][1] + iblockSize == arrmaze[xy][1])) {
                            iadjacentTiles += 1;
                        } else
                        if ((arrmaze[x][0] == arrmaze[xy][0]) && (arrmaze[x][1] - iblockSize == arrmaze[xy][1])) {
                            iadjacentTiles += 1;
                        }
                        // if (iadjacentTiles > 4) { break; }
                    }
                }
            }
            // if ((iadjacentTiles[x] == 1) || (iadjacentTiles[x] == 3) || (iadjacentTiles[x] == 4)) { arrvertices.push(arrmaze[x]); }
            if ((iadjacentTiles != 2) && (iadjacentTiles > 0) && (iadjacentTiles < 5)) {
                arrvertices.push(arrmaze[x]);
                arradjacentTiles.push(iadjacentTiles);
            } else if ( /*(iadjacentTiles < 1) ||*/ (iadjacentTiles > 4)) {
                console.log(x + "pain " + iadjacentTiles);
                arrboken.push(arrmaze[x])
            }

        }

    }
    return arrvertices;
}

function GetEdgeMatrix(arrmaze, arrvertices) {

    let MapEdgePaths = new Map();
    console.log("Start create Edge matrix");
    let EdgeMatrix = [];
    for (let x in arrvertices) {
        EdgeMatrix.push([]);
        for (let xy in arrvertices) {
            EdgeMatrix[x].push(0);
        }
    }
    console.log("Empty Edge matrix Created & Start inserting :" + Math.pow(arrvertices.length, 2));
    for (let x in arrvertices) {
        //console.log(x)
        for (let xy in arrvertices) {
            if (x != xy) {
                if (arrvertices[xy] != undefined) {
                    let currentBlock = arrvertices[x];
                    let prevoiusBlock = [];

                    //let arrDontGoThere = [];

                    BNotFoundNextVertice = true;
                    //console.log("start while " + currentBlock);

                    let bUp = false;
                    let bDown = false;
                    let bRight = false;
                    let bLeft = false;
                    let DiretionBlocks = []
                    for (let xk in arrmaze) {
                        if ((currentBlock[0] - iblockSize == arrmaze[xk][0]) &&
                            (currentBlock[1] == arrmaze[xk][1])) {
                            bLeft = true;
                            DiretionBlocks.push(arrmaze[xk])
                        }
                        if ((currentBlock[0] + iblockSize == arrmaze[xk][0]) &&
                            (currentBlock[1] == arrmaze[xk][1])) {
                            bRight = true;
                            DiretionBlocks.push(arrmaze[xk])
                        }
                        if ((currentBlock[0] == arrmaze[xk][0]) &&
                            (currentBlock[1] + iblockSize == arrmaze[xk][1])) {
                            bDown = true;
                            DiretionBlocks.push(arrmaze[xk])
                        }
                        if ((currentBlock[0] == arrmaze[xk][0]) &&
                            (currentBlock[1] - iblockSize == arrmaze[xk][1])) {
                            bUp = true;
                            DiretionBlocks.push(arrmaze[xk])
                        }
                    }

                    for (let xl in DiretionBlocks) {

                        if (arrvertices.indexOf(DiretionBlocks[xl]) < 0) {
                            let arrthisedge = [];

                            let currentdistance = 1;
                            prevoiusBlock = arrvertices[x];
                            arrthisedge.push(prevoiusBlock);
                            currentBlock = DiretionBlocks[xl];
                            arrthisedge.push(currentBlock);
                            while (BNotFoundNextVertice == true) {
                                for (let xk in arrmaze) {
                                    if (arrmaze[xk] != undefined) {
                                        let break1 = false;
                                        let break2 = false;
                                        let break3 = false;
                                        let break4 = false;
                                        if ((currentBlock[0] - iblockSize == arrmaze[xk][0]) &&
                                            (currentBlock[1] == arrmaze[xk][1]) &&
                                            (JSON.stringify(arrmaze[xk]) != JSON.stringify(prevoiusBlock))
                                        ) {
                                            prevoiusBlock = currentBlock;
                                            currentBlock = arrmaze[xk];
                                            arrthisedge.push(currentBlock);
                                            currentdistance++;
                                            break1 = true;
                                            //console.log(currentdistance);
                                            // break;
                                        } else if ((currentBlock[0] + iblockSize == arrmaze[xk][0]) &&
                                            (currentBlock[1] == arrmaze[xk][1]) &&
                                            (JSON.stringify(arrmaze[xk]) != JSON.stringify(prevoiusBlock))
                                        ) {
                                            prevoiusBlock = currentBlock;
                                            currentBlock = arrmaze[xk];
                                            arrthisedge.push(currentBlock);
                                            currentdistance++;
                                            break2 = true;
                                            //console.log(currentdistance);
                                            // break;
                                        } else if ((currentBlock[0] == arrmaze[xk][0]) &&
                                            (currentBlock[1] + iblockSize == arrmaze[xk][1]) &&
                                            (JSON.stringify(arrmaze[xk]) != JSON.stringify(prevoiusBlock))
                                        ) {
                                            prevoiusBlock = currentBlock;
                                            currentBlock = arrmaze[xk];
                                            arrthisedge.push(currentBlock);
                                            currentdistance++;
                                            break3 = true;
                                            // console.log(currentdistance);
                                            // break;
                                        } else if ((currentBlock[0] == arrmaze[xk][0]) &&
                                            (currentBlock[1] - iblockSize == arrmaze[xk][1]) &&
                                            (JSON.stringify(arrmaze[xk]) != JSON.stringify(prevoiusBlock))
                                        ) {
                                            prevoiusBlock = currentBlock;
                                            currentBlock = arrmaze[xk];
                                            arrthisedge.push(currentBlock);

                                            currentdistance++;

                                            break4 = true;
                                            // console.log(currentdistance);
                                            // break;
                                        }
                                        if (break1 || break2 || break3 || break4) {
                                            break;
                                        }
                                    }
                                }

                                if ((arrvertices.indexOf(currentBlock) >= 0) &&
                                    (arrvertices.indexOf(currentBlock) != x) &&
                                    (arrvertices.indexOf(currentBlock) != (arrvertices.indexOf(prevoiusBlock)))
                                ) {
                                    EdgeMatrix[x][arrvertices.indexOf(currentBlock)] = currentdistance;
                                    EdgeMatrix[arrvertices.indexOf(currentBlock)][x] = currentdistance;
                                    MapEdgePaths.set(x + " " + arrvertices.indexOf(currentBlock), arrthisedge);
                                    BNotFoundNextVertice = false;
                                } else if ((arrvertices.indexOf(currentBlock) >= 0) &&
                                    (arrvertices.indexOf(currentBlock) != x)) {
                                    MapEdgePaths.set(x + " " + arrvertices.indexOf(currentBlock), arrthisedge);
                                }
                            }
                        } else {
                            let arrthisedge = [];

                            let currentdistance = 1;
                            prevoiusBlock = arrvertices[x];
                            arrthisedge.push(prevoiusBlock);
                            currentBlock = DiretionBlocks[xl];
                            arrthisedge.push(currentBlock);
                            EdgeMatrix[x][arrvertices.indexOf(currentBlock)] = currentdistance;
                            EdgeMatrix[arrvertices.indexOf(currentBlock)][x] = currentdistance;
                            MapEdgePaths.set(x + " " + arrvertices.indexOf(currentBlock), arrthisedge);
                            //BNotFoundNextVertice = false;
                        }
                    }

                }
            }
        }
    }
    return [EdgeMatrix, MapEdgePaths];
}

function InLoopInversePrim(arrActivevertices, IndexEnd) {
    //while (true) {
    if (varView == "Show") {
        for (let x in arrActivevertices) {
            for (let xy in arrActivevertices) {
                ThisPath = EdgePaths.get(arrActivevertices[x] + " " + arrActivevertices[xy]);
                if (ThisPath != undefined) {
                    for (let xz in ThisPath) {
                        ctx.fillStyle = colorIndirect;
                        ctx.fillRect(ThisPath[xz][0], ThisPath[xz][1], iblockSize, iblockSize);
                    }
                }
            }
        }
        ctx.fillStyle = colorEnd;
        ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
        ctx.fillStyle = colorStart;
        ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
    }
    let IndexClosestVertice = -1;
    let highestDistance = 0;
    for (let xy in arrActivevertices) {
        let indexCurrentVertice = arrvertices.indexOf(arrvertices[arrActivevertices[xy]]);
        for (let xk in WeightedEdgeMatrix[indexCurrentVertice]) {
            let currentDistance = WeightedEdgeMatrix[indexCurrentVertice][xk];
            if (-1 == arrActivevertices.indexOf(xk)) {
                if ((highestDistance < currentDistance) && (currentDistance > 0)) {
                    highestDistance = currentDistance;
                    IndexClosestVertice = xk;
                }
            }
        }
    }
    if (IndexClosestVertice != -1) {
        arrActivevertices.push(IndexClosestVertice);



        previousVerticeIndex = IndexClosestVertice;

    }
    if (IndexClosestVertice == IndexEnd) {
        for (let x in arrActivevertices) {
            for (let xy in arrActivevertices) {
                ThisPath = EdgePaths.get(arrActivevertices[x] + " " + arrActivevertices[xy]);
                if (ThisPath != undefined) {
                    for (let xz in ThisPath) {
                        ctx.fillStyle = colorIndirect;
                        ctx.fillRect(ThisPath[xz][0], ThisPath[xz][1], iblockSize, iblockSize);
                    }
                }
            }
        }
        ctx.fillStyle = colorEnd;
        ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
        ctx.fillStyle = colorStart;
        ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);

        console.log("End Inverse Prim");
        TimeDiff();
        clearInterval(myInterval);
        LoopContinue = false;
        let holdthis = false;
        ShortestPath(holdthis);
        //return true;
    } //else return false
}

function InversePrimAlgorythm() {

    LoopContinue = true;
    let arrActivevertices = []
    let IndexStart = arrvertices.indexOf(startBlock);
    let IndexEnd = arrvertices.indexOf(endBlock);
    arrActivevertices.push(arrvertices.indexOf(startBlock));
    if (varView == "Show") {
        myInterval = setInterval(function() {
            InLoopInversePrim(arrActivevertices, IndexEnd);
        }, 0);
    } else {
        while (LoopContinue) {
            InLoopInversePrim(arrActivevertices, IndexEnd);
        }
    }
}

function InLoopPrim(arrActivevertices, IndexEnd) {
    if (varView == "Show") {
        for (let x in arrActivevertices) {
            for (let xy in arrActivevertices) {
                ThisPath = EdgePaths.get(arrActivevertices[x] + " " + arrActivevertices[xy]);
                if (ThisPath != undefined) {
                    for (let xz in ThisPath) {
                        ctx.fillStyle = colorIndirect;
                        ctx.fillRect(ThisPath[xz][0], ThisPath[xz][1], iblockSize, iblockSize);
                    }
                }
            }
        }

        ctx.fillStyle = colorEnd;
        ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
        ctx.fillStyle = colorStart;
        ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
    }
    let IndexClosestVertice = -1;
    let lowestdist = 10000000;
    for (let xy in arrActivevertices) {
        let indexCurrentVertice = arrvertices.indexOf(arrvertices[arrActivevertices[xy]]);
        for (let xk in WeightedEdgeMatrix[indexCurrentVertice]) {
            let currentDistance = WeightedEdgeMatrix[indexCurrentVertice][xk];
            if (-1 == arrActivevertices.indexOf(xk)) {
                if ((lowestdist > currentDistance) && (currentDistance > 0)) {
                    lowestdist = currentDistance;
                    IndexClosestVertice = xk;
                }
            }
        }
    }
    if (IndexClosestVertice != -1) {
        arrActivevertices.push(IndexClosestVertice);

        previousVerticeIndex = IndexClosestVertice;

    }
    if (IndexClosestVertice == IndexEnd) {
        for (let x in arrActivevertices) {
            for (let xy in arrActivevertices) {
                ThisPath = EdgePaths.get(arrActivevertices[x] + " " + arrActivevertices[xy]);
                if (ThisPath != undefined) {
                    for (let xz in ThisPath) {
                        ctx.fillStyle = colorIndirect;
                        ctx.fillRect(ThisPath[xz][0], ThisPath[xz][1], iblockSize, iblockSize);
                    }
                }
            }
        }

        ctx.fillStyle = colorEnd;
        ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
        ctx.fillStyle = colorStart;
        ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);

        console.log("End Prim");
        TimeDiff();
        clearInterval(myInterval);
        LoopContinue = false;
        let holdthis = false;
        ShortestPath(holdthis);
    }
}

function PrimAlgorythm( /*startBlock, endBlock, WeightedEdgeMatrix, EdgePaths, arrvertices*/ ) {
    LoopContinue = true;
    let arrActivevertices = []
    let IndexStart = arrvertices.indexOf(startBlock);
    let IndexEnd = arrvertices.indexOf(endBlock);
    arrActivevertices.push(arrvertices.indexOf(startBlock));
    if (varView == "Show") {
        myInterval = setInterval(function() {
            InLoopPrim(arrActivevertices, IndexEnd);
        }, 0);
    } else {
        while (LoopContinue) {
            InLoopPrim(arrActivevertices, IndexEnd);
        }
    }


}


function PrepMazedata() {
    console.log("start Prep")

    arrvertices = getvertices(arrmaze);
    let edgeMatrixAndPaths = GetEdgeMatrix(arrmaze, arrvertices);
    WeightedEdgeMatrix = edgeMatrixAndPaths[0];
    EdgePaths = edgeMatrixAndPaths[1];

    endBlock = arrvertices[RandomMazeBlock(arrvertices)];
    startBlock = arrvertices[RandomMazeBlock(arrvertices)];
    console.log(arrmaze);
    ctx.fillStyle = colorEnd;
    ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
    ctx.fillStyle = colorStart;
    ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
    console.log("end prep");
}





function InloopBredth(IndexStart, IndexEnd, arrIndexopen) {

    if (varView == "Show") {
        for (let xy in arrIndexopen) {
            for (let x in arrIndexopen) {
                ThisPath = EdgePaths.get(arrIndexopen[x] + " " + arrIndexopen[xy]);
                if (ThisPath != undefined) {
                    for (let xz in ThisPath) {
                        ctx.fillStyle = colorIndirect;
                        ctx.fillRect(ThisPath[xz][0], ThisPath[xz][1], iblockSize, iblockSize);
                    }
                }
            }
        }
        ctx.fillStyle = colorEnd;
        ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
        ctx.fillStyle = colorStart;
        ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
    }
    for (let xy in arrIndexopen) {
        let thisbreak = false;
        let IndexCurrentVertice = arrIndexopen[xy]
        for (let xk in WeightedEdgeMatrix[IndexCurrentVertice]) {
            if (WeightedEdgeMatrix[IndexCurrentVertice][xk] > 0) {
                if (arrIndexopen.indexOf(xk) < 0) {
                    arrIndexopen.push(xk);
                    thisbreak = true;
                    break;
                }
            }
        }
        if (thisbreak) { break; }
    }
    for (let x in arrIndexopen) {
        if (arrIndexopen[x] == IndexEnd) {

            console.log("End Bredth");
            TimeDiff();
            for (let xl in arrIndexopen) {
                for (let xk in arrIndexopen) {
                    ThisPath = EdgePaths.get(arrIndexopen[xk] + " " + arrIndexopen[xl]);
                    if (ThisPath != undefined) {
                        for (let xz in ThisPath) {
                            ctx.fillStyle = colorIndirect;
                            ctx.fillRect(ThisPath[xz][0], ThisPath[xz][1], iblockSize, iblockSize);
                        }
                    }
                }
            }
            ctx.fillStyle = colorEnd;
            ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
            ctx.fillStyle = colorStart;
            ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);


            clearInterval(myInterval);
            LoopContinue = false;
            let holdthis = false;
            ShortestPath(holdthis);
            break;
        }

    }



}

function BredthFirstAlgorythm() {
    LoopContinue = true;
    let IndexStart = arrvertices.indexOf(startBlock);
    let IndexEnd = arrvertices.indexOf(endBlock);

    let arrIndexopen = [];
    arrIndexopen.push(IndexStart);
    if (varView == "Show") {
        myInterval = setInterval(function() {
            InloopBredth(IndexStart, IndexEnd, arrIndexopen);
        }, 0);
    } else {
        while (LoopContinue) { InloopBredth(IndexStart, IndexEnd, arrIndexopen); }
    }


}

function NewStartEnd() {
    endBlock = arrvertices[RandomMazeBlock(arrvertices)];
    startBlock = arrvertices[RandomMazeBlock(arrvertices)];
    for (let x in arrmaze) {
        ctx.fillStyle = colorPaths;
        ctx.fillRect(arrmaze[x][0], arrmaze[x][1], iblockSize, iblockSize);
    }
    ctx.fillStyle = colorEnd;
    ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
    ctx.fillStyle = colorStart;
    ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
}

function solvemazePrim() {
    let d = new Date();
    StartTime = d;
    console.log("start Prim");
    for (let x in arrmaze) {
        ctx.fillStyle = colorPaths;
        ctx.fillRect(arrmaze[x][0], arrmaze[x][1], iblockSize, iblockSize);
    }

    ctx.fillStyle = colorEnd;
    ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
    ctx.fillStyle = colorStart;
    ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
    PrimAlgorythm();
    /*console.log("end Prim");
    TimeDiff();*/
}

function SolveMazeInversePrim() {
    let d = new Date();
    StartTime = d;
    console.log("start Inverse Prim");
    for (let x in arrmaze) {
        ctx.fillStyle = colorPaths;
        ctx.fillRect(arrmaze[x][0], arrmaze[x][1], iblockSize, iblockSize);
    }

    ctx.fillStyle = colorEnd;
    ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
    ctx.fillStyle = colorStart;
    ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
    InversePrimAlgorythm();
    /*console.log("end Prim");
    TimeDiff();*/
}

function solvemazeBredth() {
    let d = new Date();
    StartTime = d;
    console.log("start bredth");
    for (let x in arrmaze) {
        ctx.fillStyle = colorPaths;
        ctx.fillRect(arrmaze[x][0], arrmaze[x][1], iblockSize, iblockSize);
    }

    ctx.fillStyle = colorEnd;
    ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
    ctx.fillStyle = colorStart;
    ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
    BredthFirstAlgorythm();

}




function InloopDepthImprove(IndexStart, IndexEnd, arrThisOptions) {
    let Openslots = 0;
    let breakthis = false;
    let newDiscovered = [];
    if (varView == "Show") {
        for (let xl in arrDiscovered) {
            for (let xk in arrDiscovered) {
                ThisPath = EdgePaths.get(arrDiscovered[xk] + " " + arrDiscovered[xl]);
                if (ThisPath != undefined) {
                    for (let xz in ThisPath) {
                        ctx.fillStyle = colorIndirect;
                        ctx.fillRect(ThisPath[xz][0], ThisPath[xz][1], iblockSize, iblockSize);
                    }
                }
            }
        }
    }
    for (let xyz in arrDiscovered) {

        thisX = arrDiscovered[arrDiscovered.length - 1 - xyz];
        for (let x in arrThisOptions[thisX]) {
            let thisholder = Number(arrThisOptions[thisX][x]);
            if (arrDone.indexOf(thisholder) == -1) {
                thisX = thisholder;
                arrDiscovered.push(thisholder)
                arrDone.push(thisholder);
                if (thisholder == IndexEnd) {
                    console.log("End depth first")
                    TimeDiff();
                    for (let xl in arrDiscovered) {
                        for (let xk in arrDiscovered) {
                            ThisPath = EdgePaths.get(arrDiscovered[xk] + " " + arrDiscovered[xl]);
                            if (ThisPath != undefined) {
                                for (let xz in ThisPath) {
                                    ctx.fillStyle = colorIndirect;
                                    ctx.fillRect(ThisPath[xz][0], ThisPath[xz][1], iblockSize, iblockSize);
                                }
                            }
                        }
                    }
                    LoopContinue = false;
                    ShortestPath(false);
                    clearInterval(myInterval);
                    break;
                }
                break;
            }

        }

        if (LoopContinue == false) { break }

    }

}


function solvemazeDepthButImproveAlgorythm() {
    LoopContinue = true;
    let IndexStart = arrvertices.indexOf(startBlock);
    let IndexEnd = arrvertices.indexOf(endBlock);
    arrDiscovered = [];
    arrDone = []
    arrDiscovered.push(IndexStart);
    thisX = IndexStart;
    let thisbreak = false;
    let arrThisOptions = [];
    for (let x in WeightedEdgeMatrix) {

        let currentOptions = []
        for (let xy in WeightedEdgeMatrix[x]) {
            if (WeightedEdgeMatrix[x][xy] > 0) { currentOptions.push(Number(xy)); }
        }
        arrThisOptions.push(currentOptions);
    }
    if (varView == "Show") {
        myInterval = setInterval(function() {
            InloopDepthImprove(IndexStart, IndexEnd, arrThisOptions);
        }, 0);
    } else {
        while (LoopContinue) { InloopDepthImprove(IndexStart, IndexEnd, arrThisOptions); }
    }

}

function solvemazeDepthImprove() {
    let d = new Date();
    StartTime = d;
    console.log("start depth better");
    for (let x in arrmaze) {
        ctx.fillStyle = colorPaths;
        ctx.fillRect(arrmaze[x][0], arrmaze[x][1], iblockSize, iblockSize);
    }

    ctx.fillStyle = colorEnd;
    ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
    ctx.fillStyle = colorStart;
    ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
    solvemazeDepthButImproveAlgorythm();


}

function ShortestPath(ShowAllOptions) {
    let d = new Date();
    StartTime = d;
    if (ShowAllOptions == true) {
        for (let x in arrmaze) {
            ctx.fillStyle = colorPaths;
            ctx.fillRect(arrmaze[x][0], arrmaze[x][1], iblockSize, iblockSize);
        }
    }
    //  console.log("Start Deikstra")
    let IndexStart = arrvertices.indexOf(startBlock);
    let IndexEnd = arrvertices.indexOf(endBlock);
    let arrcumulativePotentials = [];
    for (let x in arrvertices) { arrcumulativePotentials.push(Infinity); }
    arrcumulativePotentials[IndexStart] = 0;

    while (arrcumulativePotentials[IndexEnd] == Infinity) {

        for (let xy in arrcumulativePotentials) {
            if (arrcumulativePotentials[xy] != Infinity) {
                for (let x in WeightedEdgeMatrix[xy]) {
                    if (WeightedEdgeMatrix[xy][x] != 0) {
                        if ((WeightedEdgeMatrix[xy][x] + arrcumulativePotentials[xy]) < arrcumulativePotentials[x]) {
                            arrcumulativePotentials[x] = WeightedEdgeMatrix[xy][x] + arrcumulativePotentials[xy];

                        }
                    }
                }
            }
        }
    }

    //   console.log(arrcumulativePotentials)
    let ShortestDistance = arrcumulativePotentials[IndexEnd];
    let arrPathIndex = [];
    let thisDistance = ShortestDistance;
    let ibreak = false;
    let ThisBlockIndex = IndexEnd;
    let arrDontGoThere = [];

    let x = IndexEnd;
    while ((thisDistance != 0) || (ThisBlockIndex != IndexStart)) {

        if (arrDontGoThere.indexOf(x) < 0) {
            thisDistance = arrcumulativePotentials[x];

            for (let xy in WeightedEdgeMatrix[x]) {
                if (arrDontGoThere.indexOf(xy) < 0) {
                    if (WeightedEdgeMatrix[x][xy] != 0) {

                        if ((arrcumulativePotentials[x] - WeightedEdgeMatrix[x][xy]) == arrcumulativePotentials[xy]) {
                            thisDistance -= WeightedEdgeMatrix[x][xy];

                            arrPathIndex.push(xy);
                            ThisBlockIndex = xy;

                            if ((thisDistance == 0) && (ThisBlockIndex == IndexStart)) {
                                ibreak = true;
                                break;
                            }
                            if ((thisDistance == 0) && (xy != IndexStart)) {
                                arrPathIndex.splice(-1);
                                arrDontGoThere.push(xy);
                                thisDistance += WeightedEdgeMatrix[x][xy];
                            } else {
                                x = xy;
                            }
                        }
                    }
                }
            }
        }
        if (ibreak) { break; }
    }
    arrPathIndex.push(IndexEnd);
    arrPathIndex.push(IndexStart);
    if (ShowAllOptions == true) {
        console.log("Deikstra Time:")
        TimeDiff();
    }
    for (let xy in arrPathIndex) {
        for (let x in arrPathIndex) {

            ThisPath = EdgePaths.get(arrPathIndex[x] + " " + arrPathIndex[xy]);
            if (ThisPath != undefined) {
                for (let xz in ThisPath) {
                    ctx.fillStyle = colorStart;
                    ctx.fillStyle = colorShortPath;
                    ctx.fillRect(ThisPath[xz][0], ThisPath[xz][1], iblockSize, iblockSize);
                }
            }
        }
    }
    ctx.fillStyle = (colorStart);
    ctx.fillRect(startBlock[0], startBlock[1], iblockSize, iblockSize);
    ctx.fillStyle = (colorEnd);
    ctx.fillRect(endBlock[0], endBlock[1], iblockSize, iblockSize);
    //   console.log("End Deikstra:" + arrcumulativePotentials[IndexEnd]);
}

/////////
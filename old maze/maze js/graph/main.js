

arrlines = []
arrline = []
arrNo = []
arrPrey = []
arrPredator = []
icount = 0;



arrPrey=( localStorage.getItem("arrMapTimes").split(",") ) ;
arrNo=( localStorage.getItem("arrMapSize").split(",") );

let xyValues=[];

for (let xy in arrNo){
    xyValues[icount]={x:arrNo[xy],y:arrPrey[xy]};
    icount++;

}
console.log(xyValues)
    new Chart("myChart", {
        type: "scatter",
        data: {
            datasets: [{
                pointRadius: 4,
                pointBackgroundColor: "rgba(0,0,255,1)",
                data: xyValues
              }]
        },
        options: {
            legend: { display: false }
        }
    });

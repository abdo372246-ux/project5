let YourDegree=document.getElementById("YourDegree")
let FinalDegree=document.getElementById("FinalDegree")
const show=document.getElementById("Schools")
const ICan=document.getElementById("ICan")
const ICanNot=document.getElementById("ICanNot")
const Convert=document.querySelector("button")
var tabel=document.querySelector("table")
const massage=document.getElementById("massage")
 let degree50 = [
    "Commerce (Affiliation),",
    "Law (Affiliation),",
    "Arts (Affiliation),",
    "Social Work,",
    "Specific Education,",
    "Higher Institute of Management,",
    "Tourism and Hotels Institute,"
    ];
let degree70 = [
    "Commerce,",
    "Law,",
    "Arts,",
    "Education,",
    "Social Work,",
    "Dar Al Uloom,"
    ];
let degree75 = [
    "Media,",
    "Archaeology,",
    "Languages (Alsun),",
    "Fine Arts,",
    "Physical Education,"
    ];
let degree85 = [
    "Computers and Information,",
    "Nursing,",
    "Science,",
    "Agriculture,",
    "Commerce (English Section),"
    ];
let degree92 = [
    "Pharmacy,",
    "Veterinary Medicine,",
    "Engineering,",
    "Physical Therapy,"
    ];
let degree97 = [
    "Medicine,",
    "Dentistry,"
    ];
let colges;
function convert(){
    colges=[]
    
    let Your=Number(YourDegree.value);
    let Final=Number(FinalDegree.value);
    const afterConvert=Math.round(Your / Final * 100)
    if(Your===0 || Final===0){
        massage.textContent="Your Degree and Final Degree can't be (0)"
    }
    else{

        if(afterConvert>=50){

            massage.textContent= 'Success you got ' + afterConvert + ' %';
            if(afterConvert >=50 && afterConvert <70){
                colges=degree50 
            }
            else if(afterConvert >=70 && afterConvert <75){
                colges=[...degree50,...degree70]
            }
            else if(afterConvert >=75 && afterConvert <85){
                colges=[...degree50,...degree70,...degree75]
            }
            else if(afterConvert >=85 && afterConvert <92){
                colges=[...degree50,...degree70,...degree75,...degree85]
            }
            else if(afterConvert >=92 && afterConvert <97){
                colges=[...degree50,...degree70,...degree75,...degree85,...degree92]

            }
            else if(afterConvert >=97 && afterConvert <=100){
                colges=[...degree50,...degree70,...degree75,...degree85,...degree92,...degree97]
            }
            
        }
        
        
        else {
            massage.textContent='Fail you got '+afterConvert +' %';
        }
        if(show.checked && ICan.checked){
            loop()
        }
        else if(ICanNot.checked){
            loop_2()
        }
        
        
    
    };

}
show.onclick=function(){
    if(show.checked){
        ICan.checked=true
    }
    else{
        ICan.checked=false
        ICanNot.checked=false
    }
}
ICan.onclick=function(){
    show.checked=true
    
}
ICanNot.onclick=function(){
    show.checked=true
    
}

function loop(){
    for(let coldg of colges){
        let contaner=document.createElement("tr")
        let name=document.createElement("td")
        name.textContent=coldg
        contaner.appendChild(name)
        tabel.appendChild(contaner)

    }
};

let Ccolges=[...degree50,...degree70,...degree75,...degree85,...degree92,...degree97]
function loop_2(){
    for(let coldg of Ccolges){
        let contaner=document.createElement("tr")
        let name=document.createElement("td")
        if(colges.includes(coldg)==false){
            name.textContent=coldg
            contaner.appendChild(name)
            tabel.appendChild(contaner)
        }
        

    }
};
var arr=[];
var arrayFloat=[];

function getEle(id){
    return document.getElementById(id);
}
function hienThiMang(){
    getEle("txtArray").innerHTML=arr.join(", ");
}
function getNumber(){
    if(getEle("txtNumber").value===""){
        alert("Vui lòng nhập số!");
        return;
    }
    var number=Number(getEle("txtNumber").value);
    arr.push(number);
    hienThiMang();
    getEle("txtNumber").value="";
    getEle("txtNumber").focus();
}
function sumPositive(){
    var sum=0;
    for(var i=0;i<arr.length;i++){
        if(arr[i]>0){
            sum+=arr[i];
        }
    }
    getEle("txtTongDuong").innerHTML="Tổng số dương: "+sum;
}
function countPositive(){
    var count=0;
    for(var i=0;i<arr.length;i++){
        if(arr[i]>0){
            count++;
        }
    }
    getEle("txtDemDuong").innerHTML="Số dương: "+count;
}
function findMin(){
    if(arr.length===0){
        getEle("txtMin").innerHTML="Mảng rỗng";
        return;
    }
    var min=arr[0];
    for(var i=1;i<arr.length;i++){
        if(arr[i]<min){
            min=arr[i];
        }
    }
    getEle("txtMin").innerHTML="Số nhỏ nhất: "+min;
}
function findMinPos(){
    var positiveArray=[];
    for(var i=0;i<arr.length;i++){
        if(arr[i]>0){
            positiveArray.push(arr[i]);
        }
    }
    if(positiveArray.length===0){
        getEle("txtMinDuong").innerHTML="Không có số dương trong mảng";
        return;
    }
    var min=positiveArray[0];
    for(var i=1;i<positiveArray.length;i++){
        if(positiveArray[i]<min){
            min=positiveArray[i];
        }
    }
    getEle("txtMinDuong").innerHTML="Số dương nhỏ nhất: "+min;
}
function findEven(){
    var even=-1;
    for(var i=0;i<arr.length;i++){
        if(arr[i]%2===0){
            even=arr[i];
        }
    }
    getEle("txtChanCuoi").innerHTML="Số chẵn cuối cùng: "+even;
}


function swap(index1,index2){
    var temp=arr[index1];
    arr[index1]=arr[index2];
    arr[index2]=temp;
}
function changePosition(){
    var index1=Number(getEle("txtViTri1").value);
    var index2=Number(getEle("txtViTri2").value);
    if(index1<0||index2<0||index1>=arr.length||index2>=arr.length){
        alert("Vị trí không hợp lệ!");
        return;
    }
    swap(index1,index2);
    hienThiMang();
    getEle("txtSwap").innerHTML="Mảng sau khi đổi: "+arr.join(", ");
}
function sortIncrease(){
    for(var i=0;i<arr.length-1;i++){
        for(var j=i+1;j<arr.length;j++){
            if(arr[i]>arr[j]){
                swap(i,j);
            }
        }
    }
    hienThiMang();
    getEle("txtSort").innerHTML="Mảng sau khi sắp xếp: "+arr.join(", ");
}
function checkPrime(n){
    if(!Number.isInteger(n)||n<2){
        return false;
    }
    for(var i=2;i<=Math.sqrt(n);i++){
        if(n%i===0){
            return false;
        }
    }
    return true;
}
function findPrime(){
    var prime=-1;
    for(var i=0;i<arr.length;i++){
        if(checkPrime(arr[i])){
            prime=arr[i];
            break;
        }
    }
    if(prime===-1){
        getEle("txtPrime").innerHTML="Không có số nguyên tố";
    }else{
        getEle("txtPrime").innerHTML="Số nguyên tố đầu tiên: "+prime;
    }
}
function getFloat(){
    if(getEle("txtFloat").value===""){
        alert("Vui lòng nhập số!");
        return;
    }
    var number=Number(getEle("txtFloat").value);
    arrayFloat.push(number);
    getEle("txtArrayFloat").innerHTML=arrayFloat.join(", ");
    getEle("txtFloat").value="";
    getEle("txtFloat").focus();
}
function countInteger(){
    if(arrayFloat.length===0){
        getEle("txtCountInt").innerHTML="Mảng số thực rỗng";
        return;
    }
    var count=0;
    for(var i=0;i<arrayFloat.length;i++){
        if(Number.isInteger(arrayFloat[i])){
            count++;
        }
    }
    getEle("txtCountInt").innerHTML="Số nguyên: "+count;
}
function compareNum(){
    var positive=0;
    var negative=0;
    for(var i=0;i<arr.length;i++){
        if(arr[i]>0){
            positive++;
        }else if(arr[i]<0){
            negative++;
        }
    }
    if(positive>negative){
        getEle("txtCompare").innerHTML="Số dương > Số âm";
    }else if(positive<negative){
        getEle("txtCompare").innerHTML="Số dương < Số âm";
    }else{
        getEle("txtCompare").innerHTML="Số dương = Số âm";
    }
}

getEle("btnAdd").onclick=getNumber;
getEle("btnTongDuong").onclick=sumPositive;
getEle("btnDemDuong").onclick=countPositive;
getEle("btnMin").onclick=findMin;
getEle("btnMinDuong").onclick=findMinPos;
getEle("btnChanCuoi").onclick=findEven;
getEle("btnSwap").onclick=changePosition;
getEle("btnSort").onclick=sortIncrease;
getEle("btnPrime").onclick=findPrime;
getEle("btnAddFloat").onclick=getFloat;
getEle("btnCountInt").onclick=countInteger;
getEle("btnCompare").onclick=compareNum;
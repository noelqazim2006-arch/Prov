class myArray {
    constructor(size){
        this.array = new Array(size);
        this.pos = 0;
        this.maximum = size;
    }
push(data){
    if (this.pos >= this.maximum) throw new Error('Array is full');
    this.array[this.pos++] = data;
    return this.pos;
}   
length(){
    return this.pos;
}
pop(){

}
at(pos){

}
min(){

}
max(){

}
mean(){

}
clear(){

}
sum(){

}
popHead(){

}
show(){

}
reverse(){

}
    
}
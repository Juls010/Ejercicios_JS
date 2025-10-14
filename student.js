class Student extends Person {
    constructor(name, age, grade) {
        super(name, age),
        this.grade = grade;
    }
    introduce(){
        super.introduce();
        console.log(`Hola soy ${this.name}\n y tengo ${this.age} y estoy en el grado de ${this.grade}`);
    }   
}
const student = new Student('Pepe', 19, 'bio-mecánica');
student.introduce();
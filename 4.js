class Person{
    constructor(name, age){
        this.name = name
        this.age = age
    }

    get getInfo(){
        return `${this.name}, ${this.age}`
    }
}


class Student extends Person{
    constructor(name, age, studentId, subjects){
        super(name, age)
        this.student_subjects = subjects
        this.studentId = studentId
        this.subject = subjects
    }

    addSubject(new_sub){
        let test = true
        for(const subject of this.student_subjects){
            if(subject == new_sub){
                test = false
            }
        }

        if(test == true){
            this.student_subjects.push(new_sub)
            console.log("Fan qo'shildi.")
        }else{console.log('Bu fan sizda allaqachon bor‼️')}
    }

    get getInfo(){
        let all = ""
        for(const subject of this.student_subjects){
            all += `/ ${subject} / `
        }
        return `\n--O'quvchi ma'lumotlari 👨‍🎓--\n\nIsmi: ${this.name}, Yoshi: ${this.age}, Idsi: ${this.studentId}, \nFanlari: ${all}`
    }
}

class Teacher extends Person{
    constructor(name, age, salary, subjects){
        super(name, age)
        this.teacher_subjects = subjects
        this.salary = salary
        this.subjects = subjects
    }

    addSubject(new_sub){
        let test = true
        for(const subject of this.teacher_subjects){
            if(subject == new_sub){
                test = false
            }
        }

        if(test == true){
            this.teacher_subjects.push(new_sub)
            console.log("Fan qo'shildi.")
        }else{console.log('Bu fan sizda allaqachon bor‼️')}
    }

    get getInfo(){
        let all = ""
        for(const subject of this.teacher_subjects){
            all += `/ ${subject} / `
        }
        return `\n--O'qituvchi ma'lumotlari 🧑‍🏫--\n\nIsmi: ${this.name}, Yoshi: ${this.age}, Maoshi: ${this.salary}, \nFanlari: ${all}`
    }
}


class Course{
    constructor(name){
        this.name = name
        this.teacher = {}
        this.students = new Set([])
    }

    setTeacher(teacher){
        this.teacher = teacher
        console.log("O'qituvchi biriktirildi✅")
    }

    addStudent(student){
        for(const el of this.students){
            if(el['studentId'] == student['studentId']){
                console.log("Bu o'quvchi allaqachon to'yxatda❗")
                return
            }
        }
        this.students.add(student)
        console.log("Yangi o'quvchi qo'shildi📥✅")
    }

    removeStudent(student){
        for(const el of this.students){
            if(el['studentId'] == student['studentId']){
                this.students.delete(el)
                console.log("O'quvchi ro'yxatdan chiqarildi📤✅")
                return
            }
        }
        console.log("Ro'yxatda bunday o'quvchi mavjud emas‼️")
    }

    getStudents(){
        let i = 1
        console.log("--- Student ma'lumotlari ---")
        this.students.forEach(st => {
            console.log(`${i}) ${st.name}, yoshi: ${st.age} id: ${st.studentId}, Fanlari: ${st.student_subjects}`)
            i++
        })
    }

    getCourseInfo(){
        console.log(`\n---Kurs ma'lumotlari--- \nNomi: ${this.name} \nO'qituvchisi -> ${this.teacher.name == undefined ? 'Hali tayinlanmadi.' : this.teacher.name} \n👇 O'quvchilar:`)
        for(const el of this.students){
            console.log('👤', el.name)
        }
    }
}


let st = new Student("Aliyev G'ani", 17, 1, ['Math', 'History'])
let st2 = new Student("Abdullayev Akmal", 19, 2, ['Math', 'IT'])
let tch = new Teacher("Abduhoshim", 32, 1000, ['JS', 'HTML & CSS'])


// console.log(st.getInfo)
// console.log(tch.getInfo)

let course = new Course('N10')

st.addSubject('IT')
// course.setTeacher(tch)
course.addStudent(st)
course.addStudent(st2)
course.addStudent(st)
// course.removeStudent(st)
// course.removeStudent(st)
course.getStudents()
course.getCourseInfo()
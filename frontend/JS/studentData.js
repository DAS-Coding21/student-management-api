const getAllStudentDetails = async() =>{
    const response = await fetch("http://localhost:3000/students/",{
        method: "GET" 
    });

    const result = await response.json();
    console.log(result);
}

getAllStudentDetails();


const studentDetails = {
    name: "Likun",
    course: "BCA"
};

const addStudentDetails = async() => {
    const response = await fetch("http://localhost:3000/students/",{
        method: "POST" ,
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
        },
        body: JSON.stringify(studentDetails)
    });

    const result = await response.json();
    console.log(result);
}

addStudentDetails();
